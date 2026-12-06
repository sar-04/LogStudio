import { useState } from 'react';
import { Clock, ExternalLink, Headphones, Play } from 'lucide-react';
import { PODCAST_EPISODES, type PodcastEpisode } from '../../data/studio';

export interface PodcastShowcaseProps {
  lang?: 'ur' | 'en';
}

export function PodcastShowcase({ lang = 'ur' }: PodcastShowcaseProps) {
  const isEn = lang === 'en';
  const [activeIndex, setActiveIndex] = useState(0);
  const activeEpisode: PodcastEpisode = PODCAST_EPISODES[activeIndex] ?? PODCAST_EPISODES[0];

  const activeTitle = isEn ? activeEpisode.titleEn : activeEpisode.titleUr;
  const activeSeries = isEn ? activeEpisode.seriesEn : activeEpisode.seriesUr;
  const activeNumber = isEn ? activeEpisode.numberEn : activeEpisode.numberUr;
  const activeGuest = isEn ? activeEpisode.guestEn : activeEpisode.guestUr;
  const activeSummary = isEn ? activeEpisode.summaryEn : activeEpisode.summaryUr;
  const activePublished = isEn ? activeEpisode.publishedEn : activeEpisode.publishedUr;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* 7 Columns: Active Broadcast Stage */}
      <article className="flex flex-col border border-slate-800 border-t-4 border-t-brand-cyan bg-dark text-white lg:col-span-7">
        <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-dark-surface">
          {activeEpisode.youtubeVideoId ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${activeEpisode.youtubeVideoId}`}
              title={activeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <img
                src={activeEpisode.thumbnail}
                alt={activeTitle}
                width={1280}
                height={720}
                className="aspect-video h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />

              {/* Top-corner badges */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3 sm:p-4">
                <span className="inline-flex items-center gap-1.5 border border-brand-cyan/40 bg-dark/90 px-2.5 py-1 text-xs font-bold text-brand-cyan">
                  <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeNumber}</span>
                </span>
                <span className="meta-mono inline-flex items-center gap-1.5 border border-slate-700 bg-dark/90 px-2.5 py-1 text-xs font-bold text-white">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span dir="ltr">{activeEpisode.duration}</span>
                </span>
              </div>

              {/* Bottom editorial caption bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1419] via-[#0F1419]/85 to-transparent px-4 pt-12 pb-3 sm:px-6 sm:pb-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-brand-cyan">
                  <span>{activeSeries}</span>
                  <span className="text-slate-500" aria-hidden="true">·</span>
                  <span className="text-slate-200">{activeGuest}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Stage Body: Episode Details & Primary YouTube CTA */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-brand-cyan">
                {activeNumber} · {activeSeries}
              </span>
              <span className="meta-mono inline-flex items-center gap-1 text-slate-300">
                <Clock className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                <span dir="ltr">{activeEpisode.duration}</span>
              </span>
            </div>

            <h3
              className={
                isEn
                  ? 'mt-3 font-sans text-xl font-extrabold leading-snug text-white sm:text-2xl'
                  : 'mt-3 text-xl font-bold leading-[1.45] text-white sm:text-2xl'
              }
            >
              {activeTitle}
            </h3>

            <p className="mt-2 text-xs font-semibold text-slate-300 sm:text-sm">
              <span className="text-brand-cyan">
                {isEn ? 'Featured Guest: ' : 'مہمان و پینل: '}
              </span>
              {activeGuest}
            </p>

            <p
              className={
                isEn
                  ? 'mt-3 text-sm leading-relaxed text-slate-300 sm:text-base'
                  : 'mt-3 text-sm leading-[1.85] text-slate-300 sm:text-base'
              }
            >
              {activeSummary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
            <span className="text-xs font-medium text-slate-400">{activePublished}</span>

            <a
              href={activeEpisode.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-brand-blue px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-cyan hover:text-ink sm:px-5 sm:text-sm"
            >
              <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              <span>
                {isEn ? 'Watch Episode on YouTube ↗' : 'یوٹیوب پر قسط دیکھیں ↗'}
              </span>
            </a>
          </div>
        </div>
      </article>

      {/* 5 Columns: Episode Playlist Rail */}
      <aside
        aria-label={isEn ? 'Podcast episode playlist' : 'پوڈکاسٹ اقساط کی فہرست'}
        className="flex flex-col border border-rule bg-paper lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-rule bg-surface px-4 py-3">
          <div className="flex items-center gap-2">
            <Headphones className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            <span className="text-xs font-bold text-ink sm:text-sm">
              {isEn ? 'Studio Playlist' : 'اسٹوڈیو پلے لسٹ'}
            </span>
          </div>
          <span className="meta-mono text-xs font-bold text-brand-blue">
            {isEn ? `0${PODCAST_EPISODES.length} EPISODES` : `۰${PODCAST_EPISODES.length} اقساط`}
          </span>
        </div>

        <div className="flex-1 divide-y divide-rule">
          {PODCAST_EPISODES.map((episode, index) => {
            const isSelected = index === activeIndex;
            const epTitle = isEn ? episode.titleEn : episode.titleUr;
            const epNumber = isEn ? episode.numberEn : episode.numberUr;
            const epPublished = isEn ? episode.publishedEn : episode.publishedUr;

            return (
              <button
                key={episode.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full items-start gap-3.5 border-s-4 p-4 text-start transition-colors focus-visible:outline-offset-[-3px] ${
                  isSelected
                    ? 'border-brand-blue bg-brand-soft'
                    : 'border-transparent bg-paper hover:bg-surface'
                }`}
              >
                <div className="relative aspect-video w-24 shrink-0 overflow-hidden border border-rule bg-dark sm:w-28">
                  <img
                    src={episode.thumbnail}
                    alt={epTitle}
                    width={160}
                    height={90}
                    className="aspect-video h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  {isSelected && (
                    <span className="absolute inset-0 flex items-center justify-center bg-dark/45">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-cyan text-ink">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`font-bold ${
                        isSelected ? 'text-brand-navy' : 'text-brand-blue'
                      }`}
                    >
                      {epNumber}
                    </span>
                    <span className="meta-mono inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span dir="ltr">{episode.duration}</span>
                    </span>
                  </div>

                  <h4
                    className={`mt-1 line-clamp-2 text-sm font-bold leading-snug ${
                      isSelected ? 'text-brand-navy' : 'text-ink'
                    }`}
                  >
                    {epTitle}
                  </h4>

                  <p className="mt-1.5 text-[11px] font-medium text-ink-muted">{epPublished}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-rule bg-surface px-4 py-3 text-xs">
          <span className="font-semibold text-ink-muted">
            {isEn ? 'All sessions on YouTube' : 'مکمل اقساط یوٹیوب پر'}
          </span>
          <a
            href={activeEpisode.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-brand-blue transition-colors hover:text-brand-navy hover:underline"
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
