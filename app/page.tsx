'use client';

import { useState } from 'react';
import EventListing from '@/components/EventListing';
import TopLiveSection from '@/components/TopLiveSection';
import { events } from '@/data/events';

export default function HomePage() {
  const [watchLaterIds, setWatchLaterIds] = useState<string[]>([]);

  const handleToggleWatchLater = (eventId: string) => {
    setWatchLaterIds((prev) => (prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]));
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <TopLiveSection items={events} watchLaterIds={watchLaterIds} onToggleWatchLater={handleToggleWatchLater} />
      <div id="all-events" className="border-t border-white/10 pt-8">
        <EventListing items={events} watchLaterIds={watchLaterIds} onToggleWatchLater={handleToggleWatchLater} />
      </div>
    </main>
  );
}
