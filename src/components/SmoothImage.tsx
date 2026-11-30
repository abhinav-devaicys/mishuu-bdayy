import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

const loadedSrcCache = new Set<string>();

interface SmoothImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  style?: CSSProperties;
  loading?: 'eager' | 'lazy';
  draggable?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  placeholderClassName?: string;
  fallback?: ReactNode;
  onError?: () => void;
}

export function SmoothImage({
  src,
  alt,
  className = '',
  wrapperClassName = 'h-full w-full',
  style,
  loading = 'eager',
  draggable = false,
  referrerPolicy = 'no-referrer',
  placeholderClassName = 'bg-[#F4B8CC]/18',
  fallback,
  onError,
}: SmoothImageProps) {
  const [isLoaded, setIsLoaded] = useState(() => loadedSrcCache.has(src));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoaded(loadedSrcCache.has(src));
    setHasError(false);
  }, [src]);

  if (hasError) {
    return <>{fallback ?? null}</>;
  }

  return (
    <span className={`relative block ${wrapperClassName}`}>
      {!isLoaded && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 ${placeholderClassName}`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy={referrerPolicy}
        draggable={draggable}
        style={style}
        onLoad={() => {
          loadedSrcCache.add(src);
          setIsLoaded(true);
        }}
        onError={() => {
          setHasError(true);
          onError?.();
        }}
        className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
}
