import { NextRequest, NextResponse } from 'next/server';
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q) return NextResponse.json({ docs: [] });
  const params = new URLSearchParams({ q: `(${q}) AND mediatype:audio`, fl: 'identifier,title,creator,year,description', rows: '18', page: '1', output: 'json' });
  try {
    const r = await fetch(`https://archive.org/advancedsearch.php?${params}`, { next: { revalidate: 300 } });
    if (!r.ok) throw new Error('Archive unavailable');
    const data = await r.json();
    return NextResponse.json({ docs: data.response?.docs ?? [] });
  } catch { return NextResponse.json({ error: 'Internet Archive sedang tidak bisa dijangkau.' }, { status: 502 }); }
}
