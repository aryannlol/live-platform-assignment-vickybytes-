'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import { EventItem } from '@/data/events';

type EventCardProps = {
  event: EventItem;
  delayMs?: number;
  featured?: boolean;
  liked: boolean;
  watchLater: boolean;
  onToggleLike: (id: string) => void;
  onToggleWatchLater: (id: string) => void;
};

export default function EventCard({
  event,
  delayMs = 0,
  featured = false,
  liked,
  watchLater,
  onToggleLike,
  onToggleWatchLater
}: EventCardProps) {
  const [shared, setShared] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showLikePulse, setShowLikePulse] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleShare = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const eventUrl = `${window.location.origin}/event/${event.id}`;
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: event.title,
          text: `Check this event: ${event.title}`,
          url: eventUrl
        });
      } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(eventUrl);
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 1500);
    } catch {
      setShared(false);
    }
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
  };

  const triggerHearts = () => {
    setShowHearts(true);
    setShowLikePulse(true);
  };

  useEffect(() => {
    if (!showConfetti) return;
    const timer = window.setTimeout(() => setShowConfetti(false), 2000);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  useEffect(() => {
    if (!showHearts) return;
    const timer = window.setTimeout(() => setShowHearts(false), 2000);
    return () => window.clearTimeout(timer);
  }, [showHearts]);

  useEffect(() => {
    if (!showLikePulse) return;
    const timer = window.setTimeout(() => setShowLikePulse(false), 800);
    return () => window.clearTimeout(timer);
  }, [showLikePulse]);

  return (
    <Link
      href={`/event/${event.id}`}
      onClick={() => setIsNavigating(true)}
      className={`fade-in-up group relative block overflow-hidden rounded-[28px] shadow-[0_10px_30px_rgba(0,0,0,0.15),inset_0_-40px_80px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.2),inset_0_-50px_90px_rgba(0,0,0,0.5)] ${
        featured ? 'aspect-[4/5] md:aspect-auto md:h-full' : 'aspect-[3/4]'
      }`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="absolute inset-0">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(min-width: 768px) 285px, (min-width: 640px) 255px, 210px"
          className="rounded-[28px] object-cover brightness-[0.88] contrast-[1.08] saturate-[1.06] transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-white/10" />
      <div className="bg-black/28 group-hover:bg-black/38 absolute inset-0 backdrop-blur-[1px] transition duration-300" />

      <div className="absolute left-4 top-4 rounded-2xl border border-white/20 bg-midnight/55 px-3 py-2 text-center text-cloud backdrop-blur-md">
        <p className="text-[26px] font-bold leading-none">{event.date.split(' ')[1].replace(',', '')}</p>
        <p className="text-xs font-medium text-cloud/85">{event.date.split(' ')[0].slice(0, 3)}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const next = !watchLater;
          onToggleWatchLater(event.id);
          if (next) triggerConfetti();
        }}
        className={`absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition ${
          watchLater
            ? 'border-seafoam bg-seafoam text-cloud'
            : 'border-white/20 bg-midnight/50 text-cloud/85 hover:bg-midnight/65'
        }`}
        aria-label={watchLater ? 'Remove from watch later' : 'Add to watch later'}
      >
        <BookmarkIcon />
      </button>

      <div className="absolute inset-x-0 bottom-0 p-5 text-cloud">
        <h3
          className={`title-shadow font-body font-semibold leading-[1.04] tracking-[0.01em] ${
            featured ? 'text-[34px]' : 'text-[26px]'
          }`}
        >
          {event.title}
        </h3>
        <div className="title-shadow mt-2.5 space-y-1.5 text-sm">
          <p className="text-cloud/76 inline-flex items-center gap-2">
            <PinIcon />
            {event.category} Live Stage
          </p>
          <p className="text-cloud/62 inline-flex items-center gap-2">
            <ClockIcon />
            {event.time}
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            className="border-white/20 inline-flex h-9 w-9 items-center justify-center rounded-full border bg-midnight/50 text-cloud/85 opacity-95 backdrop-blur-md transition hover:bg-midnight/65 hover:text-cloud"
            onClick={handleShare}
            aria-label="Share event"
          >
            <ShareIcon />
          </button>
          <div className="relative">
            <button
              type="button"
              className={`relative inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold opacity-90 backdrop-blur-md transition hover:opacity-100 ${
                liked
                  ? 'border-coral bg-coral text-white'
                  : 'border-white/20 bg-midnight/50 text-cloud/85 hover:bg-midnight/65 hover:text-cloud'
              }`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const next = !liked;
                onToggleLike(event.id);
                if (next) triggerHearts();
              }}
              aria-label={liked ? 'Remove from saved events' : 'Save event'}
            >
              <HeartIcon />
              {liked ? 'Saved' : 'Add'}
            </button>

            {showLikePulse ? (
              <>
                <span className="like-ring pointer-events-none absolute inset-0 rounded-full border border-coral/70" />
                <span className="like-ring pointer-events-none absolute inset-0 rounded-full border border-coral/50 [animation-delay:120ms]" />
              </>
            ) : null}

            {showHearts ? (
              <div className="pointer-events-none absolute -top-14 left-1/2 h-10 w-28 -translate-x-1/2">
                {Array.from({ length: 8 }).map((_, idx) => {
                  const tx = (Math.random() - 0.5) * 48;
                  const ty = -(74 + Math.random() * 52);
                  return (
                    <span
                      key={idx}
                      className="like-heart-piece block text-coral"
                      style={
                        {
                          left: `${24 + Math.random() * 52}%`,
                          bottom: `${Math.random() * 6}px`,
                          animationDelay: `${Math.random() * 180}ms`,
                          '--heart-scale': `${0.9 + Math.random() * 0.8}`,
                          '--tw-translate-x': `${tx}px`,
                          '--tw-translate-y': `${ty}px`
                        } as CSSProperties
                      }
                    >
                      ❤️
                    </span>
                  );
                })}

                {Array.from({ length: 5 }).map((_, idx) => {
                  const tx = (Math.random() - 0.5) * 56;
                  const ty = -(35 + Math.random() * 45);
                  return (
                    <span
                      key={`spark-${idx}`}
                      className="like-spark-piece"
                      style={
                        {
                          left: `${28 + Math.random() * 44}%`,
                          bottom: `${6 + Math.random() * 8}px`,
                          animationDelay: `${Math.random() * 150}ms`,
                          '--tw-translate-x': `${tx}px`,
                          '--tw-translate-y': `${ty}px`
                        } as CSSProperties
                      }
                    />
                  );
                })}
              </div>
            ) : null}
          </div>
          <span className="text-cloud/72 ml-auto inline-flex items-center gap-1 text-xs font-medium">
            Open
            <OpenIcon />
          </span>
        </div>
      </div>

      {shared ? (
        <div className="absolute bottom-4 right-4 z-10 rounded-full bg-seafoam px-3 py-1 text-xs font-semibold text-midnight">
          Link copied
        </div>
      ) : null}
      {showConfetti ? (
        <div className="pointer-events-none absolute right-4 top-4 h-9 w-9">
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = idx * 30 * (Math.PI / 180);
            const distance = 34 + Math.random() * 32;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            return (
              <span
                key={idx}
                className="confetti-piece"
                style={
                  {
                    left: '40%',
                    top: '40%',
                    animationDelay: `${Math.random() * 50}ms`,
                    '--piece-size': `${5 + Math.random() * 4}px`,
                    '--tw-translate-x': `${tx}px`,
                    '--tw-translate-y': `${ty}px`,
                    '--rotation': `${180 + Math.random() * 360}deg`
                  } as CSSProperties
                }
              />
            );
          })}
        </div>
      ) : null}

      {isNavigating ? (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-black/45 backdrop-blur-[1px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white">
            <SpinnerIcon />
            Opening
          </span>
        </div>
      ) : null}
    </Link>
  );
}

function SpinnerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 animate-spin" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12.001 21 10.55 19.7C5.4 15.12 2 12.09 2 8.37 2 5.34 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A5.93 5.93 0 0 1 16.5 3C19.58 3 22 5.34 22 8.37c0 3.72-3.4 6.75-8.55 11.34L12 21Z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M12 22s7-5.6 7-12a7 7 0 1 0-14 0c0 6.4 7 12 7 12Z" />
    </svg>
  );
}

function OpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
    </svg>
  );
}
