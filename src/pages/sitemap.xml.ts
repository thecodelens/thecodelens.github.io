import { allLessons, lessonUrl, abs } from '../lib/content';
import { tracks } from '../data/tracks';
export async function GET() {
  const ls = await allLessons();
  const today = new Date().toISOString().slice(0, 10);
  const latest: Record<string, string> = {};
  for (const l of ls) { const d = l.data.updated.toISOString().slice(0, 10); if (!latest[l.data.track] || d > latest[l.data.track]) latest[l.data.track] = d; }
  const urls: [string, string][] = [
    ['/', today], ['/learn/', today], ['/videos/', today], ['/playground/', today], ['/about/', today], ['/privacy.html', '2026-12-27'],
    ...tracks.map((t) => [`/${t.id}/`, latest[t.id] || today] as [string, string]),
    ...ls.map((l) => [lessonUrl(l.data.track, l.data.slug), l.data.updated.toISOString().slice(0, 10)] as [string, string]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${abs(u)}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
