import { proxyToFastApi } from '@/lib/fastapiProxy';

export async function GET(request: Request) {
  return proxyToFastApi(request, '/api/admin/auth');
}

export async function POST(request: Request) {
  return proxyToFastApi(request, '/api/admin/auth');
}

export async function DELETE(request: Request) {
  return proxyToFastApi(request, '/api/admin/auth');
}
