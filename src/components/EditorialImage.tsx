import React, { useState } from 'react';
import { Plane } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  objectPosition?: 'center' | 'top';
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  className = '',
  fallbackTitle = 'Flying Jurist Editorial Archive',
  priority = false,
  objectPosition = 'center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0B192C] via-[#13263E] to-[#1D3557] text-[#FAF9F6] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, #C27D1A 1px, transparent 1px), radial-gradient(circle at 75% 75%, #FAF9F6 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <Plane className="w-8 h-8 text-[#C27D1A] mb-3 relative z-10" strokeWidth={1.5} />
        <p className="font-serif text-sm md:text-base tracking-wide text-[#FAF9F6]/90 relative z-10 max-w-xs">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EDF3FA] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out transform-gpu ${
          objectPosition === 'top' ? 'object-top' : 'object-center'
        }`}
      />
    </div>
  );
};
