import base64
import copy
import hashlib
import hmac
import json
import os
import secrets
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import psycopg2
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from psycopg2.pool import ThreadedConnectionPool

ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env.local", override=False)

SITE_STORE_KEY = "deepmind_main_data"
SERVER_SECRET = os.getenv(
    "ADMIN_JWT_SECRET",
    "deepmind_enterprise_sec_key_99887766554433221100_banani_dhaka",
)
MAX_FAILED_ATTEMPTS = 5
BLOCK_DURATION_SEC = 15 * 60
SEED_FILE = Path(__file__).resolve().parent / "seed_data.json"

_pool: Optional[ThreadedConnectionPool] = None
_schema_initialized = False
_login_attempts: Dict[str, Dict[str, Any]] = {}


def get_pool() -> ThreadedConnectionPool:
    global _pool
    if _pool is None:
        database_url = os.getenv("DATABASE_URL")
        use_ssl = os.getenv("PGSSL", "false").lower() == "true"
        sslmode = "require" if use_ssl else "prefer"
        if database_url:
            _pool = ThreadedConnectionPool(1, 10, dsn=database_url, sslmode=sslmode)
        else:
            _pool = ThreadedConnectionPool(
                1,
                10,
                host=os.getenv("PGHOST", "localhost"),
                port=int(os.getenv("PGPORT", "5432")),
                user=os.getenv("PGUSER"),
                password=os.getenv("PGPASSWORD"),
                database=os.getenv("PGDATABASE"),
                sslmode=sslmode,
            )
    return _pool


def ensure_schema() -> None:
    global _schema_initialized
    if _schema_initialized:
        return
    pool = get_pool()
    conn = pool.getconn()
    try:
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS site_store (
                        key TEXT PRIMARY KEY,
                        value JSONB NOT NULL,
                        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                    );
                    """
                )
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS inquiries (
                        id TEXT PRIMARY KEY,
                        name TEXT NOT NULL,
                        email TEXT NOT NULL,
                        phone TEXT DEFAULT '',
                        company TEXT DEFAULT '',
                        service TEXT DEFAULT '',
                        budget TEXT DEFAULT '',
                        message TEXT NOT NULL,
                        status TEXT NOT NULL DEFAULT 'new',
                        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                    );
                    """
                )
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS subscribers (
                        id TEXT PRIMARY KEY,
                        email TEXT NOT NULL UNIQUE,
                        subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                    );
                    """
                )
        _schema_initialized = True
    finally:
        pool.putconn(conn)


def hash_password(password: str, salt: Optional[str] = None) -> Dict[str, str]:
    generated_salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac(
        "sha512",
        password.encode("utf-8"),
        generated_salt.encode("utf-8"),
        100000,
        dklen=64,
    )
    return {"hash": dk.hex(), "salt": generated_salt}


def verify_password(password: str, stored_hash: str, salt: str) -> bool:
    try:
        computed = hash_password(password, salt)["hash"]
        return hmac.compare_digest(bytes.fromhex(stored_hash), bytes.fromhex(computed))
    except Exception:
        return False


def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _b64url_decode(s: str) -> bytes:
    padding = "=" * (-len(s) % 4)
    return base64.urlsafe_b64decode(s + padding)


def create_session_token(username: str) -> str:
    now_ms = int(time.time() * 1000)
    payload = {
        "username": username,
        "role": "super_admin",
        "issuedAt": now_ms,
        "expiresAt": now_ms + 7 * 24 * 60 * 60 * 1000,
        "nonce": secrets.token_hex(8),
    }
    payload_b64 = _b64url_encode(
        json.dumps(payload, separators=(",", ":")).encode("utf-8")
    )
    sig = hmac.new(
        SERVER_SECRET.encode("utf-8"), payload_b64.encode("utf-8"), hashlib.sha256
    ).digest()
    return f"{payload_b64}.{_b64url_encode(sig)}"


def verify_session_token(token: Optional[str]) -> Dict[str, Any]:
    if not token:
        return {"valid": False}
    try:
        parts = token.split(".")
        if len(parts) != 2:
            return {"valid": False}
        payload_b64, sig = parts
        expected_sig = _b64url_encode(
            hmac.new(
                SERVER_SECRET.encode("utf-8"),
                payload_b64.encode("utf-8"),
                hashlib.sha256,
            ).digest()
        )
        if not hmac.compare_digest(expected_sig, sig):
            return {"valid": False}
        payload = json.loads(_b64url_decode(payload_b64).decode("utf-8"))
        if int(time.time() * 1000) > int(payload.get("expiresAt", 0)):
            return {"valid": False}
        return {
            "valid": True,
            "username": payload.get("username"),
            "role": payload.get("role"),
        }
    except Exception:
        return {"valid": False}


def extract_token(request: Request) -> Optional[str]:
    cookie_token = request.cookies.get("deepmind_admin_token")
    if cookie_token:
        return cookie_token
    auth_header = request.headers.get("authorization", "")
    if auth_header.startswith("Bearer "):
        return auth_header[7:].strip()
    return None


def is_authorized_admin(request: Request) -> bool:
    return verify_session_token(extract_token(request)).get("valid", False)


def get_initial_seed_data() -> Dict[str, Any]:
    with open(SEED_FILE, "r", encoding="utf-8") as f:
        base = json.load(f)

    now_iso = datetime.now(timezone.utc).isoformat()
    admin_user = os.getenv("ADMIN_USERNAME", "deepmind@gmail.com")
    admin_pass = os.getenv("ADMIN_PASSWORD", "241320@")
    creds = hash_password(admin_pass)

    seed = {
        "services": copy.deepcopy(base.get("services", [])),
        "industries": copy.deepcopy(base.get("industries", [])),
        "products": copy.deepcopy(base.get("products", [])),
        "processSteps": copy.deepcopy(base.get("processSteps", [])),
        "techCategories": copy.deepcopy(base.get("techCategories", [])),
        "techMarquee": copy.deepcopy(base.get("techMarquee", [])),
        "portfolioItems": copy.deepcopy(base.get("portfolioItems", [])),
        "portfolioCategories": copy.deepcopy(base.get("portfolioCategories", [])),
        "testimonials": copy.deepcopy(base.get("testimonials", [])),
        "supportPlans": copy.deepcopy(base.get("supportPlans", [])),
        "pricingTiers": copy.deepcopy(base.get("pricingTiers", [])),
        "faqs": copy.deepcopy(base.get("faqs", [])),
        "blogPosts": copy.deepcopy(base.get("blogPosts", [])),
        "teamMembers": copy.deepcopy(base.get("teamMembers", [])),
        "jobListings": copy.deepcopy(base.get("jobListings", [])),
        "benefits": copy.deepcopy(base.get("benefits", [])),
        "companySocials": copy.deepcopy(base.get("companySocials", {})),
        "heroContent": copy.deepcopy(base.get("heroContent", {})),
        "inquiries": [
            {
                "id": "inq-seed-1",
                "name": "Tanvir Hossain",
                "email": "tanvir@apexfin.com.bd",
                "phone": "+880 1819-234567",
                "company": "Apex Financial Services Ltd.",
                "service": "ERP Solutions",
                "budget": "৳5 Lakh - ৳10 Lakh (BDT)",
                "message": "Looking for a custom multi-branch accounting and ERP solution with bKash API integration and audit compliance.",
                "status": "new",
                "createdAt": now_iso,
            }
        ],
        "subscribers": [
            {
                "id": "sub-1",
                "email": "ceo@techstartupbd.com",
                "subscribedAt": now_iso,
            }
        ],
        "admin": {
            "username": admin_user,
            "passwordHash": creds["hash"],
            "salt": creds["salt"],
        },
        "updatedAt": now_iso,
    }
    return seed


def merge_missing_seed_keys(parsed: Dict[str, Any]) -> tuple[Dict[str, Any], bool]:
    seed = get_initial_seed_data()
    changed = False
    for key, val in seed.items():
        if key not in parsed or parsed[key] is None:
            parsed[key] = val
            changed = True

    if isinstance(parsed.get("companySocials"), dict):
        for s_key, s_val in seed["companySocials"].items():
            if s_key not in parsed["companySocials"]:
                parsed["companySocials"][s_key] = s_val
                changed = True

    if isinstance(parsed.get("heroContent"), dict):
        for h_key, h_val in seed["heroContent"].items():
            if h_key not in parsed["heroContent"]:
                parsed["heroContent"][h_key] = h_val
                changed = True
    else:
        parsed["heroContent"] = copy.deepcopy(seed["heroContent"])
        changed = True

    env_admin_user = os.getenv("ADMIN_USERNAME")
    env_admin_pass = os.getenv("ADMIN_PASSWORD")
    if env_admin_user and env_admin_pass:
        cur_admin = parsed.get("admin") or {}
        if cur_admin.get("username") != env_admin_user:
            creds = hash_password(env_admin_pass)
            parsed["admin"] = {
                "username": env_admin_user,
                "passwordHash": creds["hash"],
                "salt": creds["salt"],
            }
            changed = True

    return parsed, changed


def write_db(data: Dict[str, Any]) -> None:
    ensure_schema()
    data["updatedAt"] = datetime.now(timezone.utc).isoformat()
    pool = get_pool()
    conn = pool.getconn()
    try:
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO site_store (key, value, updated_at)
                    VALUES (%s, %s::jsonb, %s)
                    ON CONFLICT (key) DO UPDATE
                    SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at
                    """,
                    (SITE_STORE_KEY, json.dumps(data), data["updatedAt"]),
                )
    finally:
        pool.putconn(conn)


def read_db() -> Dict[str, Any]:
    ensure_schema()
    pool = get_pool()
    conn = pool.getconn()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT value FROM site_store WHERE key = %s LIMIT 1",
                (SITE_STORE_KEY,),
            )
            row = cur.fetchone()
    finally:
        pool.putconn(conn)

    if not row:
        seed = get_initial_seed_data()
        write_db(seed)
        return seed

    parsed = row[0] if isinstance(row[0], dict) else json.loads(row[0])
    merged, changed = merge_missing_seed_keys(parsed)
    if changed:
        write_db(merged)
    return merged


def sanitize_db(db: Dict[str, Any], include_private: bool = False) -> Dict[str, Any]:
    sanitized = dict(db)
    admin = db.get("admin") or {}
    sanitized["admin"] = {"username": admin.get("username", "deepmind@gmail.com")}
    if not include_private:
        sanitized["inquiries"] = []
        sanitized["subscribers"] = []
    return sanitized


def matches_item_id(item: Dict[str, Any], target_id: str) -> bool:
    for field in ("id", "name", "step", "q", "title", "email"):
        if field in item and str(item[field]) == str(target_id):
            return True
    return False


BACKEND_API_SECRET = os.getenv("BACKEND_API_SECRET", "").strip()
PUBLIC_DOCS = os.getenv("FASTAPI_PUBLIC_DOCS", "false").lower() == "true"

app = FastAPI(
    title="Deepmind Soft Private API",
    version="1.0.0",
    docs_url="/docs" if PUBLIC_DOCS else None,
    redoc_url="/redoc" if PUBLIC_DOCS else None,
    openapi_url="/openapi.json" if PUBLIC_DOCS else None,
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "FASTAPI_CORS_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000,https://deepmindsoft.tech,https://www.deepmindsoft.tech",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def verify_internal_api_key(request: Request, call_next):
    if request.url.path.startswith("/api/") and BACKEND_API_SECRET:
        provided = request.headers.get("x-internal-api-key", "")
        if not hmac.compare_digest(provided, BACKEND_API_SECRET):
            return JSONResponse(
                status_code=403,
                content={"error": "Forbidden: private backend API"},
            )
    return await call_next(request)


@app.on_event("startup")
def on_startup():
    ensure_schema()
    read_db()


@app.get("/health")
def health():
    ensure_schema()
    return {"status": "ok", "backend": "fastapi", "database": "postgresql"}


@app.get("/api/admin/auth")
def get_auth(request: Request):
    verification = verify_session_token(extract_token(request))
    if not verification.get("valid"):
        raise HTTPException(status_code=401, detail="Unauthenticated")
    db = read_db()
    return {
        "authenticated": True,
        "adminUsername": db["admin"]["username"],
        "role": "Super Admin",
    }


@app.post("/api/admin/auth")
async def post_auth(request: Request, response: Response):
    body = await request.json()
    action = body.get("action")
    username = body.get("username", "")
    password = body.get("password", "")
    new_password = body.get("newPassword", "")

    db = read_db()
    ip = (
        request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        or (request.client.host if request.client else "admin-client")
    )
    rate_key = f"{ip}-{username or 'unknown'}"

    if action == "change-password":
        if not is_authorized_admin(request):
            raise HTTPException(status_code=401, detail="Unauthorized. Admin session required.")
        if not username or not password or not new_password:
            raise HTTPException(status_code=400, detail="Current password and new password are required.")
        if len(new_password) < 6:
            raise HTTPException(status_code=400, detail="New password must be at least 6 characters long.")

        admin = db["admin"]
        is_valid = (
            verify_password(password, admin["passwordHash"], admin["salt"])
            if admin.get("salt")
            else password == admin.get("passwordHash")
        )
        if not is_valid or username != admin["username"]:
            raise HTTPException(status_code=401, detail="Current password is incorrect.")

        creds = hash_password(new_password)
        db["admin"]["passwordHash"] = creds["hash"]
        db["admin"]["salt"] = creds["salt"]
        write_db(db)

        token = create_session_token(admin["username"])
        response.set_cookie(
            key="deepmind_admin_token",
            value=token,
            httponly=True,
            secure=os.getenv("NODE_ENV") == "production",
            samesite="strict",
            max_age=60 * 60 * 24 * 7,
            path="/",
        )
        return {
            "success": True,
            "message": "Password changed successfully! Secure token refreshed.",
            "token": token,
        }

    # Login flow with rate limit
    now = time.time()
    rec = _login_attempts.get(rate_key)
    if rec and rec.get("blocked_until") and now < rec["blocked_until"]:
        wait_mins = int((rec["blocked_until"] - now + 59) // 60)
        raise HTTPException(
            status_code=429,
            detail=f"Too many failed login attempts. Try again in {wait_mins} minutes.",
        )

    if not username or not password:
        raise HTTPException(status_code=400, detail="Please provide admin username and password.")

    admin = db["admin"]
    username_match = username.strip().lower() == admin["username"].lower()
    password_match = False
    if username_match:
        if admin.get("salt"):
            password_match = verify_password(password, admin["passwordHash"], admin["salt"])
        elif password == admin.get("passwordHash"):
            password_match = True
            creds = hash_password(password)
            db["admin"]["passwordHash"] = creds["hash"]
            db["admin"]["salt"] = creds["salt"]
            write_db(db)

    if username_match and password_match:
        _login_attempts.pop(rate_key, None)
        token = create_session_token(admin["username"])
        response.set_cookie(
            key="deepmind_admin_token",
            value=token,
            httponly=True,
            secure=os.getenv("NODE_ENV") == "production",
            samesite="strict",
            max_age=60 * 60 * 24 * 7,
            path="/",
        )
        return {
            "success": True,
            "message": "Admin authenticated successfully.",
            "user": {"username": admin["username"], "role": "Super Admin"},
            "token": token,
        }

    rec = rec or {"count": 0, "last_attempt": now, "blocked_until": None}
    if now - rec["last_attempt"] > BLOCK_DURATION_SEC:
        rec["count"] = 0
    rec["count"] += 1
    rec["last_attempt"] = now
    if rec["count"] >= MAX_FAILED_ATTEMPTS:
        rec["blocked_until"] = now + BLOCK_DURATION_SEC
        _login_attempts[rate_key] = rec
        raise HTTPException(
            status_code=429,
            detail="Maximum failed login attempts reached (5). Access locked for 15 minutes.",
        )
    _login_attempts[rate_key] = rec
    remaining = MAX_FAILED_ATTEMPTS - rec["count"]
    raise HTTPException(
        status_code=401,
        detail=f"Invalid credentials. ({remaining} attempts remaining)",
    )


@app.delete("/api/admin/auth")
def delete_auth(response: Response):
    response.delete_cookie("deepmind_admin_token", path="/")
    return {"success": True, "message": "Logged out securely"}


@app.get("/api/admin/data")
def get_data(request: Request, collection: Optional[str] = Query(default=None)):
    db = read_db()
    is_admin = is_authorized_admin(request)
    if collection and collection in db:
        if collection in ("inquiries", "subscribers") and not is_admin:
            raise HTTPException(status_code=401, detail="Unauthorized")
        return {"success": True, "data": db[collection]}
    return {"success": True, "data": sanitize_db(db, include_private=is_admin)}


@app.post("/api/admin/data")
async def create_data(request: Request):
    if not is_authorized_admin(request):
        raise HTTPException(status_code=401, detail="Unauthorized. Admin credentials required.")
    body = await request.json()
    collection = body.get("collection")
    item = body.get("item")
    if not collection or item is None:
        raise HTTPException(status_code=400, detail="Collection name and item data are required")

    db = read_db()
    target = db.get(collection)
    if not isinstance(target, list):
        raise HTTPException(status_code=400, detail=f"Collection '{collection}' is not an array")

    if isinstance(item, dict) and not item.get("id"):
        item["id"] = f"{collection}-{int(time.time() * 1000)}"

    target.insert(0, item)
    write_db(db)
    return {"success": True, "item": item, "data": sanitize_db(db)}


@app.put("/api/admin/data")
async def update_data(request: Request):
    if not is_authorized_admin(request):
        raise HTTPException(status_code=401, detail="Unauthorized. Admin credentials required.")
    body = await request.json()
    collection = body.get("collection")
    item_id = body.get("id")
    item = body.get("item")
    single_data = body.get("singleData")

    db = read_db()

    if collection == "companySocials" and isinstance(single_data, dict):
        db["companySocials"] = {**(db.get("companySocials") or {}), **single_data}
        write_db(db)
        return {"success": True, "data": db["companySocials"]}

    if collection == "heroContent" and isinstance(single_data, dict):
        db["heroContent"] = {**(db.get("heroContent") or {}), **single_data}
        write_db(db)
        return {"success": True, "data": db["heroContent"]}

    if not collection or item_id is None or item is None:
        raise HTTPException(status_code=400, detail="Collection, item ID, and updated item data are required")

    target = db.get(collection)
    if not isinstance(target, list):
        raise HTTPException(status_code=400, detail=f"Collection '{collection}' is not an array")

    idx = next((i for i, x in enumerate(target) if isinstance(x, dict) and matches_item_id(x, str(item_id))), -1)
    if idx == -1:
        raise HTTPException(status_code=404, detail=f"Item with id '{item_id}' not found in '{collection}'")

    target[idx] = {**target[idx], **item}
    write_db(db)
    return {"success": True, "item": target[idx], "data": sanitize_db(db)}


@app.delete("/api/admin/data")
def delete_data(request: Request, collection: str = Query(...), id: str = Query(...)):
    if not is_authorized_admin(request):
        raise HTTPException(status_code=401, detail="Unauthorized. Admin credentials required.")

    db = read_db()
    target = db.get(collection)
    if not isinstance(target, list):
        raise HTTPException(status_code=400, detail=f"Collection '{collection}' is not an array")

    new_list = [x for x in target if not (isinstance(x, dict) and matches_item_id(x, id))]
    if len(new_list) == len(target):
        raise HTTPException(status_code=404, detail=f"Item with id '{id}' not found")

    db[collection] = new_list
    write_db(db)
    return {"success": True, "message": "Deleted successfully", "data": sanitize_db(db)}


@app.patch("/api/admin/data")
async def patch_data(request: Request):
    if not is_authorized_admin(request):
        raise HTTPException(status_code=401, detail="Unauthorized. Admin credentials required.")
    body = await request.json()
    action = body.get("action")
    collection = body.get("collection")
    items = body.get("items")

    if action == "reset-seed":
        seed = get_initial_seed_data()
        write_db(seed)
        return {"success": True, "message": "Database reset to default seed", "data": sanitize_db(seed)}

    if action == "replace-collection" and collection and isinstance(items, list):
        db = read_db()
        db[collection] = items
        write_db(db)
        return {"success": True, "data": sanitize_db(db)}

    raise HTTPException(status_code=400, detail="Invalid PATCH action")


@app.post("/api/contact")
async def post_contact(request: Request):
    body = await request.json()
    name = body.get("name")
    email = body.get("email")
    message = body.get("message")
    if not name or not email or not message:
        raise HTTPException(status_code=400, detail="Name, email, and message are required")

    db = read_db()
    new_inquiry = {
        "id": f"inq-{int(time.time() * 1000)}-{secrets.token_hex(3)}",
        "name": name,
        "email": email,
        "phone": body.get("phone") or "",
        "company": body.get("company") or "",
        "service": body.get("service") or "General Inquiry",
        "budget": body.get("budget") or "Not specified",
        "message": message,
        "status": "new",
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }
    db.setdefault("inquiries", []).insert(0, new_inquiry)
    write_db(db)

    pool = get_pool()
    conn = pool.getconn()
    try:
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO inquiries (id, name, email, phone, company, service, budget, message, status, created_at)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON CONFLICT (id) DO NOTHING
                    """,
                    (
                        new_inquiry["id"],
                        new_inquiry["name"],
                        new_inquiry["email"],
                        new_inquiry["phone"],
                        new_inquiry["company"],
                        new_inquiry["service"],
                        new_inquiry["budget"],
                        new_inquiry["message"],
                        new_inquiry["status"],
                        new_inquiry["createdAt"],
                    ),
                )
    finally:
        pool.putconn(conn)

    return {
        "success": True,
        "message": "Inquiry received successfully! Our team will contact you shortly.",
        "inquiry": new_inquiry,
    }


@app.post("/api/newsletter")
async def post_newsletter(request: Request):
    body = await request.json()
    email = (body.get("email") or "").strip().lower()
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Valid email address required")

    db = read_db()
    subs = db.setdefault("subscribers", [])
    if any(s.get("email", "").lower() == email for s in subs):
        return {
            "success": True,
            "message": "You are already subscribed to our newsletter updates!",
        }

    new_sub = {
        "id": f"sub-{int(time.time() * 1000)}",
        "email": email,
        "subscribedAt": datetime.now(timezone.utc).isoformat(),
    }
    subs.insert(0, new_sub)
    write_db(db)

    pool = get_pool()
    conn = pool.getconn()
    try:
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO subscribers (id, email, subscribed_at)
                    VALUES (%s, %s, %s)
                    ON CONFLICT (email) DO NOTHING
                    """,
                    (new_sub["id"], new_sub["email"], new_sub["subscribedAt"]),
                )
    finally:
        pool.putconn(conn)

    return {
        "success": True,
        "message": "Thank you for subscribing to Deepmind Soft updates!",
        "subscriber": new_sub,
    }
