'use client';

import { animate } from 'framer-motion';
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
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === activeValue)
  );

  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;
      spotlightX.current = x;
      nav.style.setProperty('--spotlight-x', `${x}px`);
      nav.style.setProperty('--spotlight-opacity', '1');
    };

    const handleMouseLeave = () => {
      nav.style.setProperty('--spotlight-opacity', '0');
      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
      if (!activeItem) return;

      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      const targetX = itemRect.left - navRect.left + itemRect.width / 2;

      animate(spotlightX.current, targetX, {
        type: 'spring',
        stiffness: 220,
        damping: 24,
        onUpdate: (v) => {
          spotlightX.current = v;
          nav.style.setProperty('--spotlight-x', `${v}px`);
        }
      });
    };

    nav.addEventListener('mousemove', handleMouseMove);
    nav.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      nav.removeEventListener('mousemove', handleMouseMove);
      nav.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;
    const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
    if (!activeItem) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const targetX = itemRect.left - navRect.left + itemRect.width / 2;

    animate(ambienceX.current, targetX, {
      type: 'spring',
      stiffness: 220,
      damping: 24,
      onUpdate: (v) => {
        ambienceX.current = v;
        nav.style.setProperty('--ambience-x', `${v}px`);
        if (!spotlightX.current) {
          nav.style.setProperty('--spotlight-x', `${v}px`);
        }
      }
    });
  }, [activeIndex]);

  return (
    <div className={cn('relative', className)}>
      <div
        ref={navRef}
        className="relative inline-flex h-11 w-full overflow-x-auto rounded-full border border-white/15 bg-white/5 px-1.5 backdrop-blur-sm no-scrollbar"
        style={{
          ['--spotlight-x' as string]: '50%',
          ['--ambience-x' as string]: '50%',
          ['--spotlight-opacity' as string]: '0'
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            opacity: 'var(--spotlight-opacity)',
            background:
              'radial-gradient(140px circle at var(--spotlight-x) 100%, rgba(239,68,68,0.2) 0%, transparent 55%)',
            transition: 'opacity 220ms ease'
          }}
        />

        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full"
          style={{
            background:
              'radial-gradient(80px circle at var(--ambience-x) 0%, rgba(239,68,68,0.95) 0%, transparent 100%)'
          }}
        />

        <ul className="relative z-10 flex w-max min-w-full items-center">
          {items.map((item, index) => {
            const isActive = activeValue === item.value;
            return (
              <li key={item.value} className="flex-1 sm:flex-1">
                <button
                  type="button"
                  data-index={index}
                  onClick={() => onChange(item.value)}
                  className={cn(
                    'w-full whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition sm:text-sm',
                    isActive ? 'text-cloud' : 'text-cloud/65 hover:text-cloud'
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
