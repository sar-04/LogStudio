import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getArticlesByLang, getArticleSlug, getAuthorBySlug } from '../utils/articles';

export async function GET(context: APIContext) {
  const articles = await getArticlesByLang('ur');
  return rss({
    title: `${SITE.fullNameUr} (${SITE.nameEn}) — تازہ ترین خبریں`,
    description: SITE.shortThesisUr,
    site: context.site ?? 'https://logstudio.pk',
    customData: '<language>ur</language>',
    items: articles.map((entry) => {
      const author = getAuthorBySlug(entry.data.authorSlug);
      return {
        title: entry.data.title,
        description: entry.data.summary,
        pubDate: entry.data.publishedAt,
        author: author?.nameUr ?? SITE.nameUr,
        link: `/articles/${getArticleSlug(entry)}/`,
      };
    }),
  });
}
