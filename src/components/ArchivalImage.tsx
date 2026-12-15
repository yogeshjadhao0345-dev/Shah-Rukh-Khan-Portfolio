import { useState } from 'react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ArchivalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-indigo-soft text-slate-muted px-6 text-center"
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-2xl font-semibold text-indigo-royal">SRK</span>
        <span className="mt-2 text-xs text-slate-muted max-w-[26ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
