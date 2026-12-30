import { allLessons, lessonUrl, abs } from '../lib/content';
import { trackById } from '../data/tracks';
import { SITE } from '../site.config';
export async function GET() {
  const ls = await allLessons();
  let out = `# ${SITE.name}: full lesson text\n\n> ${SITE.description}\n\n`;
  for (const l of ls) {
    out += `---\n\n# ${l.data.title}\n\nCourse: ${trackById[l.data.track].title}\nURL: ${abs(lessonUrl(l.data.track, l.data.slug))}\nUpdated: ${l.data.updated.toISOString().slice(0, 10)}\n\n${l.data.description}\n\n${l.body}\n\n`;
    for (const f of l.data.faq) out += `**${f.q}**\n${f.a}\n\n`;
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
