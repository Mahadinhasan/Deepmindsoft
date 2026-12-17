const fastApiBase = (process.env.NEXT_PUBLIC_FASTAPI_URL || "").replace(/\/+$/, "");

export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return fastApiBase ? `${fastApiBase}${normalized}` : normalized;
}
