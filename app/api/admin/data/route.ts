import { proxyToFastApi } from '@/lib/fastapiProxy';

export async function GET(request: Request) {
  return proxyToFastApi(request, '/api/admin/data');
}

export async function POST(request: Request) {
  return proxyToFastApi(request, '/api/admin/data');
}

export async function PUT(request: Request) {
  return proxyToFastApi(request, '/api/admin/data');
}

export async function DELETE(request: Request) {
  return proxyToFastApi(request, '/api/admin/data');
}

export async function PATCH(request: Request) {
  return proxyToFastApi(request, '/api/admin/data');
}
