import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioAssetProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export const StudioAsset: React.FC<StudioAssetProps> = ({
  src,
  alt,
  label,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D4AF37]/40 bg-[#24130C]/80 backdrop-blur-md p-6 text-center shadow-2xl ${className}`}
      >
        <Sparkles className="w-8 h-8 text-[#D4AF37] mb-2 animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
          {label}
        </span>
        <span className="mt-1 text-[11px] text-[#F5E6D3]/60 font-mono">
          {src}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
};