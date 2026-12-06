import { useEffect, useRef, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { FOUNDERS, type FounderInfo } from '../../data/site';

export interface FoundersShowcaseProps {
  lang?: 'ur' | 'en';
}

const URDU_ORDINALS = ['۰۱', '۰۲', '۰۳', '۰۴'] as const;
const EN_ORDINALS = ['01', '02', '03', '04'] as const;

export function FoundersShowcase({ lang = 'ur' }: FoundersShowcaseProps) {
  const isEn = lang === 'en';
  const ordinals = isEn ? EN_ORDINALS : URDU_ORDINALS;
  const ActionArrow = isEn ? ArrowUpRight : ArrowUpLeft;

  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const isProgrammaticScrollRef = useRef(false);
  const scrollUnlockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    syncMotionPreference();
    mediaQuery.addEventListener('change', syncMotionPreference);
    return () => mediaQuery.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId: number | null = null;

    const updateActiveFounderFromScroll = () => {
      rafId = null;
      if (isProgrammaticScrollRef.current) return;

      const triggerY = Math.min(window.innerHeight * 0.36, 320);
      let nextIndex = 0;

      for (let i = 0; i < chapterRefs.current.length; i += 1) {
        const el = chapterRefs.current[i];
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          nextIndex = i;
        }
      }

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFounderFromScroll);
    };

    const unlockProgrammaticScroll = () => {
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
        scrollUnlockTimerRef.current = null;
      }
      if (isProgrammaticScrollRef.current) {
        isProgrammaticScrollRef.current = false;
      }
    };

    const handleScrollEnd = () => {
      if (!isProgrammaticScrollRef.current) return;
      unlockProgrammaticScroll();
      scheduleSync();
    };

    updateActiveFounderFromScroll();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('wheel', unlockProgrammaticScroll, { passive: true });
    window.addEventListener('touchstart', unlockProgrammaticScroll, { passive: true });
    window.addEventListener('keydown', unlockProgrammaticScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('wheel', unlockProgrammaticScroll);
      window.removeEventListener('touchstart', unlockProgrammaticScroll);
      window.removeEventListener('keydown', unlockProgrammaticScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, []);

  const handleJumpToFounder = (index: number) => {
    setActiveIndex(index);

    const target = chapterRefs.current[index];
    if (target) {
      isProgrammaticScrollRef.current = true;
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
      scrollUnlockTimerRef.current = window.setTimeout(
        () => {
          isProgrammaticScrollRef.current = false;
          scrollUnlockTimerRef.current = null;
        },
        prefersReducedMotion ? 50 : 750,
      );

      const topOffset = 104;
      const rect = target.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - topOffset);

      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const activeFounder: FounderInfo = FOUNDERS[activeIndex] ?? FOUNDERS[0];

  return (
    <div dir={isEn ? 'ltr' : 'rtl'} className="space-y-6 lg:space-y-0">
      {/* Mobile / Tablet Quick Founder Directory Switcher (<1024px) */}
      <div
        role="group"
        aria-label={isEn ? 'Jump to founder profile' : 'بانیان کا انتخاب'}
        className="grid grid-cols-2 gap-2 border border-rule bg-surface p-2 lg:hidden"
      >
        {FOUNDERS.map((founder, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={founder.slug}
              type="button"
              onClick={() => handleJumpToFounder(idx)}
              aria-pressed={isSelected}
              className={`flex min-h-12 flex-col items-start justify-center border px-3 py-2 text-start transition-colors ${
                isSelected
                  ? 'border-brand-blue bg-brand-navy text-white'
                  : 'border-rule bg-paper text-ink hover:border-brand-blue hover:text-brand-blue'
              }`}
            >
              <span
                className={`text-[11px] font-bold ${
                  isSelected ? 'text-brand-cyan' : 'text-brand-blue'
                }`}
              >
                {ordinals[idx]} · {isEn ? founder.roleEn : founder.roleUr}
              </span>
              <span className="mt-0.5 line-clamp-1 text-xs font-bold">
                {isEn ? founder.nameEn : founder.nameUr}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Desktop Sticky Portrait Stage (lg:col-span-5) */}
        <div
          data-surface="dark"
          className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
        >
          <div className="border border-rule-dark border-t-4 border-t-brand-cyan bg-dark">
            {/* Portrait Frame */}
            <div className="relative aspect-[4/5] max-h-[calc(100vh-14rem)] w-full overflow-hidden bg-dark">
              {FOUNDERS.map((founder, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <img
                    key={founder.slug}
                    src={founder.portrait}
                    alt={
                      isEn
                        ? `${founder.nameEn} — ${founder.roleEn}`
                        : `${founder.nameUr} (${founder.nameEn}) — ${founder.roleUr}`
                    }
                    width={900}
                    height={1125}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 h-full w-full object-cover object-top ${
                      prefersReducedMotion
                        ? 'transition-none'
                        : 'transition-all duration-500 ease-out'
                    } ${
                      isActive
                        ? 'z-10 scale-100 opacity-100'
                        : `pointer-events-none z-0 opacity-0 ${
                            prefersReducedMotion ? 'scale-100' : 'scale-[1.02]'
                          }`
                    }`}
                  />
                );
              })}

              {/* Clean bottom scrim leaving full portrait uncluttered */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#0F1419] via-[#0F1419]/82 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 z-30 p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 bg-brand-navy px-2.5 py-1 text-xs font-bold text-white">
                    <span>
                      {isEn
                        ? `FOUNDER ${ordinals[activeIndex]}`
                        : `بانی ${ordinals[activeIndex]}`}
                    </span>
                    <span className="text-brand-cyan" aria-hidden="true">
                      ·
                    </span>
                    <span>{isEn ? activeFounder.roleEn : activeFounder.roleUr}</span>
                  </span>
                  <span className="meta-mono latin-sans text-brand-cyan">
                    {activeFounder.xHandle}
                  </span>
                </div>

                <p
                  className={
                    isEn
                      ? 'mt-3 font-serif text-2xl font-semibold leading-tight text-white'
                      : 'mt-3 text-2xl font-bold leading-snug text-white'
                  }
                >
                  {isEn ? activeFounder.nameEn : activeFounder.nameUr}
                </p>
                <p className="mt-1 text-xs font-semibold text-dark-body">
                  <span className={isEn ? 'urdu-inline' : 'latin-sans tracking-wide'}>
                    {isEn
                      ? `${activeFounder.nameUr} · ${activeFounder.roleUr}`
                      : `${activeFounder.nameEn} · ${activeFounder.roleEn}`}
                  </span>
                </p>
              </div>
            </div>

            {/* Named 2-Column Founder Switcher Panel */}
            <div
              role="group"
              aria-label={
                isEn
                  ? 'Jump directly to a founder profile'
                  : 'بانیان کی فہرست میں براہِ راست منتقل ہوں'
              }
              className="grid grid-cols-2 border-t border-rule-dark"
            >
              {FOUNDERS.map((founder, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={founder.slug}
                    type="button"
                    onClick={() => handleJumpToFounder(idx)}
                    aria-pressed={isSelected}
                    className={`flex min-h-16 flex-col items-start justify-center border-t-2 border-s border-s-rule-dark px-4 py-3 text-start transition-colors first:border-s-0 ${
                      isSelected
                        ? 'border-t-brand-cyan bg-dark-elevated text-white'
                        : 'border-t-transparent bg-dark-surface text-dark-body hover:bg-dark-elevated/70 hover:text-white'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold ${
                        isSelected ? 'text-brand-cyan' : 'text-dark-muted'
                      }`}
                    >
                      {ordinals[idx]} · {isEn ? founder.roleEn : founder.roleUr}
                    </span>
                    <span className="mt-1 line-clamp-1 text-xs font-bold">
                      {isEn ? founder.nameEn : founder.nameUr}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scrolling Narrative Column (lg:col-span-7) */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-rule border-y border-rule">
            {FOUNDERS.map((founder, idx) => {
              const isActive = idx === activeIndex;
              const founderName = isEn ? founder.nameEn : founder.nameUr;
              const founderRole = isEn ? founder.roleEn : founder.roleUr;
              const founderCredential = isEn ? founder.credentialEn : founder.credentialUr;
              const founderBio = isEn ? founder.bioEn : founder.bioUr;
              const founderAchievements = isEn ? founder.achievementsEn : founder.achievementsUr;
              const founderQuote = isEn ? founder.quoteEn : founder.quoteUr;

              return (
                <article
                  key={founder.slug}
                  id={`founder-${founder.slug}`}
                  data-founder-index={idx}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className={`scroll-mt-24 flex flex-col justify-center py-8 lg:min-h-[64vh] lg:border-s-2 lg:py-12 lg:ps-7 ${
                    prefersReducedMotion
                      ? 'transition-none'
                      : 'transition-all duration-300 ease-out'
                  } ${
                    isActive
                      ? 'lg:border-brand-blue lg:opacity-100'
                      : 'lg:border-transparent lg:opacity-80 hover:lg:opacity-100'
                  }`}
                >
                  {/* Mobile Portrait (<1024px) */}
                  <div className="mb-6 overflow-hidden border border-rule bg-dark lg:hidden">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-dark">
                      <img
                        src={founder.portrait}
                        alt={
                          isEn
                            ? `${founder.nameEn} — ${founder.roleEn}`
                            : `${founder.nameUr} (${founder.nameEn}) — ${founder.roleUr}`
                        }
                        width={900}
                        height={1125}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="border-t-2 border-brand-cyan bg-dark px-4 py-3 text-xs text-white">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-brand-cyan">
                          {isEn
                            ? `FOUNDER ${ordinals[idx]} · ${founder.roleEn}`
                            : `بانی ${ordinals[idx]} · ${founder.roleUr}`}
                        </span>
                        <span
                          className={
                            isEn
                              ? 'urdu-inline text-dark-body'
                              : 'latin-sans text-dark-body'
                          }
                        >
                          {isEn ? founder.nameUr : founder.nameEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Numbered Index + Credential Badge */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center bg-brand-navy px-2.5 py-1 text-xs font-bold text-white">
                      {isEn ? `FOUNDER ${ordinals[idx]}` : `بانی ${ordinals[idx]}`}
                    </span>
                    <span className="inline-flex items-center border border-brand-soft-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-navy">
                      {founderCredential}
                    </span>
                  </div>

                  {/* Name + Role */}
                  <header className="mt-4">
                    <h3 className={`${isEn ? 'en-headline-h1' : 'urdu-headline-h1'} text-ink`}>
                      {founderName}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-base font-bold text-brand-blue">{founderRole}</span>
                      <span className="text-rule-subtle" aria-hidden="true">
                        /
                      </span>
                      <span
                        className={`text-sm font-semibold text-ink-muted ${
                          isEn ? 'urdu-inline' : 'latin-sans'
                        }`}
                      >
                        {isEn
                          ? `${founder.nameUr} — ${founder.roleUr}`
                          : `${founder.nameEn} — ${founder.roleEn}`}
                      </span>
                    </div>
                  </header>

                  {/* Editorial Bio */}
                  <p
                    className={`mt-4 max-w-[66ch] text-ink-body ${
                      isEn
                        ? 'text-base leading-[1.7] sm:text-[1.0625rem]'
                        : 'text-base leading-[1.88] sm:text-[1.0625rem]'
                    }`}
                  >
                    {founderBio}
                  </p>

                  {/* Key Achievements */}
                  <div className="mt-6">
                    <h4 className="border-b border-rule pb-2 text-sm font-bold text-ink">
                      {isEn ? 'Key Achievements & Leadership' : 'نمایاں کارنامے اور قیادت'}
                    </h4>
                    <ul
                      className={`mt-3.5 space-y-2.5 text-sm text-ink-body sm:text-[0.95rem] ${
                        isEn ? 'leading-relaxed' : 'leading-[1.82]'
                      }`}
                    >
                      {founderAchievements.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brand-blue"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Career Milestone Ledger (Tariq Usmani 1986–2026) */}
                  {founder.milestones && founder.milestones.length > 0 && (
                    <div className="mt-8 border border-rule border-t-2 border-t-brand-navy bg-surface">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule bg-paper px-5 py-3.5">
                        <h4 className="text-sm font-bold text-ink sm:text-base">
                          {isEn
                            ? 'Four-Decade Career Timeline (1986–2026)'
                            : 'صحافتی سفر: 1986 سے 2026 تک'}
                        </h4>
                        <span
                          className={
                            isEn
                              ? 'meta-mono font-bold text-brand-blue'
                              : 'text-xs font-bold text-brand-blue'
                          }
                        >
                          {founder.milestones.length}{' '}
                          {isEn ? 'MILESTONES' : 'اہم سنگِ میل'}
                        </span>
                      </div>

                      <ol className="divide-y divide-rule">
                        {founder.milestones.map((milestone, mIdx) => {
                          const milestoneBadge = isEn ? milestone.yearEn : milestone.year;
                          const isAnchorYear = /^\d{4}$/.test(milestoneBadge);

                          return (
                            <li
                              key={mIdx}
                              className="grid grid-cols-1 gap-2 px-5 py-3.5 transition-colors hover:bg-paper/80 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                            >
                              <div className="sm:col-span-4">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-bold ${
                                    isAnchorYear
                                      ? 'meta-mono latin-sans bg-brand-navy text-white'
                                      : 'border border-brand-soft-border bg-brand-soft text-brand-navy'
                                  }`}
                                >
                                  {milestoneBadge}
                                </span>
                              </div>
                              <div className="sm:col-span-8">
                                <p className="text-sm font-bold text-ink">
                                  {isEn ? milestone.outletEn : milestone.outletUr}
                                </p>
                                <p
                                  className={`mt-1 text-xs text-ink-body sm:text-sm ${
                                    isEn ? 'leading-relaxed' : 'leading-[1.78]'
                                  }`}
                                >
                                  {isEn ? milestone.detailEn : milestone.detailUr}
                                </p>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}

                  {/* Personal Pull-Quote */}
                  <blockquote
                    className={`mt-7 border-s-4 border-brand-cyan bg-surface p-5 text-ink sm:p-6 ${
                      isEn
                        ? 'en-pullquote text-lg leading-[1.55] sm:text-xl'
                        : 'text-base font-semibold leading-[1.85] sm:text-lg'
                    }`}
                  >
                    {isEn ? `“${founderQuote}”` : `«${founderQuote}»`}
                  </blockquote>

                  {/* Author Profile & X Links */}
                  <footer className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={`${isEn ? '/en' : ''}/authors/${founder.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 bg-brand-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-navy"
                    >
                      <span>
                        {founder.slug === 'malik-nadeem-ashiq-awan'
                          ? isEn
                            ? 'View Executive Profile'
                            : 'مکمل پروفائل دیکھیں'
                          : isEn
                            ? 'Read Profile & Timeline'
                            : 'مکمل پروفائل اور سفر پڑھیں'}
                      </span>
                      <ActionArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={founder.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 border border-rule-subtle bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
                    >
                      <span>{isEn ? 'Follow on X' : 'ایکس پر فالو کریں'}</span>
                      <span className="meta-mono latin-sans text-brand-blue">
                        {founder.xHandle}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
