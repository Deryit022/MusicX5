import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  const token = process.env.AUDD_API_TOKEN;
  if (!token) return NextResponse.json({ error: 'Music Recognition belum aktif. Tambahkan AUDD_API_TOKEN di Vercel Environment Variables.' }, { status: 503 });
  const incoming = await req.formData();
  const file = incoming.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'File audio tidak ditemukan.' }, { status: 400 });
  if (file.size > 9 * 1024 * 1024) return NextResponse.json({ error: 'Ukuran audio maksimal 9 MB.' }, { status: 413 });
  const outgoing = new FormData();
  outgoing.append('api_token', token);
  outgoing.append('file', file, file.name || 'music-clip.webm');
  outgoing.append('return', 'apple_music,spotify,musicbrainz');
  try {
    const response = await fetch('https://api.audd.io/', { method: 'POST', body: outgoing, cache: 'no-store' });
    const data = await response.json();
    if (!response.ok || data.status !== 'success') return NextResponse.json({ error: data.error?.error_message || 'Provider tidak bisa mengenali audio ini.' }, { status: 502 });
    return NextResponse.json({ result: data.result ?? null });
  } catch { return NextResponse.json({ error: 'Provider recognition sedang tidak bisa dijangkau.' }, { status: 502 }); }
}
