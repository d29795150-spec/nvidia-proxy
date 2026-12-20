export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  const url = new URL(req.url);
  const targetUrl = 'https://integrate.api.nvidia.com' + url.pathname + url.search;

  const headers = new Headers(req.headers);
  headers.set('host', 'integrate.api.nvidia.com');
  headers.delete('x-forwarded-for');
  headers.delete('x-real-ip');
  headers.delete('x-vercel-ip-country');

  const response = await fetch(targetUrl, {
    method: req.method,
    headers: headers,
    body: req.body,
  });

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}
