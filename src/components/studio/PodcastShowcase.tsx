import { useState, type KeyboardEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Headphones,
  Play,
  Radio,
} from 'lucide-react';
import { PODCAST_EPISODES, type PodcastEpisode } from '../../data/studio';

export interface PodcastShowcaseProps {
  lang?: 'ur' | 'en';
}

export function PodcastShowcase({ lang = 'ur' }: PodcastShowcaseProps) {
  const isEn = lang === 'en';
  const [activeIndex, setActiveIndex] = useState(0);
  const totalEpisodes = PODCAST_EPISODES.length;
  const activeEpisode: PodcastEpisode = PODCAST_EPISODES[activeIndex] ?? PODCAST_EPISODES[0];

  const activeTitle = isEn ? activeEpisode.titleEn : activeEpisode.titleUr;
  const activeSeries = isEn ? activeEpisode.seriesEn : activeEpisode.seriesUr;
  const activeNumber = isEn ? activeEpisode.numberEn : activeEpisode.numberUr;
  const activeGuest = isEn ? activeEpisode.guestEn : activeEpisode.guestUr;
  const activeSummary = isEn ? activeEpisode.summaryEn : activeEpisode.summaryUr;
  const activePublished = isEn ? activeEpisode.publishedEn : activeEpisode.publishedUr;

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + totalEpisodes) % totalEpisodes);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalEpisodes);
  };

  const handlePlaylistKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index + 1) % totalEpisodes);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index - 1 + totalEpisodes) % totalEpisodes);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(totalEpisodes - 1);
    }
  };

  const PrevIcon = isEn ? ChevronLeft : ChevronRight;
  const NextIcon = isEn ? ChevronRight : ChevronLeft;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
      {/* Screen-reader announcement when switching episodes */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {isEn
          ? `Selected ${activeNumber}: ${activeTitle}`
          : `منتخب قسط ${activeNumber}: ${activeTitle}`}
      </div>

      {/* 7 Columns: Flagship Dark Broadcast Stage */}
      <article
        data-surface="dark"
        className="flex flex-col border border-rule-dark border-t-4 border-t-brand-cyan bg-dark text-white lg:col-span-7"
      >
        {/* Top Broadcast Control Rail */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-dark bg-dark-surface px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              <span className="eq-bar h-3 w-[2.5px] bg-brand-cyan" />
              <span className="eq-bar h-2 w-[2.5px] bg-brand-cyan" />
              <span className="eq-bar h-3.5 w-[2.5px] bg-brand-cyan" />
            </span>
            <span className="font-bold text-brand-cyan">{activeNumber}</span>
            <span className="text-rule-dark-strong" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-dark-body">{activeSeries}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="meta-mono text-dark-muted" dir="ltr">
              0{activeIndex + 1} / 0{totalEpisodes}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label={isEn ? 'Previous podcast episode' : 'پچھلی پوڈکاسٹ قسط'}
                className="inline-flex h-11 w-11 items-center justify-center border border-rule-dark bg-dark text-dark-body transition-colors hover:border-brand-cyan hover:text-brand-cyan sm:h-8 sm:w-8"
              >
                <PrevIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label={isEn ? 'Next podcast episode' : 'اگلی پوڈکاسٹ قسط'}
                className="inline-flex h-11 w-11 items-center justify-center border border-rule-dark bg-dark text-dark-body transition-colors hover:border-brand-cyan hover:text-brand-cyan sm:h-8 sm:w-8"
              >
                <NextIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 16:9 Cinema Player Frame (uncluttered, single play affordance) */}
        <div className="group relative aspect-video w-full overflow-hidden border-b border-rule-dark bg-dark-surface">
          {activeEpisode.youtubeVideoId ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${activeEpisode.youtubeVideoId}`}
              title={activeTitle}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <a
              href={activeEpisode.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                isEn
                  ? `Watch ${activeTitle} on YouTube (${activeEpisode.duration})`
                  : `یوٹیوب پر دیکھیں: ${activeTitle} (${activeEpisode.duration})`
              }
              className="relative block h-full w-full"
            >
              <img
                src={activeEpisode.thumbnail}
                alt={activeTitle}
                width={1280}
                height={720}
                className="aspect-video h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                loading="eager"
                decoding="async"
              />

              {/* Subtle cinematic vignette */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1419]/80 via-[#0F1419]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Centered tactile broadcast play trigger */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/85 bg-[#0F1419]/75 text-white backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:border-brand-cyan group-hover:bg-brand-cyan group-hover:text-ink motion-reduce:transform-none sm:h-[4.5rem] sm:w-[4.5rem]">
                  <Play className="ms-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
                </span>
              </div>

              {/* Clean bottom metadata corners — zero duplicated text */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
                <span className="meta-mono inline-flex items-center gap-1.5 border border-rule-dark-strong bg-[#0F1419]/90 px-2.5 py-1 text-[11px] font-bold text-brand-cyan">
                  <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span dir="ltr">4K STUDIO SESSION</span>
                </span>
                <span className="meta-mono inline-flex items-center gap-1.5 border border-rule-dark-strong bg-[#0F1419]/90 px-2.5 py-1 text-xs font-bold text-white">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span dir="ltr">{activeEpisode.duration}</span>
                </span>
              </div>
            </a>
          )}
        </div>

        {/* Editorial Stage Synopsis & Primary YouTube CTA */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-dark-muted">{activePublished}</span>
              <span className="meta-mono text-brand-cyan" dir="ltr">
                {activeEpisode.duration} · MULTI-CAM
              </span>
            </div>

            <h3
              className={
                isEn
                  ? 'mt-3 font-serif text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-white sm:text-[1.72rem]'
                  : 'mt-3 text-xl font-bold leading-[1.48] text-white sm:text-[1.6rem]'
              }
            >
              {activeTitle}
            </h3>

            <p className="mt-3.5 border-s-2 border-brand-cyan ps-3 text-xs font-semibold text-dark-body sm:text-sm">
              <span className="text-brand-cyan">
                {isEn ? 'Featured Panel: ' : 'مہمان و پینل: '}
              </span>
              {activeGuest}
            </p>

            <p
              className={
                isEn
                  ? 'mt-4 max-w-[62ch] text-sm leading-[1.7] text-dark-body sm:text-[0.975rem]'
                  : 'mt-4 max-w-[62ch] text-sm leading-[1.88] text-dark-body sm:text-base'
              }
            >
              {activeSummary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule-dark pt-5">
            <a
              href={activeEpisode.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 bg-brand-cyan px-5 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-white sm:text-sm"
            >
              <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              <span>
                {isEn ? 'Watch Full Session on YouTube' : 'یوٹیوب پر مکمل قسط دیکھیں'}
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <span className="meta-mono text-dark-muted" dir="ltr">
              @LOGSTUDIOPK
            </span>
          </div>
        </div>
      </article>

      {/* 5 Columns: Studio Rundown Playlist Rail */}
      <aside
        aria-label={isEn ? 'Podcast episode playlist' : 'پوڈکاسٹ اقساط کی فہرست'}
        className="flex flex-col border border-rule bg-paper lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-rule bg-surface px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <Headphones className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            <span className="text-xs font-bold text-ink sm:text-sm">
              {isEn ? 'Studio Rundown' : 'اسٹوڈیو پلے لسٹ'}
            </span>
          </div>
          <span className="meta-mono font-bold text-brand-blue">
            {isEn ? `0${totalEpisodes} EPISODES` : `۰${totalEpisodes} اقساط`}
          </span>
        </div>

        <ul className="flex-1 divide-y divide-rule">
          {PODCAST_EPISODES.map((episode, index) => {
            const isSelected = index === activeIndex;
            const epTitle = isEn ? episode.titleEn : episode.titleUr;
            const epNumber = isEn ? episode.numberEn : episode.numberUr;
            const epSeries = isEn ? episode.seriesEn : episode.seriesUr;
            const epPublished = isEn ? episode.publishedEn : episode.publishedUr;

            return (
              <li key={episode.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handlePlaylistKeyDown(e, index)}
                  className={`group flex min-h-[6rem] w-full items-start gap-3.5 border-s-4 p-4 text-start transition-colors duration-200 focus-visible:outline-offset-[-3px] sm:p-4.5 ${
                    isSelected
                      ? 'border-brand-blue bg-brand-soft'
                      : 'border-transparent bg-paper hover:bg-surface-hover'
                  }`}
                >
                  <div className="relative aspect-video w-24 shrink-0 overflow-hidden border border-rule bg-dark sm:w-28">
                    <img
                      src={episode.thumbnail}
                      alt=""
                      width={160}
                      height={90}
                      className="aspect-video h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                      loading="lazy"
                      decoding="async"
                    />
                    {isSelected ? (
                      <span
                        className="absolute inset-0 flex items-center justify-center bg-[#0F1419]/55"
                        aria-hidden="true"
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-cyan text-ink">
                          <span className="inline-flex h-3 items-end gap-[2px]">
                            <span className="eq-bar h-2.5 w-[2px] bg-ink" />
                            <span className="eq-bar h-1.5 w-[2px] bg-ink" />
                            <span className="eq-bar h-3 w-[2px] bg-ink" />
                          </span>
                        </span>
                      </span>
                    ) : (
                      <span
                        className="absolute inset-0 flex items-center justify-center bg-[#0F1419]/0 transition-colors duration-200 group-hover:bg-[#0F1419]/35"
                        aria-hidden="true"
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Play className="ms-0.5 h-3 w-3 fill-current" />
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="flex items-center gap-2">
                        <span
                          className={`font-bold ${
                            isSelected ? 'text-brand-navy' : 'text-brand-blue'
                          }`}
                        >
                          {epNumber}
                        </span>
                        {isSelected && (
                          <span className="bg-brand-navy px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {isEn ? 'SELECTED' : 'منتخب'}
                          </span>
                        )}
                      </span>
                      <span className="meta-mono inline-flex items-center gap-1 text-ink-muted">
                        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span dir="ltr">{episode.duration}</span>
                      </span>
                    </div>

                    <h4
                      className={`mt-1.5 line-clamp-2 text-sm font-bold ${
                        isEn ? 'leading-snug' : 'leading-[1.52]'
                      } ${
                        isSelected
                          ? 'text-brand-navy'
                          : 'text-ink transition-colors group-hover:text-brand-blue'
                      }`}
                    >
                      {epTitle}
                    </h4>

                    <p className="mt-1.5 truncate text-[11px] font-medium text-ink-muted">
                      {epSeries} · {epPublished}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-rule bg-surface px-4 py-3 text-xs sm:px-5">
          <span className="font-semibold text-ink-muted">
            {isEn ? 'Complete Archive on YouTube' : 'مکمل آرکائیو یوٹیوب پر'}
          </span>
          <a
            href={activeEpisode.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-blue transition-colors hover:text-brand-navy hover:underline sm:min-h-8"
          >
            <span className="latin-sans">@LogStudioPK</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}

export default PodcastShowcase;
