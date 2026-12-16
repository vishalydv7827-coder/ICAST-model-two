import React from 'react';
import {
  ShieldCheck,
  FileText,
  BookOpen,
  Check,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { PUBLICATION_SPECS } from '../data/conferenceData';

interface PublicationSectionProps {
  onOpenSubmitModal: () => void;
  onOpenDetailsPage: () => void;
}

const SPEC_ICONS = {
  ShieldCheck,
  FileText,
  BookOpen,
} as const;

export const PublicationSection: React.FC<PublicationSectionProps> = ({
  onOpenSubmitModal,
  onOpenDetailsPage,
}) => {
  return (
    <section
      id="guidelines"
      className="bg-[#F6F8F6] dark:bg-black border-t border-[#DDE3DD] dark:border-neutral-900 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            Publication &amp; Peer Review Standards
          </h2>
        </div>

        {/* 3-Column Feature Cards (Static Height, Architectural 1px Border Hover) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PUBLICATION_SPECS.map((spec) => {
            const Icon = SPEC_ICONS[spec.iconName];
            return (
              <article
                key={spec.id}
                className="group relative overflow-hidden bg-white dark:bg-[#0a0a0a] dark:hover:bg-[#111111] rounded-none p-7 border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 flex flex-col justify-between transition-colors duration-200"
              >
                {/* 2px Precision Top-Border Trace */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#1E3A2F] dark:bg-white origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />

                <div>
                  <div className="mb-5">
                    <div className="w-12 h-12 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#1E3A2F] dark:text-white group-hover:bg-[#1E3A2F] group-hover:border-[#1E3A2F] group-hover:text-white dark:group-hover:bg-white dark:group-hover:border-white dark:group-hover:text-black transition-colors duration-300 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#111827] dark:text-white">
                    {spec.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] dark:text-neutral-400 leading-relaxed">
                    {spec.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 pt-5 border-t border-[#DDE3DD] dark:border-neutral-800">
                    {spec.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#475569] dark:text-neutral-300"
                      >
                        <Check className="w-4 h-4 text-[#4D7C0F] dark:text-white shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Minimalist Rectangular Button to Dedicated /publication-details Page */}
        <div className="mt-8 flex justify-center">
          <a
            href="/publication-details"
            onClick={(e) => {
              e.preventDefault();
              onOpenDetailsPage();
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-none bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] hover:border-[#1E3A2F] hover:bg-[#1E3A2F] text-[#111827] hover:text-white dark:border-neutral-800 dark:hover:border-white dark:text-white dark:hover:bg-white dark:hover:text-black font-mono text-xs font-semibold uppercase tracking-widest transition-colors duration-200 cursor-pointer"
          >
            <span>See in More Details</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Single Unified Action Bar Directly Below the 3-Column Grid */}
        <div className="mt-6 bg-white dark:bg-[#0a0a0a] rounded-none border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 transition-colors duration-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-400 text-center sm:text-left">
            4-Page Format &middot; Minimum 2 Reviewers &middot; ~20% Acceptance Rate
          </div>
          <button
            type="button"
            onClick={onOpenSubmitModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black font-mono text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer shrink-0"
          >
            Submission Checklist &amp; Portal
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
