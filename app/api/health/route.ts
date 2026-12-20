import { proxyToFastApi } from '@/lib/fastapiProxy';

export async function GET(request: Request) {
  return proxyToFastApi(request, '/health');
}
