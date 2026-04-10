'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';
import { useTransition } from 'react';

type BackToEventsButtonProps = {
  className?: string;
};

export default function BackToEventsButton({ className }: BackToEventsButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    startTransition(() => {
      router.push('/#all-events');
    });
  };

  return (
    <Link
      href="/#all-events"
      onClick={handleClick}
      aria-busy={isPending}
      className={`inline-flex items-center gap-2 text-sm font-semibold text-cloud/85 transition hover:text-cloud ${className ?? ''}`}
    >
      {isPending ? <SpinnerIcon /> : <ArrowLeftIcon />}
      {isPending ? 'Returning...' : 'Back to events'}
    </Link>
  );
}

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 animate-spin" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}