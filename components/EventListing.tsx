'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import EventCard from '@/components/EventCard';
import SpotlightNavbar from '@/components/SpotlightNavbar';
import { EventCategory, EventItem } from '@/data/events';

type EventListingProps = {
  items: EventItem[];
  watchLaterIds: string[];
  onToggleWatchLater: (id: string) => void;
};

type CollectionFilter = 'All' | 'Trending' | 'Liked' | 'WatchLater';
type FilterType = CollectionFilter | EventCategory;

export default function EventListing({ items, watchLaterIds, onToggleWatchLater }: EventListingProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const rowScrollRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const filterOptions: Array<{ value: FilterType; label: string }> = [
    { value: 'All', label: 'All' },
    { value: 'Trending', label: 'Trending' },
    { value: 'Liked', label: 'Liked' },
    { value: 'WatchLater', label: 'Watch Later' },
    { value: 'Tech', label: 'Tech' },
    { value: 'Gaming', label: 'Gaming' },
    { value: 'Music', label: 'Music' },
    { value: 'Design', label: 'Design' }
  ];

  const categoryRows: EventCategory[] = ['Tech', 'Gaming', 'Music', 'Design'];

  const queryMatchedEvents = useMemo(() => {
    return items.filter(
      (event) =>
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.category.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  const filteredEvents = useMemo(() => {
    return queryMatchedEvents.filter((event) => {
      const filterMatch =
        filter === 'All'
          ? true
          : filter === 'Trending'
            ? event.isTrending
            : filter === 'Liked'
              ? likedIds.includes(event.id)
              : filter === 'WatchLater'
                ? watchLaterIds.includes(event.id)
                : event.category === filter;

      return filterMatch;
    });
  }, [queryMatchedEvents, filter, likedIds, watchLaterIds]);

  const eventRows = useMemo(() => {
    if (filter !== 'All') {
      return [
        {
          id: String(filter),
          title: getFilterTitle(filter),
          items: filteredEvents
        }
      ];
    }

    const rows: Array<{ id: string; title: string; items: EventItem[] }> = [];
    const trendingItems = queryMatchedEvents.filter((event) => event.isTrending);
    if (trendingItems.length) {
      rows.push({ id: 'trending', title: 'Trending', items: trendingItems });
    }

    categoryRows.forEach((category) => {
      const categoryItems = queryMatchedEvents.filter((event) => event.category === category);
      if (categoryItems.length) {
        rows.push({ id: category, title: category, items: categoryItems });
      }
    });

    return rows;
  }, [filter, filteredEvents, queryMatchedEvents, categoryRows]);

  const totalVisibleCount = filter === 'All' ? queryMatchedEvents.length : filteredEvents.length;
  const hasAnyResults = eventRows.some((row) => row.items.length > 0);

  const handleToggleLike = (eventId: string) => {
    setLikedIds((prev) => (prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]));
  };

  const scrollRowBy = (rowId: string, direction: 'left' | 'right') => {
    const rowEl = rowScrollRefs.current[rowId];
    if (!rowEl) return;
    const delta = direction === 'left' ? -280 : 280;
    rowEl.scrollBy({ left: delta, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
  }, [searchOpen]);

  if (loading) {
    return (
      <div className="space-y-7">
        <section className="shimmer rounded-2xl border border-white/12 bg-white/5 p-4 shadow-card md:p-5">
          <div className="mb-3 h-4 w-24 rounded bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="h-11 min-w-0 flex-1 rounded-xl bg-white/10" />

            <div className="flex items-center gap-1.5">
              <div className="h-10 w-0 rounded-full bg-white/10 sm:w-56" />
              <div className="h-10 w-10 rounded-full bg-white/10" />
              <div className="hidden h-8 w-24 rounded-full bg-white/10 sm:block" />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          {Array.from({ length: 3 }).map((_, rowIdx) => (
            <div key={rowIdx} className="space-y-3">
              <div className="h-4 w-28 rounded bg-white/10" />
              <div className="no-scrollbar flex gap-4 overflow-x-auto overflow-y-hidden pb-1 touch-pan-x">
                {Array.from({ length: 4 }).map((__, idx) => (
                  <div key={idx} className="shimmer h-[280px] w-[220px] shrink-0 rounded-[28px] bg-white/10" />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="space-y-4">
        <p className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-[0.09em] text-seafoam">
          <TuneIcon />
          Filter Bar
        </p>

        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <SpotlightNavbar
              items={filterOptions.map((option) => ({ label: option.label, value: option.value }))}
              activeValue={filter}
              onChange={(value) => setFilter(value as FilterType)}
            />
          </div>

          <div className="flex flex-none items-center gap-1.5">
            <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? 'w-36 sm:w-56' : 'w-0'}`}>
              <div className="relative">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search events..."
                  className="h-10 w-full rounded-full border border-white/15 bg-white/5 pl-3 pr-9 text-sm text-cloud outline-none placeholder:text-cloud/55"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cloud/80 transition hover:bg-white/20"
                    aria-label="Clear search"
                  >
                    <CloseIcon />
                  </button>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cloud/80 transition hover:border-white/30 hover:text-cloud"
              aria-label={searchOpen ? 'Close search' : 'Open search'}
            >
              <SearchButtonIcon />
            </button>

            <span className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-cloud/80 sm:inline-flex">
              {totalVisibleCount} events
            </span>
          </div>
        </div>
      </div>

      {hasAnyResults ? (
        <section className="space-y-6">
          {eventRows.map((row) => (
            <article key={row.id} className="min-w-0 space-y-3">
              <div className="flex items-end justify-between gap-3">
                <h3 className="font-heading text-[20px] font-semibold uppercase tracking-[0.05em] text-cloud sm:text-[22px]">
                  {row.title}
                </h3>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-medium text-cloud/60">{row.items.length} items</span>
                  {row.items.length >= 3 ? (
                    <span className="text-[11px] font-medium text-cloud/50 lg:hidden">Swipe to see more</span>
                  ) : null}
                  <div className="hidden items-center gap-2 lg:inline-flex">
                    <button
                      type="button"
                      onClick={() => scrollRowBy(row.id, 'left')}
                      className="p-0 text-cloud/55 transition hover:text-cloud"
                      aria-label={`Scroll ${row.title} left`}
                    >
                      <ArrowLeftIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRowBy(row.id, 'right')}
                      className="p-0 text-cloud/55 transition hover:text-cloud"
                      aria-label={`Scroll ${row.title} right`}
                    >
                      <ArrowRightIcon />
                    </button>
                  </div>
                </div>
              </div>

              <div
                ref={(el) => {
                  rowScrollRefs.current[row.id] = el;
                }}
                className="no-scrollbar max-w-full overscroll-x-contain flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2 px-1 sm:px-0 scroll-px-4 touch-pan-x"
              >
                {row.items.map((event, index) => (
                  <div key={`${row.id}-${event.id}`} className="w-[210px] shrink-0 snap-start sm:w-[255px] md:w-[285px]">
                    <EventCard
                      event={event}
                      delayMs={24 * (index % 8)}
                      liked={likedIds.includes(event.id)}
                      watchLater={watchLaterIds.includes(event.id)}
                      onToggleLike={handleToggleLike}
                      onToggleWatchLater={onToggleWatchLater}
                    />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {!hasAnyResults ? (
        <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-8 text-center text-cloud">
          <span className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-seafoam">
            <SearchOffIcon />
          </span>
          <p className="text-base font-semibold">No events found</p>
          <p className="mt-1 text-sm text-cloud/60">Try a different search term or choose another filter.</p>
        </div>
      ) : null}
    </div>
  );
}

function getFilterTitle(filter: FilterType) {
  switch (filter) {
    case 'WatchLater':
      return 'Watch Later';
    default:
      return filter;
  }
}

function SearchOffIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5M4 4l16 16" />
    </svg>
  );
}

function SearchButtonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function TuneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M4 21v-7m0-4V3m8 18v-5m0-4V3m8 18v-9m0-4V3" />
      <path d="M1 14h6m6 2h6M9 8h6" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

