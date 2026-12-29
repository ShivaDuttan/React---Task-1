import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  fallbackText?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  width,
  height,
  fallbackText,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const label = fallbackText || alt.slice(0, 1).toUpperCase() || 'S';
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#2274a5] text-white font-semibold select-none ${className}`}
        style={{ width, height }}
        aria-label={alt}
      >
        {label}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
