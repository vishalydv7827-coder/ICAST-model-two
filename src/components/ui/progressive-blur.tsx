import React from 'react';

export interface ProgressiveBlurProps {
  className?: string;
  height?: string;
  position?: 'top' | 'bottom' | 'both';
  blurLevels?: number[];
  children?: React.ReactNode;
}

const DEFAULT_BLUR_LEVELS = [0.5, 1, 2, 4, 8, 16, 32, 64];

function buildEdgeGradient(
  direction: 'top' | 'bottom',
  index: number,
  total: number
): string {
  const dir = direction === 'top' ? 'to top' : 'to bottom';
  const start = (index / total) * 100;
  const mid1 = ((index + 1) / total) * 100;
  const mid2 = ((index + 2) / total) * 100;
  const end = Math.min(100, ((index + 3) / total) * 100);

  if (index === total - 1) {
    return `linear-gradient(${dir}, rgba(0, 0, 0, 0) ${start.toFixed(2)}%, rgba(0, 0, 0, 1) ${mid1.toFixed(2)}%, rgba(0, 0, 0, 1) 100%)`;
  }

  return `linear-gradient(${dir}, rgba(0, 0, 0, 0) ${start.toFixed(2)}%, rgba(0, 0, 0, 1) ${mid1.toFixed(2)}%, rgba(0, 0, 0, 1) ${mid2.toFixed(2)}%, rgba(0, 0, 0, 0) ${end.toFixed(2)}%)`;
}

const BlurEdgeStrip: React.FC<{
  edge: 'top' | 'bottom';
  height: string;
  blurLevels: number[];
  className?: string;
}> = ({ edge, height, blurLevels, className = '' }) => {
  const total = blurLevels.length;

  return (
    <div
      aria-hidden="true"
      style={{ height }}
      className={`pointer-events-none absolute inset-x-0 z-10 ${
        edge === 'top' ? 'top-0' : 'bottom-0'
      } ${className}`}
    >
      {/* Subtle translucent edge feather so white-card text fades cleanly */}
      <div
        className={`absolute inset-0 ${
          edge === 'top'
            ? 'bg-gradient-to-b from-white/85 via-white/35 to-transparent dark:from-black/90 dark:via-black/45 dark:to-transparent'
            : 'bg-gradient-to-t from-white/85 via-white/35 to-transparent dark:from-black/90 dark:via-black/45 dark:to-transparent'
        }`}
      />

      {/* Layered CSS backdrop-filter strips with progressive mask-image gradients */}
      {blurLevels.map((blur, idx) => {
        const mask = buildEdgeGradient(edge, idx, total);
        return (
          <div
            key={`${edge}-${blur}-${idx}`}
            style={{
              zIndex: idx + 1,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
            className="pointer-events-none absolute inset-0"
          />
        );
      })}
    </div>
  );
};

export const ProgressiveBlur: React.FC<ProgressiveBlurProps> = ({
  className = '',
  height = '30%',
  position = 'bottom',
  blurLevels = DEFAULT_BLUR_LEVELS,
  children,
}) => {
  return (
    <>
      {children}
      {(position === 'top' || position === 'both') && (
        <BlurEdgeStrip
          edge="top"
          height={height}
          blurLevels={blurLevels}
          className={className}
        />
      )}
      {(position === 'bottom' || position === 'both') && (
        <BlurEdgeStrip
          edge="bottom"
          height={height}
          blurLevels={blurLevels}
          className={className}
        />
      )}
    </>
  );
};

export default ProgressiveBlur;
