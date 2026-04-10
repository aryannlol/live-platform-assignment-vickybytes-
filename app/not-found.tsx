import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-heading text-3xl font-bold text-midnight">Event not found</h1>
      <p className="mt-2 text-slate-600">The event link may be invalid or unavailable.</p>
      <Link href="/" className="mt-6 rounded-full bg-midnight px-4 py-2 font-semibold text-white">
        Go back
      </Link>
    </main>
  );
}
