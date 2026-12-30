import { allLessons, lessonUrl, abs } from '../lib/content';
import { tracks } from '../data/tracks';
import { SITE } from '../site.config';
// llms.txt: a plain map of the site for AI assistants (https://llmstxt.org).
export async function GET() {
  const ls = await allLessons();
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\n`;
  out += `The Code Lens publishes free beginner-friendly tutorials with runnable examples and a daily animated video series (240 episodes: cloud fundamentals, then AWS, Azure and Google Cloud). YouTube channel: ${SITE.youtube}. Full text of every lesson: ${abs('/llms-full.txt')}\n\n`;
  for (const t of tracks) {
    const tl = ls.filter((l) => l.data.track === t.id);
    out += `## ${t.title}\n\n${t.description}\n\n- [${t.title} course outline](${abs(`/${t.id}/`)}): ${t.outline.length} lessons\n`;
    for (const l of tl) out += `- [${l.data.title}](${abs(lessonUrl(t.id, l.data.slug))}): ${l.data.description}\n`;
    out += '\n';
  }
  out += `## Optional\n\n- [Video series schedule](${abs('/videos/')})\n- [Code playground](${abs('/playground/')})\n- [About](${abs('/about/')})\n`;
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
