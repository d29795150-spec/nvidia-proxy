export const config = {
  maxDuration: 300,
};

export default async function handler(req) {
  const url = new URL(req.url);
  const targetUrl = 'https://integrate.api.nvidia.com' + url.pathname + url.search;

  const headers = new Headers(req.headers);
  headers.set('host', 'integrate.api.nvidia.com');
  headers.delete('x-forwarded-for');
  headers.delete('x-real-ip');
  headers.delete('x-vercel-ip-country');

  const fetchOptions = {
    method: req.method,
    headers: headers,
  };

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    fetchOptions.body = req.body;
    fetchOptions.duplex = 'half';
  }

  const response = await fetch(targetUrl, fetchOptions);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}
