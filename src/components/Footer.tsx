import React from 'react';
import { MapPin, Mail, Globe } from 'lucide-react';

export type PolicyTopic = 'ethics' | 'plagiarism' | 'review';

interface FooterProps {
  onNavigateSection?: (sectionHref: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionHref: string
  ) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionHref);
    }
  };

  return (
    <footer className="bg-white dark:bg-black text-[#475569] dark:text-slate-300 border-t border-[#DDE3DD] dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Brand, Venue Address, CMT Acknowledgment & Quick Contact Icons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8 lg:gap-12">
          <div className="md:max-w-[260px] lg:max-w-sm">
            <a
              href="/#home"
              onClick={(e) => handleLink(e, '#home')}
              className="inline-flex items-center focus:outline-none"
              aria-label="ICAST 2027 Home"
            >
              <img
                src="/images/logo-light.webp"
                alt="ICAST 2027 · IEEE Student Branch · IIMT University"
                className="block dark:hidden h-11 sm:h-12 max-w-[230px] w-auto object-contain mix-blend-multiply"
              />
              <img
                src="/images/logo-dark.webp"
                alt="ICAST 2027 · IEEE Student Branch · IIMT University"
                className="hidden dark:block h-11 sm:h-12 max-w-[230px] w-auto object-contain mix-blend-lighten contrast-125 brightness-105"
              />
            </a>

            <p className="mt-4 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#1E3A2F] dark:text-white shrink-0 mt-0.5" />
              <span>
                IIMT University, Greater Noida Campus, Knowledge Park III, Greater Noida, Uttar Pradesh, India
              </span>
            </p>
          </div>

          <div className="flex-1 max-w-md md:mx-auto">
            <p className="text-[12px] sm:text-[13px] leading-[1.5] text-[#475569] dark:text-slate-300 text-left">
              <strong className="font-bold">CMT ACKNOWLEDGMENT:</strong>{' '}
              The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/#contact"
              onClick={(e) => handleLink(e, '#contact')}
              aria-label="Email Secretariat"
              className="w-9 h-9 rounded-none bg-[#F6F8F6] border border-[#DDE3DD] hover:bg-[#1E3A2F] hover:border-[#1E3A2F] hover:text-white text-[#1E3A2F] dark:bg-white/10 dark:border-transparent dark:hover:bg-white dark:hover:text-black dark:text-white flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="/#home"
              onClick={(e) => handleLink(e, '#home')}
              aria-label="Conference Home"
              className="w-9 h-9 rounded-none bg-[#F6F8F6] border border-[#DDE3DD] hover:bg-[#1E3A2F] hover:border-[#1E3A2F] hover:text-white text-[#1E3A2F] dark:bg-white/10 dark:border-transparent dark:hover:bg-white dark:hover:text-black dark:text-white flex items-center justify-center transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#DDE3DD] dark:border-neutral-800 bg-[#F6F8F6] dark:bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-[#475569] dark:text-slate-400 text-center sm:text-left">
          <p>
            &copy; 2027 ICAST &middot; International Conference on Advanced Sensing Technology &middot; Hosted at IIMT University, Greater Noida. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
