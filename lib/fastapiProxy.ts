import { NextResponse } from 'next/server';

const FASTAPI_URL = (process.env.FASTAPI_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');
const BACKEND_API_SECRET = process.env.BACKEND_API_SECRET || '';

export async function proxyToFastApi(request: Request, targetPath: string): Promise<NextResponse> {
  try {
    const incomingUrl = new URL(request.url);
    const upstreamUrl = `${FASTAPI_URL}${targetPath}${incomingUrl.search}`;

    const headers = new Headers();
    const contentType = request.headers.get('content-type');
    if (contentType) headers.set('content-type', contentType);

    const cookie = request.headers.get('cookie');
    if (cookie) headers.set('cookie', cookie);

    const authorization = request.headers.get('authorization');
    if (authorization) headers.set('authorization', authorization);

    const forwardedFor = request.headers.get('x-forwarded-for');
    if (forwardedFor) headers.set('x-forwarded-for', forwardedFor);

    if (BACKEND_API_SECRET) {
      headers.set('x-internal-api-key', BACKEND_API_SECRET);
    }

    const method = request.method.toUpperCase();
    const body = method === 'GET' || method === 'HEAD' ? undefined : await request.text();

    const upstreamRes = await fetch(upstreamUrl, {
      method,
      headers,
      body,
      cache: 'no-store',
    });

    const responseText = await upstreamRes.text();
    const res = new NextResponse(responseText, {
      status: upstreamRes.status,
      headers: {
        'content-type': upstreamRes.headers.get('content-type') || 'application/json',
      },
    });

    const setCookie = upstreamRes.headers.get('set-cookie');
    if (setCookie) {
      res.headers.set('set-cookie', setCookie);
    }

    return res;
  } catch (error) {
    console.error(`FastAPI proxy error (${targetPath}):`, error);
    return NextResponse.json(
      { error: 'Private backend API unavailable' },
      { status: 502 }
    );
  }
}
