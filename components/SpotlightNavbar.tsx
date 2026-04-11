'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';

export interface SpotlightItem {
  label: string;
  value: string;
}

type SpotlightNavbarProps = {
  items: SpotlightItem[];
  activeValue: string;
  onChange: (value: string) => void;
  className?: string;
};

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(' ');
}

export default function SpotlightNavbar({ items, activeValue, onChange, className }: SpotlightNavbarProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === activeValue)
  );

  useEffect(() => {
    const nav = navRef.current;
    const activeItem = itemRefs.current[activeIndex];

    if (!nav || !activeItem) return;

    const update = () => {
      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();

      const left = itemRect.left - navRect.left + nav.scrollLeft;
      const center = left + itemRect.width / 2;

      nav.style.setProperty('--active-left', `${left}px`);
      nav.style.setProperty('--active-width', `${itemRect.width}px`);
      nav.style.setProperty('--spotlight-x', `${center}px`);
    };

    const smoothBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    activeItem.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: smoothBehavior
    });

    update();

    const handleResize = () => update();
    const handleScroll = () => update();

    window.addEventListener('resize', handleResize);
    nav.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      nav.removeEventListener('scroll', handleScroll);
    };
  }, [activeIndex]);

  return (
    <div className={cn('relative', className)}>
      <div
        ref={navRef}
        className="relative flex h-11 w-full overflow-x-auto rounded-full border border-white/15 bg-white/5 px-1.5 backdrop-blur-sm no-scrollbar"
        style={
          {
            ['--active-left' as string]: '0px',
            ['--active-width' as string]: '0px',
            ['--spotlight-x' as string]: '50%'
          } as CSSProperties
        }
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(90px circle at var(--spotlight-x) 100%, rgba(239,68,68,0.2), transparent 60%)'
          }}
        />

        <div
          className="pointer-events-none absolute bottom-0 h-[2px] rounded-full transition-all duration-300"
          style={{
            left: 'var(--active-left)',
            width: 'var(--active-width)',
            background:
              'linear-gradient(90deg, rgba(239,68,68,0.7), rgba(239,68,68,1), rgba(239,68,68,0.7))',
            boxShadow: '0 0 10px rgba(239,68,68,0.4)'
          }}
        />

        <ul className="relative z-10 flex min-w-full items-center gap-1">
          {items.map((item, index) => {
            const isActive = activeValue === item.value;

            return (
              <li key={item.value} className="shrink-0">
                <button
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onClick={(e) => {
                    const smoothBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                      ? 'auto'
                      : 'smooth';
                    e.currentTarget.scrollIntoView({
                      inline: 'center',
                      block: 'nearest',
                      behavior: smoothBehavior
                    });
                    onChange(item.value);
                  }}
                  className={cn(
                    'inline-flex h-8 min-w-[72px] items-center justify-center whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-all sm:text-base',
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  )}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
