import { useEffect, useState } from 'react';

interface ConstraintImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ConstraintImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ConstraintImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 text-xs font-medium text-center p-3 ${className}`}
      >
        <span>{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
