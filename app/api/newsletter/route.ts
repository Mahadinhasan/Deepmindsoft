import { proxyToFastApi } from '@/lib/fastapiProxy';

export async function POST(request: Request) {
  return proxyToFastApi(request, '/api/newsletter');
}
