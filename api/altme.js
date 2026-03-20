// Vercel serverless proxy for alternative.me
export default async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const altPath = url.searchParams.get('path') ?? '/';
  url.searchParams.delete('path');
  const qs = url.searchParams.toString();

  const target = `https://api.alternative.me${altPath}${qs ? '?' + qs : ''}`;

  try {
    const upstream = await fetch(target, { headers: { 'Accept': 'application/json' } });
    const data = await upstream.json();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
