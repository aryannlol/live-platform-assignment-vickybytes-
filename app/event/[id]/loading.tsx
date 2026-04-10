export default function EventDetailsLoading() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <div className="mb-4 inline-flex h-10 w-36 rounded-full border border-white/20 bg-white/5" />

      <section className="mb-6 space-y-3">
        <div className="h-6 w-44 rounded-full bg-white/10" />
        <div className="h-10 w-3/4 rounded-xl bg-white/10 md:h-14" />
        <div className="h-4 w-2/3 rounded bg-white/10" />
      </section>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:items-start">
        <div className="space-y-4">
          <div className="shimmer video-shell">
            <div className="video-frame aspect-video bg-white/5" />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="h-10 w-24 rounded-full border border-white/15 bg-white/5" />
            <div className="h-10 w-36 rounded-full border border-white/15 bg-white/5" />
            <div className="h-10 w-20 rounded-full border border-white/15 bg-white/5" />
          </div>

          <article className="shimmer rounded-xl border border-white/15 bg-white/5 p-5 md:p-6">
            <div className="h-6 w-40 rounded bg-white/10" />
            <div className="mt-3 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-[92%] rounded bg-white/10" />
            <div className="mt-2 h-4 w-[70%] rounded bg-white/10" />
          </article>
        </div>

        <aside className="shimmer rounded-2xl border border-white/15 bg-white/5 p-4">
          <div className="h-6 w-36 rounded bg-white/10" />
          <div className="mt-3 space-y-2.5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-10 rounded-lg bg-white/10" />
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}