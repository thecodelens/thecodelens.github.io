import rss from '@astrojs/rss';
import { allLessons, lessonUrl } from '../lib/content';
import { trackById } from '../data/tracks';
import { SITE } from '../site.config';
export async function GET(context: any) {
  const ls = (await allLessons()).sort((a, b) => +b.data.updated - +a.data.updated);
  return rss({
    title: SITE.name, description: SITE.description, site: context.site,
    items: ls.map((l) => ({
      title: `${l.data.title} (${trackById[l.data.track].short})`,
      description: l.data.description, pubDate: l.data.updated, link: lessonUrl(l.data.track, l.data.slug),
    })),
  });
}
