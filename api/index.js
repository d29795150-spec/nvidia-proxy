export const maxDuration = 300;

async function proxy(request) {
  const url = new URL(request.url);
  const targetUrl = 'https://integrate.api.nvidia.com' + url.pathname + url.search;

  const headers = new Headers(request.headers);
  headers.set('host', 'integrate.api.nvidia.com');
  headers.delete('x-forwarded-for');
  headers.delete('x-real-ip');
  headers.delete('x-vercel-ip-country');

  const fetchOptions = {
    method: request.method,
    headers: headers,
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    fetchOptions.body = request.body;
    fetchOptions.duplex = 'half';
  }

  const response = await fetch(targetUrl, fetchOptions);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

export const GET = proxy;
export const POST = proxy;
export const OPTIONS = proxy;
