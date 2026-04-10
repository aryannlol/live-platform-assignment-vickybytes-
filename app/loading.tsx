export default function RootLoading() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <section className="top-live-grid mb-6 grid gap-4 sm:mb-10 sm:gap-6">
        <article className="shimmer relative h-[360px] overflow-hidden rounded-[24px] border border-white/12 bg-white/5 p-4 sm:h-[400px] md:h-[420px] md:rounded-[28px] md:p-5">
          <div className="h-7 w-48 rounded-full bg-white/10" />
          <div className="absolute bottom-5 left-5 right-5 space-y-3">
            <div className="h-5 w-16 rounded-full bg-white/10" />
            <div className="h-10 w-4/5 rounded-xl bg-white/10 sm:h-12" />
            <div className="h-4 w-1/2 rounded bg-white/10" />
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
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="space-y-6 border-t border-white/10 pt-8">
        {Array.from({ length: 3 }).map((_, rowIdx) => (
          <div key={rowIdx} className="space-y-3">
            <div className="h-4 w-28 rounded bg-white/10" />
            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
              {Array.from({ length: 4 }).map((__, idx) => (
                <div key={idx} className="shimmer h-[280px] w-[220px] shrink-0 rounded-[28px] bg-white/10" />
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}