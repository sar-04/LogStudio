import React, { useEffect, useMemo, useState } from 'react';
import type { DeskSlug } from '../../data/site';

export interface SearchableArticle {
  slug: string;
  title: string;
  summary: string;
  kicker: string;
  desk: DeskSlug;
  deskName: string;
  authorSlug: string;
  authorName: string;
  authorRole: string;
  publishedDate: string;
  publishedTime: string;
  readingMinutes: number;
  heroImage: string;
  heroCaption: string;
  isBreaking: boolean;
}

export interface SearchableDesk {
  slug: DeskSlug;
  nameUr: string;
  nameEn: string;
}

interface SearchClientProps {
  articles: SearchableArticle[];
  desks: SearchableDesk[];
  lang?: 'ur' | 'en';
}

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

function toUrduDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)] ?? digit);
}

export const SearchClient: React.FC<SearchClientProps> = ({
  articles,
  desks,
  lang = 'ur',
}) => {
  const isEn = lang === 'en';
  const prefix = isEn ? '/en' : '';

  const [query, setQuery] = useState('');
  const [selectedDesk, setSelectedDesk] = useState<'all' | DeskSlug>('all');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') ?? '';
    const initialDesk = params.get('desk') ?? 'all';
    if (initialQuery) setQuery(initialQuery);
    if (
      initialDesk === 'all' ||
      desks.some((desk) => desk.slug === initialDesk)
    ) {
      setSelectedDesk(initialDesk as 'all' | DeskSlug);
    }
  }, [desks]);

  const updateUrl = (nextQuery: string, nextDesk: 'all' | DeskSlug) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextDesk !== 'all') params.set('desk', nextDesk);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    updateUrl(value, selectedDesk);
  };

  const handleDeskChange = (desk: 'all' | DeskSlug) => {
    setSelectedDesk(desk);
    updateUrl(query, desk);
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedDesk('all');
    updateUrl('', 'all');
  };

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return articles.filter((article) => {
      if (selectedDesk !== 'all' && article.desk !== selectedDesk) {
        return false;
      }
      if (!normalized) return true;

      const haystack = [
        article.title,
        article.summary,
        article.kicker,
        article.deskName,
        article.authorName,
        article.authorRole,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [articles, query, selectedDesk]);

  const activeDeskObj = desks.find((d) => d.slug === selectedDesk);
  const activeDeskLabel =
    selectedDesk === 'all'
      ? isEn
        ? 'All Desks'
        : 'تمام شعبہ جات'
      : isEn
        ? (activeDeskObj?.nameEn ?? '')
        : (activeDeskObj?.nameUr ?? '');

  const resultsCountText = isEn
    ? `${filteredArticles.length} ${filteredArticles.length === 1 ? 'result' : 'results'}`
    : `${toUrduDigits(filteredArticles.length)} نتائج`;

  return (
    <section
      aria-label={isEn ? 'Search filters and results' : 'تلاش کے فلٹرز اور نتائج'}
      className="mt-6"
    >
      {/* Search Bar */}
      <div className="border border-rule bg-surface p-4 sm:p-6">
        <label htmlFor="news-search-input" className="block text-sm font-bold text-ink">
          {isEn
            ? 'Search by keyword, topic, or journalist'
            : 'الفاظ، موضوع یا صحافی کے نام سے تلاش کریں'}
        </label>

        <div className="relative mt-2.5 flex items-center">
          <span
            className="pointer-events-none absolute start-3.5 text-ink-muted"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>

          <input
            id="news-search-input"
            type="search"
            dir={isEn ? 'ltr' : 'rtl'}
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={
              isEn
                ? 'Search stories, topics, or journalists...'
                : 'خبریں، موضوعات یا صحافی تلاش کریں...'
            }
            className="min-h-12 w-full rounded-sm border border-rule-strong bg-paper ps-11 pe-20 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/25"
          />

          {query.trim().length > 0 && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              className="absolute end-2 inline-flex min-h-9 cursor-pointer items-center rounded-sm px-3 text-xs font-bold text-brand-blue transition-colors hover:bg-brand-soft hover:text-brand-navy"
            >
              {isEn ? 'Clear' : 'صاف کریں'}
            </button>
          )}
        </div>

        {/* Desk Filter Pills */}
        <div
          role="group"
          aria-label={isEn ? 'Filter stories by desk' : 'شعبہ کے لحاظ سے خبریں منتخب کریں'}
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleDeskChange('all')}
            aria-pressed={selectedDesk === 'all'}
            className={`inline-flex min-h-10 cursor-pointer items-center rounded-sm border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
              selectedDesk === 'all'
                ? 'border-brand-blue bg-brand-blue text-white'
                : 'border-rule bg-paper text-ink hover:border-brand-blue hover:text-brand-blue'
            }`}
          >
            {isEn ? 'All Desks' : 'سب'}
          </button>

          {desks.map((desk) => {
            const active = selectedDesk === desk.slug;
            return (
              <button
                key={desk.slug}
                type="button"
                onClick={() => handleDeskChange(desk.slug)}
                aria-pressed={active}
                className={`inline-flex min-h-10 cursor-pointer items-center rounded-sm border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-rule bg-paper text-ink hover:border-brand-blue hover:text-brand-blue'
                }`}
              >
                {isEn ? desk.nameEn : desk.nameUr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b-2 border-rule-strong pb-3">
        <p className="text-sm font-bold text-ink" aria-live="polite">
          {resultsCountText}
          <span className="font-normal text-ink-muted"> · {activeDeskLabel}</span>
          {query.trim() && (
            <span className="font-normal text-ink-muted">
              {isEn ? ` · Query: "${query.trim()}"` : ` · تلاش: «${query.trim()}»`}
            </span>
          )}
        </p>

        {(query.trim() || selectedDesk !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-xs font-bold text-brand-blue transition-colors hover:text-brand-navy"
          >
            {isEn ? 'Reset all filters' : 'تمام فلٹرز ختم کریں'}
          </button>
        )}
      </div>

      {/* Results List or Empty State */}
      {filteredArticles.length === 0 ? (
        <div className="my-10 border border-rule bg-surface p-8 text-center">
          <span className={isEn ? 'en-kicker' : 'urdu-kicker'}>
            {isEn ? 'No Matches Found' : 'کوئی نتیجہ نہیں ملا'}
          </span>
          <h2 className={`${isEn ? 'en-headline-h2' : 'urdu-headline-h2'} mt-2 text-ink`}>
            {isEn
              ? 'No dispatches or columns matched your search'
              : 'آپ کی تلاش سے مطابقت رکھنے والی کوئی خبر یا کالم نہیں ملا'}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-xl text-sm text-ink-muted ${
              isEn ? 'leading-[1.68]' : 'leading-[1.85]'
            }`}
          >
            {isEn
              ? 'Try refining your search keywords, resetting the desk filter to All Desks, or browsing our primary reporting desks below.'
              : 'الفاظ تبدیل کر کے دوبارہ تلاش کریں، شعبہ کا فلٹر «سب» پر سیٹ کریں یا ذیل میں موجود اہم خبروں کے شعبہ جات دیکھیں۔'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-brand-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-navy"
            >
              {isEn ? 'Show All Stories' : 'تمام خبریں دکھائیں'}
            </button>
            <a
              href={`${prefix}/topics/pakistan`}
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-rule-strong bg-paper px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              {isEn ? 'Pakistan Desk' : 'پاکستان ڈیسک'}
            </a>
            <a
              href={`${prefix}/topics/economy`}
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-rule-strong bg-paper px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              {isEn ? 'Economy Desk' : 'معیشت ڈیسک'}
            </a>
            <a
              href={isEn ? '/en' : '/'}
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-rule bg-paper px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              {isEn ? 'Back to Home' : 'صفحہ اول پر جائیں'}
            </a>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-rule">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="group py-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <a
                  href={`${prefix}/articles/${article.slug}`}
                  className="w-full shrink-0 overflow-hidden bg-surface sm:w-52 md:w-60"
                >
                  <img
                    src={article.heroImage}
                    alt={article.heroCaption || article.title}
                    width="320"
                    height="180"
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {article.isBreaking && (
                      <span className="rounded-xs bg-brand-navy px-2 py-0.5 text-xs font-bold text-white">
                        {isEn ? 'BREAKING' : 'اہم خبر'}
                      </span>
                    )}
                    <a
                      href={`${prefix}/topics/${article.desk}`}
                      className={`${isEn ? 'en-kicker' : 'urdu-kicker'} hover:text-brand-navy`}
                    >
                      {article.deskName} · {article.kicker}
                    </a>
                  </div>

                  <h2 className={`${isEn ? 'en-headline-h2' : 'urdu-headline-h2'} mt-1.5 text-ink`}>
                    <a
                      href={`${prefix}/articles/${article.slug}`}
                      className="transition-colors hover:text-brand-blue"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p
                    className={`mt-2 line-clamp-2 text-sm text-ink-body sm:text-base ${
                      isEn ? 'leading-[1.68]' : 'leading-[1.85]'
                    }`}
                  >
                    {article.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                    <a
                      href={`${prefix}/authors/${article.authorSlug}`}
                      className="font-bold text-ink transition-colors hover:text-brand-blue"
                    >
                      {article.authorName}
                    </a>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="meta-mono" dir="ltr">
                      {article.publishedTime}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isEn
                        ? `${article.readingMinutes} min read`
                        : `${toUrduDigits(article.readingMinutes)} منٹ مطالعہ`}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
