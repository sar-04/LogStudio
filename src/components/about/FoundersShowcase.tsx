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
  const [revealedCards, setRevealedCards] = useState<boolean[]>(() =>
    FOUNDERS.map((_, index) => index === 0),
  );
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
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setRevealedCards(FOUNDERS.map(() => true));
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener('change', syncMotionPreference);
    return () => mediaQuery.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setRevealedCards(FOUNDERS.map(() => true));
      return;
    }

    let rafId: number | null = null;

    const updateActiveFounderFromScroll = () => {
      rafId = null;
      if (isProgrammaticScrollRef.current) return;

      const triggerY = Math.min(window.innerHeight * 0.34, 300);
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

    let mobileRevealObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      mobileRevealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const idxAttr = entry.target.getAttribute('data-founder-index');
            if (idxAttr === null) continue;
            const idx = Number(idxAttr);
            setRevealedCards((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
            mobileRevealObserver?.unobserve(entry.target);
          }
        },
        {
          threshold: 0.01,
          rootMargin: '0px 0px -16px 0px',
        },
      );

      for (const el of chapterRefs.current) {
        if (el) mobileRevealObserver.observe(el);
      }
    } else {
      setRevealedCards(FOUNDERS.map(() => true));
    }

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
      mobileRevealObserver?.disconnect();
    };
  }, []);

  const handleJumpToFounder = (index: number) => {
    setActiveIndex(index);
    setRevealedCards((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      return next;
    });

    const target = chapterRefs.current[index];
    if (target) {
      isProgrammaticScrollRef.current = true;
      if (scrollUnlockTimerRef.current !== null) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
      scrollUnlockTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        scrollUnlockTimerRef.current = null;
      }, prefersReducedMotion ? 50 : 750);

      const topOffset = 32;
      const rect = target.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - topOffset);

      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const activeFounder: FounderInfo = FOUNDERS[activeIndex] ?? FOUNDERS[0];
  const placeholderNoticeText = isEn
    ? 'Placeholder portrait — official headshot pending'
    : 'عارضی پورٹریٹ — اصل تصویر جلد شامل کی جائے گی';

  return (
    <div
      dir={isEn ? 'ltr' : 'rtl'}
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
    >
      {/* Desktop Sticky Portrait Stage (lg:col-span-5) */}
      <div className="hidden lg:sticky lg:top-8 lg:col-span-5 lg:block">
        <div className="border-t-2 border-brand-cyan bg-dark">
          <div className="relative aspect-[3/4] max-h-[calc(100vh-4rem)] w-full overflow-hidden bg-dark">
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
                  height={1200}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover object-top ${
                    prefersReducedMotion
                      ? 'transition-none'
                      : 'transition-all duration-700 ease-out'
                  } ${
                    isActive
                      ? 'z-10 scale-100 opacity-100'
                      : `z-0 pointer-events-none opacity-0 ${
                          prefersReducedMotion ? 'scale-100' : 'scale-[1.03]'
                        }`
                  }`}
                />
              );
            })}

            {/* Subtle Bottom Editorial Caption Overlay */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52 bg-gradient-to-t from-[#0F1419] via-[#0F1419]/88 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 z-30 p-5 text-white">
              {activeFounder.portraitIsPlaceholder && (
                <div className="mb-3">
                  <span className="inline-flex items-center border border-slate-600/80 bg-[#0F1419]/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-xs">
                    {placeholderNoticeText}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 bg-brand-navy px-2.5 py-1 text-xs font-bold text-white">
                  <span>
                    {isEn ? `FOUNDER ${ordinals[activeIndex]}` : `بانی ${ordinals[activeIndex]}`}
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

              <div className="mt-3">
                <p className="text-2xl font-bold leading-snug text-white">
                  {isEn ? activeFounder.nameEn : activeFounder.nameUr}
                </p>
                <p
                  className={`mt-0.5 text-xs font-semibold text-slate-300 ${
                    isEn ? '' : 'latin-sans tracking-wide'
                  }`}
                >
                  {isEn
                    ? `${activeFounder.nameUr} · ${activeFounder.roleUr}`
                    : `${activeFounder.nameEn} · ${activeFounder.roleEn}`}
                </p>
              </div>

              {/* Quick Pill Buttons (01, 02 / ۰۱, ۰۲) */}
              <div
                className="mt-4 flex items-center justify-between gap-3 border-t border-slate-700/80 pt-3"
                role="group"
                aria-label={
                  isEn
                    ? 'Jump directly to a founder profile'
                    : 'بانیان کی فہرست میں براہِ راست منتقل ہوں'
                }
              >
                <span className="text-xs text-slate-300">
                  {isEn ? 'Select founder:' : 'بانیان کا انتخاب:'}
                </span>
                <div className="flex items-center gap-1.5">
                  {FOUNDERS.map((founder, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={founder.slug}
                        type="button"
                        onClick={() => handleJumpToFounder(idx)}
                        aria-pressed={isSelected}
                        aria-label={
                          isEn
                            ? `${founder.nameEn} — Founder ${ordinals[idx]}`
                            : `${founder.nameUr} — بانی ${ordinals[idx]}`
                        }
                        className={`inline-flex h-8 min-w-10 cursor-pointer items-center justify-center px-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                          isSelected
                            ? 'bg-brand-cyan text-ink'
                            : 'border border-slate-600 bg-dark-surface/90 text-slate-200 hover:border-brand-cyan hover:text-brand-cyan'
                        }`}
                      >
                        {ordinals[idx]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Narrative Column (lg:col-span-7) */}
      <div className="lg:col-span-7">
        <div className="divide-y divide-rule border-y border-rule">
          {FOUNDERS.map((founder, idx) => {
            const isActive = idx === activeIndex;
            const isRevealed = revealedCards[idx] || prefersReducedMotion;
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
                className={`scroll-mt-8 flex flex-col justify-center py-8 lg:min-h-[65vh] lg:py-12 ${
                  prefersReducedMotion
                    ? 'transition-none'
                    : 'transition-all duration-500 ease-out'
                } ${isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${
                  isActive
                    ? 'lg:translate-y-0 lg:opacity-100'
                    : 'lg:translate-y-1 lg:opacity-80'
                }`}
              >
                {/* Mobile Portrait (<1024px) */}
                <div className="mb-6 overflow-hidden border border-rule bg-dark lg:hidden">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-dark">
                    <img
                      src={founder.portrait}
                      alt={
                        isEn
                          ? `${founder.nameEn} — ${founder.roleEn}`
                          : `${founder.nameUr} (${founder.nameEn}) — ${founder.roleUr}`
                      }
                      width={900}
                      height={1200}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="border-t border-slate-800 bg-dark px-4 py-2.5 text-xs text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-brand-cyan">
                        {isEn
                          ? `FOUNDER ${ordinals[idx]} · ${founder.roleEn}`
                          : `بانی ${ordinals[idx]} · ${founder.roleUr}`}
                      </span>
                      <span className={isEn ? 'text-slate-300' : 'latin-sans text-slate-300'}>
                        {isEn ? founder.nameUr : founder.nameEn}
                      </span>
                    </div>
                    {founder.portraitIsPlaceholder && (
                      <p className="mt-1.5 border-t border-slate-800/90 pt-1.5 text-[11px] text-slate-300">
                        {placeholderNoticeText}
                      </p>
                    )}
                  </div>
                </div>

                {/* Numbered Index + Credential Badge */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center bg-brand-navy px-2.5 py-1 text-xs font-bold text-white">
                    {isEn ? `FOUNDER ${ordinals[idx]}` : `بانی ${ordinals[idx]}`}
                  </span>
                  <span className="inline-flex items-center border border-brand-blue/25 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-navy">
                    {founderCredential}
                  </span>
                </div>

                {/* Name + Role */}
                <header className="mt-4">
                  <h3 className={`${isEn ? 'en-headline-h1' : 'urdu-headline-h1'} text-ink`}>
                    {founderName}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-base font-bold text-brand-blue">{founderRole}</span>
                    <span className="text-slate-300" aria-hidden="true">
                      |
                    </span>
                    <span
                      className={`text-sm font-semibold text-ink-muted ${
                        isEn ? '' : 'latin-sans'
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
                  className={`mt-4 max-w-[68ch] text-ink-body ${
                    isEn
                      ? 'en-prose text-base sm:text-[1.0625rem]'
                      : 'text-base leading-[1.85] sm:text-[1.0625rem]'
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
                    className={`mt-3 space-y-2.5 text-sm text-ink-body sm:text-[0.95rem] ${
                      isEn ? 'leading-relaxed' : 'leading-[1.8]'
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

                {/* Career Milestone Timeline (e.g., Tariq Usmani 1986–2026) */}
                {founder.milestones && founder.milestones.length > 0 && (
                  <div className="mt-7 border border-rule border-t-2 border-t-brand-blue bg-surface p-4 sm:p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                      <h4 className="text-sm font-bold text-ink sm:text-base">
                        {isEn
                          ? 'Four-Decade Career Timeline (1986–2026)'
                          : 'صحافتی سفر: 1986 سے 2026 تک'}
                      </h4>
                      <span
                        className={
                          isEn
                            ? 'meta-mono text-brand-blue'
                            : 'text-xs font-bold text-brand-blue'
                        }
                      >
                        {founder.milestones.length} {isEn ? 'MILESTONES' : 'اہم سنگِ میل'}
                      </span>
                    </div>

                    <ol className="mt-4 space-y-3.5 border-s-2 border-brand-blue/30 ps-4">
                      {founder.milestones.map((milestone, mIdx) => {
                        const milestoneBadge = isEn ? milestone.yearEn : milestone.year;
                        const isNumericYear = /^\d{4}$/.test(milestoneBadge);
                        return (
                          <li key={mIdx} className="relative pb-1">
                            <span
                              className="absolute -start-[1.3125rem] top-1.5 h-2.5 w-2.5 border-2 border-brand-blue bg-paper"
                              aria-hidden="true"
                            />
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span
                                className={`inline-flex items-center bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand-navy ${
                                  isNumericYear ? 'meta-mono latin-sans' : ''
                                }`}
                              >
                                {milestoneBadge}
                              </span>
                              <span className="text-sm font-bold text-ink">
                                {isEn ? milestone.outletEn : milestone.outletUr}
                              </span>
                            </div>
                            <p
                              className={`mt-1 text-xs text-ink-body sm:text-sm ${
                                isEn ? 'leading-relaxed' : 'leading-[1.75]'
                              }`}
                            >
                              {isEn ? milestone.detailEn : milestone.detailUr}
                            </p>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {/* Personal Pull-Quote */}
                <blockquote
                  className={`mt-6 border-s-4 border-brand-cyan bg-surface p-4 text-base font-semibold text-ink sm:p-5 ${
                    isEn ? 'leading-relaxed' : 'leading-[1.8]'
                  }`}
                >
                  {isEn ? `“${founderQuote}”` : `«${founderQuote}»`}
                </blockquote>

                {/* Author Profile & X Links */}
                <footer className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`${isEn ? '/en' : ''}/authors/${founder.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 bg-brand-blue px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-navy"
                  >
                    <span>
                      {founder.slug === 'malik-nadeem-ashiq-awan'
                        ? isEn
                          ? 'View Executive Profile'
                          : 'مکمل پروفائل دیکھیں'
                        : isEn
                          ? 'Read Columns & Reports'
                          : 'کالم اور رپورٹس پڑھیں'}
                    </span>
                    <ActionArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={founder.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 border border-rule bg-paper px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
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
  );
}
