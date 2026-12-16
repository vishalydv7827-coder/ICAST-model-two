import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  CalendarClock,
  FileText,
} from 'lucide-react';
import { IMPORTANT_DATES } from '../data/conferenceData';

interface CountdownBannerProps {
  onOpenSubmitModal: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// 16 April 2027, 09:00 AM IST (UTC+05:30)
const CONFERENCE_START_MS = new Date('2027-04-16T09:00:00+05:30').getTime();

function computeTimeRemaining(): TimeRemaining {
  const diff = Math.max(0, CONFERENCE_START_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function parseCalendarFlap(dateStr: string): { monthYear: string; day: string } {
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 3) {
    const day = parts[0];
    const monthShort = parts[1].slice(0, 3).toUpperCase();
    const year = parts[2];
    return { monthYear: `${monthShort} ${year}`, day };
  }
  if (parts.length === 2) {
    const [monthsRaw, year] = parts;
    const months = monthsRaw
      .split(/[–-]/)
      .map((m) => m.slice(0, 3).toUpperCase())
      .join('–');
    return { monthYear: year, day: months };
  }
  return { monthYear: 'ICAST', day: dateStr };
}

interface SplitFlapCardProps {
  value: string;
  label: string;
}

const SplitFlapCard: React.FC<SplitFlapCardProps> = ({ value, label }) => {
  const [flap, setFlap] = useState({
    curr: value,
    prev: value,
    flipKey: 0,
    isFlipping: false,
  });

  useEffect(() => {
    setFlap((state) => {
      if (state.curr === value) return state;
      return {
        curr: value,
        prev: state.curr,
        flipKey: state.flipKey + 1,
        isFlipping: true,
      };
    });
  }, [value]);

  const faceClass =
    'font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums leading-none text-[#111827] dark:text-white select-none';

  return (
    <div className="flex flex-col items-center">
      {/* Sharp-cornered Narrow 3D Mechanical Split-Flap Tile */}
      <div className="split-flap-stage relative w-20 sm:w-24 md:w-28 h-20 sm:h-24 rounded-none border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-white/15 dark:hover:border-white/40 bg-white dark:bg-[#0A0A0A] transition-colors duration-200 overflow-hidden">
        {/* Static Upper Half (incoming value) */}
        <div className="absolute top-0 inset-x-0 h-1/2 overflow-hidden bg-white dark:bg-[#0A0A0A]">
          <div className="h-[200%] w-full flex items-center justify-center">
            <span className={faceClass}>{flap.curr}</span>
          </div>
        </div>

        {/* Static Lower Half (previous value during flip, incoming once settled) */}
        <div className="absolute bottom-0 inset-x-0 h-1/2 overflow-hidden bg-white dark:bg-[#111111]">
          <div className="h-[200%] w-full -translate-y-1/2 flex items-center justify-center">
            <span className={faceClass}>
              {flap.isFlipping ? flap.prev : flap.curr}
            </span>
          </div>
        </div>

        {/* Animated Top & Bottom Mechanical Flaps */}
        {flap.isFlipping && (
          <React.Fragment key={flap.flipKey}>
            {/* Falling Top Flap (old value: 0deg -> -90deg) */}
            <div className="anim-split-flap-top absolute top-0 inset-x-0 h-1/2 overflow-hidden bg-white dark:bg-[#0A0A0A] z-20 will-change-transform">
              <div className="h-[200%] w-full flex items-center justify-center">
                <span className={faceClass}>{flap.prev}</span>
              </div>
              <div
                aria-hidden="true"
                className="anim-split-flap-top-shade pointer-events-none absolute inset-0 bg-black"
              />
            </div>

            {/* Unfolding Bottom Flap (new value: 90deg -> 0deg) */}
            <div
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) {
                  setFlap((state) => ({ ...state, isFlipping: false }));
                }
              }}
              className="anim-split-flap-bottom absolute bottom-0 inset-x-0 h-1/2 overflow-hidden bg-white dark:bg-[#111111] z-20 will-change-transform"
            >
              <div className="h-[200%] w-full -translate-y-1/2 flex items-center justify-center">
                <span className={faceClass}>{flap.curr}</span>
              </div>
              <div
                aria-hidden="true"
                className="anim-split-flap-bottom-shade pointer-events-none absolute inset-0 bg-black"
              />
            </div>
          </React.Fragment>
        )}

        {/* Crisp 1px Center Split Crease Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 inset-x-0 h-px -translate-y-1/2 bg-[#DDE3DD] dark:bg-black dark:border-b dark:border-white/15 z-30"
        />

        {/* Subtle Side Hinge Notches */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-1 h-2.5 bg-[#DDE3DD] dark:bg-neutral-800 border-y border-r border-[#C8D1C8] dark:border-white/15 z-30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-1 h-2.5 bg-[#DDE3DD] dark:bg-neutral-800 border-y border-l border-[#C8D1C8] dark:border-white/15 z-30"
        />
      </div>

      {/* Uppercase Monospace Unit Label */}
      <div className="mt-2 font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-400">
        {label}
      </div>
    </div>
  );
};

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  onOpenSubmitModal,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    computeTimeRemaining()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (value: number) => String(value).padStart(2, '0');

  const timerBlocks = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(3, '0') },
    { label: 'HOURS', value: pad(timeLeft.hours) },
    { label: 'MINUTES', value: pad(timeLeft.minutes) },
    { label: 'SECONDS', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="call-for-contributions"
      className="bg-[#F6F8F6] dark:bg-black py-16 sm:py-20 lg:py-24 border-y border-[#DDE3DD] dark:border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Header & 3D Split-Flap Live Countdown */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="font-mono text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-400 mb-2">
            Schedule &amp; Submissions
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827] dark:text-white">
            Call for Contributions — ICAST 2027
          </h2>

          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 font-mono text-xs tracking-widest uppercase">
            <Clock className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-white shrink-0" />
            <span>16 April 2027 · 09:00 AM IST</span>
          </div>

          <div
            aria-label="Conference countdown timer"
            className="mt-6 flex items-center justify-center gap-2.5 sm:gap-3.5 max-w-lg mx-auto"
          >
            {timerBlocks.map((block) => (
              <SplitFlapCard
                key={block.label}
                value={block.value}
                label={block.label}
              />
            ))}
          </div>
        </div>

        {/* Subsection 1: Call for Papers */}
        <div
          id="call-for-papers"
          className="bg-white dark:bg-[#0a0a0a] rounded-none p-6 sm:p-8 border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 transition-colors duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-11 h-11 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#1E3A2F] dark:text-white flex items-center justify-center shrink-0 mt-0.5">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
                Call for Papers
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#475569] dark:text-neutral-300 leading-relaxed">
                Researchers, faculty, and industry engineers are invited to submit original, unpublished 4-page manuscripts across all 7 technical tracks for peer-reviewed presentation and electronic proceedings publication.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black font-mono text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
            >
              Submit Manuscript
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Subsection 2: Condensed Sharp-Bordered Important Dates Ledger */}
        <div
          id="important-dates"
          className="mt-6 bg-white dark:bg-[#0a0a0a] rounded-none p-6 sm:p-8 border border-[#DDE3DD] dark:border-neutral-800"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#DDE3DD] dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#1E3A2F] dark:text-white flex items-center justify-center shrink-0">
                <CalendarClock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111827] dark:text-white">
                  Important Dates &amp; Submission Milestones
                </h3>
                <p className="mt-0.5 font-mono text-xs tracking-widest uppercase text-[#475569] dark:text-neutral-400">
                  All Deadlines
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center shrink-0 inline-flex items-center px-3 py-1.5 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#4D7C0F] dark:text-neutral-200 font-mono text-xs tracking-widest uppercase tabular-nums">
              16–17 April 2027
            </span>
          </div>

          {/* Static Single-Row Milestone Ledger (Date Badge, Title & One-Line Subtitle) */}
          <div className="rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-black divide-y divide-[#DDE3DD] dark:divide-neutral-800">
            {IMPORTANT_DATES.map((item) => {
              const { monthYear, day } = parseCalendarFlap(item.date);

              return (
                <div
                  key={item.milestone}
                  className={`px-4 sm:px-6 py-4 flex items-center gap-4 sm:gap-6 ${
                    item.status === 'highlight'
                      ? 'border-l-2 border-l-[#1E3A2F] dark:border-l-white'
                      : ''
                  }`}
                >
                  {/* Left: Compact Static Tear-Off Calendar Tile */}
                  <div
                    aria-label={item.date}
                    className="w-20 sm:w-24 shrink-0 rounded-none select-none"
                  >
                    <div className="bg-[#1E3A2F] dark:bg-neutral-900 border border-[#1E3A2F] dark:border-white/15 px-1.5 py-1 text-center">
                      <span className="block font-mono text-[10px] font-semibold tracking-wider uppercase text-white tabular-nums whitespace-nowrap">
                        {monthYear}
                      </span>
                    </div>

                    <div
                      className={`relative border border-t-0 px-1.5 py-2 text-center bg-white dark:bg-[#0A0A0A] ${
                        item.status === 'highlight'
                          ? 'border-[#1E3A2F] dark:border-white/30'
                          : 'border-[#DDE3DD] dark:border-white/15'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 inset-x-0 h-px bg-[#DDE3DD]/80 dark:bg-white/10"
                      />
                      <span
                        className={`relative z-10 block font-display font-extrabold tracking-tight tabular-nums leading-none whitespace-nowrap ${
                          day.length > 5
                            ? 'text-xs sm:text-sm py-0.5'
                            : 'text-xl sm:text-2xl'
                        } ${
                          item.status === 'highlight'
                            ? 'text-[#4D7C0F] dark:text-white'
                            : 'text-[#111827] dark:text-white'
                        }`}
                      >
                        {day}
                      </span>
                    </div>
                  </div>

                  {/* Right: Milestone Title & One-Line Subtitle */}
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm sm:text-base font-bold tracking-tight text-[#111827] dark:text-white">
                      {item.milestone}
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#475569] dark:text-neutral-400 truncate">
                      {item.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
