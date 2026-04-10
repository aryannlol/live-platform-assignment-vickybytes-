'use client';

import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';

type EventStreamActionsProps = {
  eventId: string;
};

export default function EventStreamActions({ eventId }: EventStreamActionsProps) {
  const [liked, setLiked] = useState(false);
  const [watchLater, setWatchLater] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showLikePulse, setShowLikePulse] = useState(false);

  useEffect(() => {
    try {
      const likedMap = JSON.parse(window.localStorage.getItem('likedEvents') || '{}') as Record<string, boolean>;
      const watchMap = JSON.parse(window.localStorage.getItem('watchLaterEvents') || '{}') as Record<string, boolean>;
      setLiked(Boolean(likedMap[eventId]));
      setWatchLater(Boolean(watchMap[eventId]));
    } catch {
      setLiked(false);
      setWatchLater(false);
    }
  }, [eventId]);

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

  const toggleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      try {
        const likedMap = JSON.parse(window.localStorage.getItem('likedEvents') || '{}') as Record<string, boolean>;
        if (next) {
          likedMap[eventId] = true;
        } else {
          delete likedMap[eventId];
        }
        window.localStorage.setItem('likedEvents', JSON.stringify(likedMap));
      } catch {
        // Ignore storage failures and keep local state responsive.
      }
      if (next) {
        setShowHearts(true);
        setShowLikePulse(true);
      }
      return next;
    });
  };

  const toggleWatchLater = () => {
    setWatchLater((prev) => {
      const next = !prev;
      try {
        const watchMap = JSON.parse(window.localStorage.getItem('watchLaterEvents') || '{}') as Record<string, boolean>;
        if (next) {
          watchMap[eventId] = true;
        } else {
          delete watchMap[eventId];
        }
        window.localStorage.setItem('watchLaterEvents', JSON.stringify(watchMap));
      } catch {
        // Ignore storage failures and keep local state responsive.
      }
      if (next) setShowConfetti(true);
      return next;
    });
  };

  return (
    <div className="relative mt-4 flex flex-wrap items-center gap-2">
      <div className="relative">
        <button
          type="button"
          className={`relative inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition ${
            liked
              ? 'border-coral bg-coral text-white shadow-[0_8px_24px_rgba(239,68,68,0.35)]'
              : 'border-white/20 bg-white/5 text-cloud/85 hover:border-white/35 hover:bg-white/10'
          }`}
          onClick={toggleLike}
        >
          <span className="mr-1.5 inline-flex">
            <HeartIcon />
          </span>
          {liked ? 'Liked' : 'Like'}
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
          </div>
        ) : null}
      </div>

      <button
        type="button"
        className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition ${
          watchLater
            ? 'border-seafoam bg-seafoam text-cloud shadow-[0_8px_24px_rgba(16,185,129,0.28)]'
            : 'border-white/20 bg-white/5 text-cloud/85 hover:border-white/35 hover:bg-white/10'
        }`}
        onClick={toggleWatchLater}
      >
        <span className="mr-1.5 inline-flex">
          <BookmarkIcon />
        </span>
        {watchLater ? 'Saved for Later' : 'Watch Later'}
      </button>

      <button
        type="button"
        className="inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-cloud/85 transition hover:border-white/35 hover:bg-white/10"
      >
        Share
      </button>

      {showConfetti ? (
        <div className="pointer-events-none absolute left-[155px] top-1 h-9 w-9">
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

    </div>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12.001 21 10.55 19.7C5.4 15.12 2 12.09 2 8.37 2 5.34 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A5.93 5.93 0 0 1 16.5 3C19.58 3 22 5.34 22 8.37c0 3.72-3.4 6.75-8.55 11.34L12 21Z" />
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
