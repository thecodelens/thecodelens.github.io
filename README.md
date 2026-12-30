# The Code Lens website

Source of **[thecodelens.github.io](https://thecodelens.github.io)**: free tutorials for cloud computing, AWS, Azure, Google Cloud, Python, JavaScript, HTML, CSS, SQL, Git, Linux and Docker, with runnable examples and the daily animated video series.

Built with [Astro](https://astro.build) (static HTML, almost no JavaScript), searched with [Pagefind](https://pagefind.app), deployed by GitHub Actions to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds dist/ and the search index
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/site.config.ts` | Site URL, channel links, AdSense id |
| `src/data/tracks.ts` | Every course and its lesson outline |
| `src/data/episodes.json` | The 240-day video series: dates, titles, **YouTube ids** |
| `src/content/lessons/<course>/<lesson>.md` | Lesson pages (Markdown) |
| `src/pages/` | Page templates, `sitemap.xml`, `robots.txt`, `llms.txt`, `rss.xml` |
| `public/` | Images, icons, the self-hosted SQL engine |

## Daily routine

1. **New episode on YouTube:** put its video id in `src/data/episodes.json` (`youtubeId`, and `shortId` for the Short). The lesson page then shows the player and adds VideoObject structured data.
2. **New lesson:** add `src/content/lessons/<course>/<slug>.md`. The `slug` must match the outline in `tracks.ts` (or the episode's `slug` for cloud courses). Front matter:

```yaml
---
title: "Lesson title"
slug: lesson-slug
track: cloud-computing
day: 6            # cloud lessons only: the episode day
description: "One or two sentences for Google and AI answers."
keywords: [main keyword, second keyword]
updated: 2026-12-28
faq:
  - q: "A question people search for?"
    a: "A direct, complete answer."
---
```

Write code fences as ```` ```python tryit ```` (also `javascript`, `html`, `css`, `sql`) to add a **Try it yourself** editor.

3. Push to `main`. The site rebuilds automatically, and also once a day at 22:10 PKT.

## Moving to a custom domain (needed for AdSense)

1. Buy the domain, add it in the repo's **Settings → Pages → Custom domain**, and set the DNS records GitHub shows.
2. Change the URL in `src/site.config.ts` **and** `astro.config.mjs`.
3. Apply for AdSense with the new domain, then set `adsenseClient` in `src/site.config.ts`, add `public/ads.txt`, and fill `slot` ids in `AdSlot` components.

## SEO and AI-search checklist (built in)

- Unique title, description and canonical URL on every page; Open Graph and Twitter cards.
- JSON-LD: Organization, WebSite + SearchAction, Course, TechArticle/LearningResource, BreadcrumbList, FAQPage, VideoObject.
- `sitemap.xml`, `robots.txt` (search and AI crawlers allowed), `rss.xml`, `llms.txt` and `llms-full.txt`.
- Fast static pages, self-hosted fonts, YouTube player loaded on click, accessible headings and landmarks.

After the first deploy: add the site to **Google Search Console** and **Bing Webmaster Tools**, and submit `https://thecodelens.github.io/sitemap.xml`.
