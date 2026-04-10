'use client';

import { useMemo, useState } from 'react';

type AvatarWithFallbackProps = {
  name: string;
  size?: number;
  className?: string;
  title?: string;
};

export default function AvatarWithFallback({ name, size = 32, className, title }: AvatarWithFallbackProps) {
  const sources = useMemo(
    () => [
      `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=111827&color=ffffff&size=${Math.max(48, size * 2)}`,
      `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=111827&textColor=ffffff`,
      '/avatar-fallback.svg'
    ],
    [name, size]
  );

  const [sourceIndex, setSourceIndex] = useState(0);

  return (
    <img
      src={sources[sourceIndex]}
      alt={name}
      title={title ?? name}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => {
        setSourceIndex((prev) => (prev < sources.length - 1 ? prev + 1 : prev));
      }}
      className={className}
    />
  );
}