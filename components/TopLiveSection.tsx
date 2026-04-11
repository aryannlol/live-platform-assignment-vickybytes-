'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import AvatarWithFallback from '@/components/AvatarWithFallback';
import { EventItem, getEventSpeakers } from '@/data/events';

type TopLiveSectionProps = {
  items: EventItem[];
  watchLaterIds: string[];
  onToggleWatchLater: (id: string) => void;
};

export default function TopLiveSection({ items, watchLaterIds, onToggleWatchLater }: TopLiveSectionProps) {
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bookmarkBurstId, setBookmarkBurstId] = useState<string | null>(null);
  const [pendingNavId, setPendingNavId] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  const liveEvents = useMemo(() => items.filter((event) => event.isTrending), [items]);
  const featuredPool = useMemo(() => {
    const source = liveEvents.length ? liveEvents : items;
    return source.slice(0, 4);
  }, [items, liveEvents]);
  const scheduleOffsets = useMemo(() => [-12, -5, 45, 110], []);
  const viewerCounts = useMemo(() => ['2.3K', '1.1K', '950', '870'], []);
  const scheduleById = useMemo(() => {
    const base = new Date();
    return new Map(
      featuredPool.map((event, index) => [
        event.id,
        {
          startsAt: new Date(base.getTime() + scheduleOffsets[index % scheduleOffsets.length] * 60000),
          viewers: viewerCounts[index % viewerCounts.length]
        }
      ])
    );
  }, [featuredPool, scheduleOffsets, viewerCounts]);

  const featured = featuredPool[currentIndex] ?? featuredPool[0] ?? items[0];
  const featuredSpeakers = getEventSpeakers(featured).slice(0, 3);
  const sideItems = featuredPool.slice(0, 3).map((event) => {
    const schedule = scheduleById.get(event.id);
    return {
      event,
      status: getEventStatus(schedule?.startsAt ?? new Date(), now, schedule?.viewers ?? '1.0K')
    };
  });

  const toggleWatchLater = (eventId: string) => {
    const nextAdding = !watchLaterIds.includes(eventId);
    if (nextAdding) {
      setBookmarkBurstId(eventId);
      window.setTimeout(() => setBookmarkBurstId((current) => (current === eventId ? null : current)), 900);
    }
    onToggleWatchLater(eventId);
  };

  useEffect(() => {
    if (featuredPool.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredPool.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [featuredPool.length]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <section className="top-live-grid mb-6 grid gap-4 sm:mb-10 sm:gap-6">
        <article className="shimmer relative h-[360px] overflow-hidden rounded-[24px] border border-white/12 bg-white/5 p-4 sm:h-[400px] md:h-[420px] md:rounded-[28px] md:p-5">
          <div className="h-7 w-48 rounded-full bg-white/10" />
          <div className="absolute right-5 top-5 flex gap-1.5">
            <div className="h-8 w-8 rounded-full bg-white/10" />
            <div className="h-8 w-8 rounded-full bg-white/10" />
            <div className="h-8 w-8 rounded-full bg-white/10" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 space-y-3">
            <div className="h-5 w-16 rounded-full bg-white/10" />
            <div className="h-10 w-4/5 rounded-xl bg-white/10 sm:h-12" />
            <div className="h-4 w-1/2 rounded bg-white/10" />
            <div className="h-10 w-36 rounded-full bg-white/10" />
          </div>
        </article>

        <aside className="shimmer border-white/12 h-[360px] rounded-[24px] border bg-white/5 p-4 sm:h-[400px] md:h-[420px] md:rounded-[28px] md:p-5">
          <div className="h-8 w-44 rounded bg-white/10" />
          <div className="mt-3 space-y-2.5">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5">
                <div className="h-11 w-16 rounded-lg bg-white/10" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="h-3 w-20 rounded bg-white/10" />
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-3 w-24 rounded bg-white/10" />
                </div>
                <div className="h-7 w-7 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </aside>
      </section>
    );
  }

  return (
    <section className="top-live-grid mb-6 grid min-w-0 gap-4 sm:mb-10 sm:gap-6 lg:items-stretch">
      <article className="relative min-w-0 h-[360px] overflow-hidden rounded-[24px] shadow-card sm:h-[400px] lg:h-[420px] lg:rounded-[28px]">
        <img
          key={featured.id}
          src={featured.image}
          alt={featured.title}
          className="hero-image-swap absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/75" />

        <div className="absolute left-4 top-4 inline-flex max-w-[calc(100%-8.75rem)] items-center gap-2 rounded-full bg-seafoam px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-cloud shadow-[0_0_20px_rgba(239,68,68,0.6)] sm:left-5 sm:top-5 sm:max-w-none">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cloud" />
          LIVE NOW
          <span className="hidden text-cloud/85 lg:inline">2.3K watching</span>
        </div>

        <div className="absolute right-4 top-4 flex -space-x-2 sm:right-5 sm:top-5">
          {featuredSpeakers.map((name) => (
            <AvatarWithFallback
              key={name}
              name={name}
              size={32}
              className="h-8 w-8 rounded-full border-2 border-midnight"
            />
          ))}
        </div>

        <div
          key={`content-${featured.id}`}
          className="hero-content-swap bg-black/24 absolute inset-x-0 bottom-0 rounded-t-[24px] p-5 text-white lg:rounded-t-[26px] lg:p-6"
        >
          <p className="relative -top-1 mb-1 inline-flex rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white sm:text-xs">
            {featured.category}
          </p>
          <h1
            key={`title-${featured.id}`}
            className="title-shadow max-w-[95%] break-words font-heading text-[30px] leading-[0.92] sm:text-[40px] md:text-[38px] lg:text-[56px]"
          >
            {featured.title}
          </h1>
          <p className="mt-1 font-body text-[11px] tracking-[0.02em] text-white/70 sm:mt-2 sm:text-[13px]">
            Streaming at {featured.time} • {featured.date}
          </p>
          <Link
            href={`/event/${featured.id}`}
            onClick={() => setPendingNavId(featured.id)}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-seafoam bg-seafoam px-5 py-2.5 text-sm font-bold uppercase tracking-[0.08em] text-cloud shadow-[0_8px_24px_rgba(239,68,68,0.35)]"
          >
            {pendingNavId === featured.id ? 'Opening...' : 'Join Stream'}
            <ArrowIcon />
          </Link>
        </div>
      </article>

      <aside className="border-white/12 flex min-w-0 h-[360px] flex-col rounded-[24px] border bg-[#121212]/75 p-3 sm:h-[400px] sm:p-4 lg:h-[420px] lg:rounded-[28px] lg:p-5">
        <p className="mb-2.5 shrink-0 text-center font-heading text-[25px] leading-[0.98] tracking-[0.01em] text-cloud sm:text-[24px] lg:text-[27px]">
          Events Happening Right Now
        </p>
        <div className="no-scrollbar min-h-0 flex-1 space-y-2.5 overflow-x-hidden overflow-y-auto pr-0.5">
          {sideItems.map(({ event, status }, index) => {
            const isFeatured = index === 0;
            const isLive = status.mode === 'live';
            return (
              <Link
                key={event.id}
                href={`/event/${event.id}`}
                onClick={() => setPendingNavId(event.id)}
                className={`block w-full rounded-2xl border px-2.5 py-2.5 text-left sm:px-3 ${
                  isFeatured
                    ? 'border-l-[3px] border-seafoam/70 border-l-seafoam bg-seafoam/10'
                    : 'border-white/15 bg-white/5'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-11 w-16 shrink-0 rounded-lg border border-white/15 object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="mb-0.5 flex items-center gap-2 whitespace-nowrap font-body text-[10px] font-semibold uppercase tracking-[0.08em] text-seafoam">
                      {isLive ? <span className="inline-flex h-2 w-2 rounded-full bg-seafoam" /> : null}
                      {pendingNavId === event.id ? 'OPENING' : status.label}
                    </p>
                    <h2 className="truncate font-body text-sm font-semibold leading-tight text-cloud sm:text-[15px] md:text-base">
                      {event.title}
                    </h2>
                    <p className="mt-0.5 font-body text-[11px] text-cloud/70">{status.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWatchLater(event.id);
                    }}
                    className={`relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs ${
                      watchLaterIds.includes(event.id)
                        ? 'border-seafoam bg-seafoam text-cloud'
                        : 'border-white/20 bg-white/10 text-cloud/90'
                    }`}
                    aria-label={watchLaterIds.includes(event.id) ? 'Remove from watch later' : 'Add to watch later'}
                  >
                    <BookmarkIcon />
                    {bookmarkBurstId === event.id ? (
                      <span className="pointer-events-none absolute inset-0">
                        {Array.from({ length: 10 }).map((_, idx) => {
                          const angle = Math.random() * Math.PI * 2;
                          const distance = 14 + Math.random() * 18;
                          const tx = Math.cos(angle) * distance;
                          const ty = Math.sin(angle) * distance;
                          return (
                            <span
                              key={idx}
                              className="confetti-piece"
                              style={
                                {
                                  left: '50%',
                                  top: '50%',
                                  animationDelay: `${Math.random() * 120}ms`,
                                  '--piece-size': `${4 + Math.random() * 2.5}px`,
                                  '--tw-translate-x': `${tx}px`,
                                  '--tw-translate-y': `${ty}px`,
                                  '--rotation': `${120 + Math.random() * 260}deg`
                                } as CSSProperties
                              }
                            />
                          );
                        })}
                      </span>
                    ) : null}
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="shrink-0 pt-2">
          <Link
            href="#all-events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cloud/85 underline underline-offset-4"
          >
            See all events
            <ArrowIcon />
          </Link>
        </div>
      </aside>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function getEventStatus(startsAt: Date, now: Date, viewers: string) {
  const diffMinutes = Math.round((startsAt.getTime() - now.getTime()) / 60000);

  if (diffMinutes <= 0 && diffMinutes > -120) {
    return {
      mode: 'live' as const,
      label: 'LIVE NOW',
      detail: `${viewers} watching`
    };
  }

  if (diffMinutes > 0) {
    return {
      mode: 'upcoming' as const,
      label: 'UPCOMING',
      detail: `Starts in ${formatDuration(diffMinutes)}`
    };
  }

  return {
    mode: 'upcoming' as const,
    label: 'UPCOMING',
    detail: `Starting soon`
  };
}

function formatDuration(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}
