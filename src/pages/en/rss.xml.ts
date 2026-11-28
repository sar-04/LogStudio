import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../../data/site';
import { getArticleSlug, getArticlesByLang, getAuthorBySlug } from '../../utils/articles';

export async function GET(context: APIContext) {
  const articles = await getArticlesByLang('en');
  return rss({
    title: `${SITE.fullNameEn} — Latest News & Investigations`,
    description: SITE.shortThesisEn,
    site: context.site ?? 'https://logstudio.pk',
    customData: '<language>en</language>',
    items: articles.map((entry) => {
      const author = getAuthorBySlug(entry.data.authorSlug);
      return {
        title: entry.data.title,
        description: entry.data.summary,
        pubDate: entry.data.publishedAt,
        author: author?.nameEn ?? SITE.nameEn,
        link: `/en/articles/${getArticleSlug(entry)}/`,
      };
    }),
  });
}
