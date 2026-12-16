import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TECHNICAL_TRACKS, type TechnicalTrack } from '../data/conferenceData';

interface TracksSectionProps {
  onSelectTrack: (track: TechnicalTrack) => void;
}

/**
 * Domain-specific animated SVG icon for each of the 7 technical tracks.
 * High-contrast Forest Slate (#1E3A2F) in light theme, crisp white in dark mode.
 */
const TrackDomainIcon: React.FC<{ trackId: string }> = ({ trackId }) => {
  switch (trackId) {
    case 'electrical-sensors':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white"
          aria-hidden="true"
        >
          <rect
            x="6"
            y="6"
            width="36"
            height="36"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <path
            d="M26 10L15 26H24L21 38L33 21H24L26 10Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.14"
            className="anim-hv-flicker origin-center"
          />
        </svg>
      );

    case 'optical-sensors':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white"
          aria-hidden="true"
        >
          <g className="anim-ray-emit origin-center opacity-35 group-hover:opacity-100 transition-opacity">
            <line x1="24" y1="6" x2="24" y2="11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="24" y1="37" x2="24" y2="42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="33.5" y1="33.5" x2="37" y2="37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="37" y1="11" x2="33.5" y2="14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="14.5" y1="33.5" x2="11" y2="37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <path
            d="M7 24C11 16.5 17 13.5 24 13.5C31 13.5 37 16.5 41 24C37 31.5 31 34.5 24 34.5C17 34.5 11 31.5 7 24Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="1.8" fill="currentColor" />
        </svg>
      );

    case 'quantum-sensors':
      return (
        <svg
          viewBox="0 0 48 48"
          overflow="visible"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white"
          aria-hidden="true"
        >
          {/* Central nucleus */}
          <circle cx="24" cy="24" r="2.8" fill="currentColor" />

          {/* Clean 2D orbital rings centered around (24, 24) */}
          <g className="anim-orbit-base">
            <g className="anim-orbit-boost">
              {[
                { angle: 0, dur: '4.5s', begin: '0s', opacity: 0.85 },
                { angle: 60, dur: '5.2s', begin: '-1.7s', opacity: 0.75 },
                { angle: -60, dur: '5.8s', begin: '-3.1s', opacity: 0.65 },
              ].map((ring) => (
                <g key={ring.angle} transform={`rotate(${ring.angle} 24 24)`}>
                  <path
                    d="M 7,24 A 17,6.2 0 1,0 41,24 A 17,6.2 0 1,0 7,24"
                    stroke="currentColor"
                    strokeOpacity={ring.opacity}
                    strokeWidth="1.5"
                  />
                  <circle r="1.5" fill="currentColor">
                    <animateMotion
                      dur={ring.dur}
                      begin={ring.begin}
                      repeatCount="indefinite"
                      path="M 7,24 A 17,6.2 0 1,0 41,24 A 17,6.2 0 1,0 7,24"
                    />
                  </circle>
                </g>
              ))}
            </g>
          </g>
        </svg>
      );

    case 'cyber-systems':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="12"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            className="opacity-0 anim-sonar-ring"
          />
          <circle
            cx="24"
            cy="24"
            r="12"
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeWidth="1.3"
            className="opacity-0 anim-sonar-ring-delay"
          />

          <rect
            x="15"
            y="15"
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="1.9"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <rect x="20" y="20" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />

          {[
            { x1: 19, y1: 9, x2: 19, y2: 15, delay: '0ms' },
            { x1: 24, y1: 9, x2: 24, y2: 15, delay: '100ms' },
            { x1: 29, y1: 9, x2: 29, y2: 15, delay: '200ms' },
            { x1: 33, y1: 19, x2: 39, y2: 19, delay: '300ms' },
            { x1: 33, y1: 24, x2: 39, y2: 24, delay: '400ms' },
            { x1: 33, y1: 29, x2: 39, y2: 29, delay: '500ms' },
            { x1: 29, y1: 33, x2: 29, y2: 39, delay: '600ms' },
            { x1: 24, y1: 33, x2: 24, y2: 39, delay: '700ms' },
            { x1: 19, y1: 33, x2: 19, y2: 39, delay: '800ms' },
            { x1: 9, y1: 29, x2: 15, y2: 29, delay: '900ms' },
            { x1: 9, y1: 24, x2: 15, y2: 24, delay: '1000ms' },
            { x1: 9, y1: 19, x2: 15, y2: 19, delay: '1100ms' },
          ].map((pin, idx) => (
            <line
              key={idx}
              x1={pin.x1}
              y1={pin.y1}
              x2={pin.x2}
              y2={pin.y2}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ animationDelay: pin.delay }}
              className="opacity-65 anim-pin-packet"
            />
          ))}
        </svg>
      );

    case 'industry-4-5':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx="35"
            cy="12"
            r="2.1"
            fill="currentColor"
            className="opacity-0 anim-smoke-1"
          />
          <circle
            cx="37"
            cy="9"
            r="2.6"
            fill="currentColor"
            className="opacity-0 anim-smoke-2"
          />

          <path
            d="M8 40V23L17 28V23L26 28V18H39V40H8Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M32 18V13H37V18" stroke="currentColor" strokeWidth="1.8" />

          <g style={{ transformOrigin: '17px 34px' }} className="anim-gear-cw">
            <circle cx="17" cy="34" r="3.4" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M17 29.2V30.5M17 37.5V38.8M12.2 34H13.5M20.5 34H21.8M13.6 30.6L14.5 31.5M19.5 36.5L20.4 37.4M20.4 30.6L19.5 31.5M14.5 36.5L13.6 37.4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          <g style={{ transformOrigin: '25.5px 34px' }} className="anim-gear-ccw">
            <circle cx="25.5" cy="34" r="2.7" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M25.5 30V31.1M25.5 36.9V38M21.5 34H22.6M28.4 34H29.5M22.7 31.2L23.5 32M27.5 36L28.3 36.8M28.3 31.2L27.5 32M23.5 36L22.7 36.8"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'simulation-modelling':
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M24 38L10 31L24 24L38 31L24 38Z"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeLinejoin="round"
            className="transition-transform duration-300 ease-out group-hover:translate-y-[5px]"
          />
          <path
            d="M24 31L10 24L24 17L38 24L24 31Z"
            stroke="currentColor"
            strokeOpacity="0.82"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path
            d="M24 24L10 17L24 10L38 17L24 24Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.16"
            className="transition-transform duration-300 ease-out group-hover:-translate-y-[5px]"
          />
        </svg>
      );

    case 'biosensors':
    default:
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-8 h-8 text-[#1E3A2F] dark:text-white"
          aria-hidden="true"
        >
          <g className="anim-lub-dub">
            <path
              d="M24 39C24 39 10 30.2 10 19.6C10 15.1 13.5 11.5 17.8 11.5C20.5 11.5 22.8 12.9 24 14.9C25.2 12.9 27.5 11.5 30.2 11.5C34.5 11.5 38 15.1 38 19.6C38 30.2 24 39 24 39Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
              fill="currentColor"
              fillOpacity="0.1"
            />
            <path
              d="M15.5 24H19.5L21.8 19.5L25.2 28.5L27.5 24H32.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );
  }
};

/**
 * Domain-specific background / border micro-effects confined strictly to card hover states.
 * Forest Slate (#1E3A2F) & Muted Moss (#4D7C0F) in light theme; crisp white preserved under `dark:`.
 */
const TrackHoverOverlay: React.FC<{ trackId: string }> = ({ trackId }) => {
  switch (trackId) {
    case 'electrical-sensors':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-5 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-b border-[#DDE3DD] dark:border-white/10"
        >
          <svg
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            className="w-[200%] h-full anim-osc-wave text-[#1E3A2F]/75 dark:text-white/75"
            fill="none"
          >
            <path
              d="M0 12 Q12.5 2 25 12 T50 12 T75 12 L82 4 L88 20 L94 12 Q106.5 2 119 12 T144 12 T169 12 L176 4 L182 20 L188 12 Q200 2 212.5 12 T237.5 12 T262.5 12 L270 4 L276 20 L282 12 Q294.5 2 307 12 T332 12 T357 12 L364 4 L370 20 L376 12 Q388 2 400 12"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case 'optical-sensors':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {/* Full-card diagonal glossy light-refraction sweep */}
          <div className="anim-laser-sweep w-28 h-full bg-gradient-to-r from-transparent via-[#1E3A2F]/10 to-transparent dark:via-white/18" />
          {/* Crisp laser edge highlight spanning top & bottom */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#1E3A2F]/70 to-transparent dark:via-white/60" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4D7C0F]/45 to-transparent dark:via-white/30" />
        </div>
      );

    case 'quantum-sensors':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {[
            { top: '10%', left: '8%', delay: '0ms', size: 'w-1 h-1' },
            { top: '14%', right: '8%', delay: '450ms', size: 'w-1.5 h-1.5' },
            { bottom: '14%', left: '8%', delay: '900ms', size: 'w-1.5 h-1.5' },
            { bottom: '12%', right: '8%', delay: '1300ms', size: 'w-1 h-1' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{
                top: dot.top,
                right: dot.right,
                left: dot.left,
                bottom: dot.bottom,
                animationDelay: dot.delay,
              }}
              className={`absolute ${dot.size} rounded-full bg-[#4D7C0F]/40 dark:bg-white/35 anim-quantum-particle`}
            />
          ))}
        </div>
      );

    case 'industry-4-5':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div className="anim-telemetry-scan w-full h-14 bg-gradient-to-b from-transparent via-[#1E3A2F]/[0.05] to-[#1E3A2F]/[0.14] border-b border-[#1E3A2F]/40 dark:via-white/[0.08] dark:to-white/20 dark:border-white/30" />
        </div>
      );

    case 'simulation-modelling':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <svg
            viewBox="0 0 240 240"
            preserveAspectRatio="none"
            className="w-full h-full text-slate-900/[0.08] dark:text-white/[0.09]"
            fill="none"
          >
            <path
              d="M0 40 L240 0 M0 90 L240 50 M0 140 L240 100 M0 190 L240 150 M0 240 L240 200"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <path
              d="M0 0 L240 70 M0 55 L240 125 M0 110 L240 180 M0 165 L240 235"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <path
              d="M40 0 V240 M100 0 V240 M160 0 V240 M220 0 V240"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="0.7"
            />
          </svg>
        </div>
      );

    default:
      return null;
  }
};

export const TracksSection: React.FC<TracksSectionProps> = ({ onSelectTrack }) => {
  return (
    <section
      id="tracks"
      className="bg-[#F6F8F6] dark:bg-black py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            Technical Tracks
          </h2>
        </div>

        {/* Balanced Architectural Grid (4-column top row + 3-column full-width bottom row on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {TECHNICAL_TRACKS.map((track, idx) => {
            const isBiosensors = track.id === 'biosensors';
            const spanClass =
              idx < 4
                ? 'lg:col-span-3'
                : idx === 6
                  ? 'sm:col-span-2 sm:w-[calc(50%-0.625rem)] sm:mx-auto lg:w-auto lg:mx-0 lg:col-span-4'
                  : 'lg:col-span-4';

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(track)}
                className={`group relative overflow-hidden text-center items-center w-full ${spanClass} bg-white dark:bg-[#0a0a0a] dark:hover:bg-[#111111] rounded-none p-6 border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 transition-colors duration-200 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E3A2F]/30 dark:focus:ring-white/40`}
              >
                {/* Domain-Specific Hover Background Effect */}
                <TrackHoverOverlay trackId={track.id} />

                <div className="relative z-10 w-full flex flex-col items-center">
                  {/* Horizontally Centered Icon at Top */}
                  <div className="flex items-center justify-center h-12 mb-4">
                    <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <TrackDomainIcon trackId={track.id} />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold tracking-tight text-[#111827] dark:text-white leading-snug">
                    {track.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#475569] dark:text-neutral-400 dark:group-hover:text-neutral-300 transition-colors leading-relaxed">
                    {track.shortDescription}
                  </p>
                </div>

                {/* Hover-Revealed Centered Footer Link + Biosensors ECG Divider Trace */}
                <div className="relative z-10 w-full mt-5 pt-4 border-t border-transparent group-hover:border-[#DDE3DD] dark:group-hover:border-white/[0.12] transition-colors duration-300">
                  {isBiosensors && (
                    <svg
                      viewBox="0 0 260 18"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[9px] left-0 w-full h-[18px] text-[#1E3A2F] dark:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      fill="none"
                    >
                      <path
                        d="M0 9 H62 L70 9 L75 3 L80 15 L85 2 L90 16 L95 9 H162 L170 9 L175 4 L180 14 L185 2 L190 15 L195 9 H260"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ecg-trace-path anim-ecg-trace"
                      />
                    </svg>
                  )}

                  <div className="flex items-center justify-center gap-1.5 font-mono text-xs tracking-wider uppercase text-[#4D7C0F] dark:text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>View Topics &amp; Scope</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
