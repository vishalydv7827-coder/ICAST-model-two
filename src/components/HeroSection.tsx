import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { HERO_METRICS } from '../data/conferenceData';

interface HeroSectionProps {
  isVisible?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isVisible = true }) => {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-neutral-950 text-white mt-0 pt-0 min-h-0 md:min-h-[100dvh] flex flex-col justify-between"
      >
        {/* Full-Width Architectural Campus Photograph */}
        <img
          src="/images/hero-campus.jpg"
          alt="IIMT University Greater Noida Campus"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />

        {/* Full-bleed Dark Scrim (fades in with full overlay so campus image stays bright on load) */}
        <div
          className={`absolute inset-0 bg-black/45 transition-opacity duration-500 ease-in-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pt-28 sm:pb-12 md:flex-1 md:flex md:flex-col md:justify-center">
          {/* Center Hero Content: ICAST 2027 + Subtitle stay visible; extra details fade in on activity */}
          <div className="relative max-w-3xl mx-auto px-6 py-7 sm:px-12 sm:py-9 text-center">
            {/* Subtle Radial Scrim Behind Title & Subtitle Only */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10"
              style={{
                background:
                  'radial-gradient(circle, rgba(0,0,0,0.48) 0%, transparent 72%)',
              }}
            />

            {/* Precision 12px L-Shaped Viewfinder Corner Brackets (reveal on activity) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none transition-opacity duration-500 ease-out ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/30" />
              <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/30" />
              <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/30" />
              <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/30" />
            </div>

            <div>
              {/* Always Visible Main Title */}
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] drop-shadow-sm">
                ICAST{' '}
                <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                  2027
                </span>
              </h1>

              {/* Location Tag — Hidden Initially, Fades In on Activity */}
              <p
                aria-hidden={!isVisible}
                className={`mt-2.5 inline-flex items-center justify-center gap-2 px-2.5 py-1 font-mono text-xs font-medium tracking-widest text-neutral-200 uppercase transition-all duration-500 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <span className="relative inline-flex items-center justify-center w-3.5 h-3.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white/35 animate-[ping_2.8s_cubic-bezier(0,0,0.2,1)_infinite]"
                  />
                  <MapPin className="relative w-3 h-3 text-white" />
                </span>
                Greater Noida, India
              </p>

              {/* Always Visible Conference Subtitle */}
              <p className="mt-2.5 font-display text-base sm:text-lg font-medium text-white/95 tracking-tight max-w-2xl mx-auto">
                International Conference on Advanced Sensing Technology
              </p>

              {/* Divider & Tagline Caption — Hidden Initially, Fades In on Activity */}
              <div
                aria-hidden={!isVisible}
                className={`transition-all duration-500 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-1 pointer-events-none'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="h-[1px] w-16 bg-white/50 mx-auto my-3"
                />

                <p className="text-sm sm:text-base text-neutral-200 max-w-2xl mx-auto leading-relaxed">
                  Two days of peer-reviewed breakthroughs in physical, quantum, and intelligent sensing.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Compact Frosted-Glass Date Badge — Hidden Initially, Fades In on Activity */}
          <div
            aria-hidden={!isVisible}
            className={`mt-7 sm:mt-8 w-fit mx-auto transition-all duration-500 ease-out ${
              isVisible
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            <div className="rounded-none border border-white/25 bg-black/45 backdrop-blur-md px-8 py-3 flex flex-col items-center justify-center text-center">
              <span className="inline-block font-mono text-xs tracking-widest uppercase text-neutral-300">
                Conference Dates
              </span>
              <div className="mt-1 flex items-center justify-center gap-2 font-display text-base md:text-lg font-semibold tracking-tight text-white tabular-nums">
                <Calendar className="w-4 h-4 text-white/90 shrink-0" />
                <span>16–17 April 2027</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Frosted-Glass Key Metrics Bar — Hidden Initially, Fades In on Activity */}
        <div
          aria-hidden={!isVisible}
          className={`relative z-10 w-full rounded-none backdrop-blur-md bg-white/[0.05] border-t border-white/[0.15] transition-all duration-500 ease-out ${
            isVisible
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.15]">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`px-4 py-3 sm:py-3.5 flex flex-col items-center justify-center text-center ${idx % 2 === 1 ? 'border-l border-white/[0.15] md:border-l-0' : ''
                  }`}
              >
                <div className="font-display text-xl md:text-2xl font-bold text-white tabular-nums tracking-tight leading-tight">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono text-xs tracking-widest uppercase text-neutral-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Partner Logos Strip (Balanced Two-Row Centered Layout) */}
      <section
        aria-label="Organizing Partners and Host Institution"
        className="bg-white dark:bg-black border-b border-[#DDE3DD] dark:border-neutral-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-8 md:gap-10 py-12 md:py-14">
            {/* Top Row: Standalone IEEE & IEEE Student Branch */}
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-20">
              {/* IEEE / IEEE Sensors Council Emblem */}
              <svg
                viewBox="0 0 132 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="IEEE Sensors Council"
                className="h-16 md:h-20 lg:h-[84px] w-auto object-contain shrink-0"
              >
                <path
                  d="M22 2L42 22L22 42L2 22L22 2Z"
                  className="fill-[#00629B] dark:fill-white"
                />
                <path
                  d="M22 9L25.2 15.5H23.1V31.5H20.9V15.5H18.8L22 9Z"
                  className="fill-white dark:fill-black"
                />
                <path
                  d="M15.2 21.8C13.6 23.6 15.8 26.8 22 26.8C28.2 26.8 30.4 23.6 28.8 21.8"
                  className="stroke-white dark:stroke-black"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <text
                  x="50"
                  y="31"
                  className="fill-[#00629B] dark:fill-white"
                  fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
                  fontSize="26"
                  fontWeight="800"
                  letterSpacing="1"
                >
                  IEEE
                </text>
              </svg>

              {/* IEEE Student Branch / IEEE UP Section Logo */}
              <img
                src="/images/ieee-student-branch-logo.jpg"
                alt="IEEE Student Branch IIMT University Greater Noida Campus"
                className="h-[72px] md:h-[88px] lg:h-[96px] max-w-full w-auto object-contain dark:bg-white dark:px-2.5 dark:py-1.5"
              />
            </div>

            {/* Bottom Row: IIMT University Logo */}
            <div className="flex items-center justify-center w-full">
              <img
                src="/images/iimt-logo.png"
                alt="IIMT University"
                className="h-[72px] md:h-[88px] lg:h-[96px] max-w-full w-auto object-contain dark:bg-white dark:px-2.5 dark:py-1.5"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
