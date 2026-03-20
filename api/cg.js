// Vercel serverless proxy for CoinGecko
// Injects API key server-side so it never leaks to the browser
export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');

  // 'path' comes from the rewrite: /cg/coins/markets → path=/coins/markets
  const cgPath = url.searchParams.get('path') ?? '/';
  url.searchParams.delete('path');
  const qs = url.searchParams.toString();

  const target = `https://api.coingecko.com/api/v3${cgPath}${qs ? '?' + qs : ''}`;
  const apiKey = process.env.VITE_COINGECKO_API_KEY ?? '';

  try {
    const upstream = await fetch(target, {
      headers: {
        'Accept': 'application/json',
        ...(apiKey ? { 'x-cg-demo-api-key': apiKey } : {}),
      },
    });
    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
