import { SITE } from '../site.config';
export function GET() {
  const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckDuckBot'];
  const body = [
    ...bots.map((b) => `User-agent: ${b}\nAllow: /\n`),
    'User-agent: *\nAllow: /\nDisallow: /search/\n',
    `Sitemap: ${SITE.url}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
