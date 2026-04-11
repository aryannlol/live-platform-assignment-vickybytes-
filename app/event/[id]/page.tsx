import Link from 'next/link';
import { notFound } from 'next/navigation';
import AvatarWithFallback from '@/components/AvatarWithFallback';
import BackToEventsButton from '@/components/BackToEventsButton';
import ChatBox from '@/components/ChatBox';
import EventStreamActions from '@/components/EventStreamActions';
import { events, getEventSpeakers } from '@/data/events';

type EventPageProps = {
  params: {
    id: string;
  };
};

export default function EventPage({ params }: EventPageProps) {
  const event = events.find((item) => item.id === params.id);
  if (!event) {
    notFound();
  }

  const streamState = event.isTrending ? 'Live Now' : 'Upcoming';
  const speakers = getEventSpeakers(event);
  const streamStateClasses = event.isTrending
    ? 'border-seafoam/70 bg-seafoam/15 text-seafoam'
    : 'border-white/20 bg-white/10 text-cloud/85';

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <BackToEventsButton className="-mt-1 mb-4" />

      <section className="mb-6 text-white">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.09em] ${streamStateClasses}`}
          >
            {streamState}
          </span>
          <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.09em] text-cloud/85">
            {event.category}
          </span>
        </div>

        <h1 className="mt-3 max-w-4xl font-heading text-3xl leading-[0.96] md:text-5xl">{event.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-cloud/65">
          <span className="inline-flex items-center gap-1.5">Date: {event.date}</span>
          <span className="inline-flex items-center gap-1.5">Time: {event.time}</span>
          <span className="inline-flex items-center gap-1.5">Live stream room</span>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:items-start">
        <div>
          <div className="video-shell shadow-[0_16px_44px_rgba(0,0,0,0.45)]">
            <div className="video-frame aspect-video">
              <iframe
                className="h-full w-full"
                src={event.videoUrl}
                title={`${event.title} livestream`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-seafoam/60 bg-midnight/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-seafoam">
                <span className="live-pulse inline-flex h-2 w-2 rounded-full bg-seafoam" />
                Live
              </span>
              <span className="inline-flex rounded-full border border-white/25 bg-midnight/75 px-3 py-1 text-xs font-medium text-cloud/85">
                2.3K watching
              </span>
            </div>

            <span className="pointer-events-none absolute right-3 top-3 inline-flex rounded-full border border-white/25 bg-midnight/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.09em] text-cloud/85">
              {event.category}
            </span>
          </div>

          <EventStreamActions eventId={event.id} />

          <article className="event-article-shell relative mt-4 overflow-hidden rounded-xl border border-white/15 bg-white/5 p-5 md:p-6">
            <div className="pointer-events-none absolute -left-10 -top-12 h-40 w-40 rounded-full bg-coral/18 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 right-0 h-36 w-36 rounded-full bg-seafoam/16 blur-3xl" />
            <div className="article-sheen pointer-events-none absolute inset-x-0 top-0 h-px" />

            <div className="relative z-[1]">
              <h2 className="font-body text-xl font-semibold text-cloud">About this event</h2>
              <p className="mt-2 leading-relaxed text-cloud/80">{event.description}</p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-cloud/70">
                <span className="inline-flex items-center gap-2">
                  <span className="text-cloud/60">Location:</span>
                  <span className="font-semibold text-cloud">{event.location}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="text-cloud/60">Category:</span>
                  <span className="font-semibold text-cloud">{event.category}</span>
                </span>
              </div>

              <div className="mt-4 border-t border-seafoam/20 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-seafoam">Host and speakers</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {speakers.map((speaker) => (
                    <span
                      key={speaker}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-medium text-cloud/90 transition duration-300 hover:-translate-y-0.5 hover:border-seafoam/45 hover:bg-seafoam/12"
                    >
                      <AvatarWithFallback name={speaker} size={20} className="h-5 w-5 rounded-full border border-white/20" />
                      {speaker}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        <div>
          <ChatBox />
        </div>
      </section>
    </main>
  );
}

