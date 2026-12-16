import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown, Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../data/conferenceData';

interface NavbarProps {
  isDark: boolean;
  isVisible?: boolean;
  forceSolid?: boolean;
  forcedActiveSection?: string;
  onNavigateSection?: (sectionHref: string) => void;
  onToggleTheme: () => void;
  onOpenSubmitModal: () => void;
}

const SECTION_ANCHORS = [
  '#home',
  '#tracks',
  '#guidelines',
  '#committees',
  '#call-for-contributions',
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  isVisible = true,
  forceSolid = false,
  forcedActiveSection,
  onNavigateSection,
  onToggleTheme,
  onOpenSubmitModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navItemRefs = useRef<Record<string, HTMLElement | null>>({});

  const effectiveScrolled = forceSolid || isScrolled;
  const effectiveActiveSection = forcedActiveSection || activeSection;

  const updateIndicator = useCallback(() => {
    const navEl = navRef.current;
    const activeEl = navItemRefs.current[effectiveActiveSection];
    if (!navEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    setIndicator({
      left: itemRect.left - navRect.left,
      width: itemRect.width,
      ready: true,
    });
  }, [effectiveActiveSection]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
      if (forcedActiveSection) return;

      const offset = 160;
      let current = '#home';
      for (const id of SECTION_ANCHORS) {
        const el = document.querySelector(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [forcedActiveSection]);

  useEffect(() => {
    updateIndicator();
    const timeoutId = window.setTimeout(updateIndicator, 320);
    window.addEventListener('resize', updateIndicator);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator, effectiveScrolled, isDark, isVisible]);

  useEffect(() => {
    if (!isVisible) {
      setDesktopDropdownOpen(false);
    }
  }, [isVisible]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDesktopDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionHref?: string
  ) => {
    if (sectionHref) {
      if (
        sectionHref === '#call-for-papers' ||
        sectionHref === '#important-dates'
      ) {
        setActiveSection('#call-for-contributions');
      } else {
        setActiveSection(sectionHref);
      }

      if (onNavigateSection) {
        e.preventDefault();
        onNavigateSection(sectionHref);
      }
    }
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
  };

  return (
    <header
      aria-hidden={!isVisible}
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-500 ease-in-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}
    >
      <div
        className={`relative mx-auto rounded-none flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 ease-in-out ${
          isVisible ? 'pointer-events-auto' : 'pointer-events-none'
        } ${effectiveScrolled
          ? 'w-[94%] max-w-6xl mt-2 px-5 h-14 bg-white/95 dark:bg-black/95 backdrop-blur-lg border border-[#DDE3DD] dark:border-white/15 shadow-[0_2px_12px_-2px_rgba(17,24,39,0.06)] dark:shadow-none text-[#111827] dark:text-slate-100'
          : 'w-full max-w-7xl mt-0 px-6 lg:px-10 h-20 bg-transparent border border-transparent shadow-none text-white'
          }`}
      >
        {/* Left: Theme-Synced Combined Logo Lockup + Hairline Divider */}
        <div className="flex items-center shrink-0">
          <a
            href="/#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="inline-flex items-center shrink-0 focus:outline-none"
          >
            <img
              src="/images/logo-light.webp"
              alt="ICAST 2027 · IEEE Student Branch · IIMT University"
              className={`block dark:hidden w-auto object-contain shrink-0 transition-all duration-300 ease-in-out ${effectiveScrolled
                ? 'h-8 mix-blend-multiply'
                : 'h-10 bg-white/95 px-1.5 py-0.5'
                }`}
            />
            <img
              src="/images/logo-dark.webp"
              alt="ICAST 2027 · IEEE Student Branch · IIMT University"
              className={`hidden dark:block w-auto object-contain shrink-0 mix-blend-lighten contrast-125 brightness-105 transition-all duration-300 ease-in-out ${effectiveScrolled ? 'h-8' : 'h-10'
                }`}
            />
          </a>
          <span
            aria-hidden="true"
            className={`hidden lg:block h-5 w-px ml-6 xl:ml-8 transition-colors duration-300 ${effectiveScrolled ? 'bg-[#DDE3DD] dark:bg-white/15' : 'bg-white/25'
              }`}
          />
        </div>

        {/* Center: Navigation Links */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden lg:flex relative flex-1 items-center justify-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium"
        >
          {/* Sliding Active Highlight + Crisp Bottom Underline */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
            }}
            className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-none transition-all duration-300 ease-out ${indicator.ready ? 'opacity-100' : 'opacity-0'
              } ${effectiveScrolled
                ? 'bg-[#1E3A2F]/[0.05] dark:bg-white/[0.08] border-b-2 border-[#1E3A2F] dark:border-white'
                : 'bg-white/[0.10] border-b-2 border-white'
              }`}
          />

          {NAV_LINKS.map((item) => {
            const isActive = effectiveActiveSection === item.href;

            if (item.children) {
              return (
                <div
                  key={item.href}
                  ref={(el) => {
                    dropdownRef.current = el;
                    navItemRefs.current[item.href] = el;
                  }}
                  className="relative group"
                  onMouseLeave={() => setDesktopDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={desktopDropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                    className={`relative z-10 inline-flex items-center gap-1 px-2 py-1.5 rounded-none transition-colors whitespace-nowrap cursor-pointer ${effectiveScrolled
                      ? isActive
                        ? 'text-[#111827] dark:text-white font-semibold'
                        : 'text-[#475569] hover:text-[#111827] dark:text-neutral-300 dark:hover:text-white'
                      : isActive
                        ? 'text-white font-semibold'
                        : 'text-white/85 hover:text-white'
                      }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopDropdownOpen
                        ? 'rotate-180'
                        : 'group-hover:rotate-180'
                        }`}
                    />
                  </button>

                  {/* Sharp-Cornered Hover + Click Dropdown Submenu */}
                  <div
                    role="menu"
                    className={`absolute left-0 top-full pt-2.5 w-48 transition-all duration-200 ${desktopDropdownOpen
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto'
                      }`}
                  >
                    <div className="bg-white dark:bg-[#0a0a0a] rounded-none border border-[#DDE3DD] dark:border-neutral-800 py-1">
                      {item.children.map((sub) => (
                        <a
                          key={sub.href}
                          href={`/${sub.href}`}
                          role="menuitem"
                          onClick={(e) => handleLinkClick(e, sub.href)}
                          className="block px-4 py-2 text-[13px] font-medium text-[#111827] hover:text-[#1E3A2F] dark:text-neutral-200 hover:bg-[#F6F8F6] dark:hover:bg-[#161616] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.href}
                ref={(el) => {
                  navItemRefs.current[item.href] = el;
                }}
                href={`/${item.href}`}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative z-10 px-2 py-1.5 rounded-none transition-colors whitespace-nowrap ${effectiveScrolled
                  ? isActive
                    ? 'text-[#111827] dark:text-white font-semibold'
                    : 'text-[#475569] hover:text-[#111827] dark:text-neutral-300 dark:hover:text-white'
                  : isActive
                    ? 'text-white font-semibold'
                    : 'text-white/85 hover:text-white'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Submit Paper CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex items-center justify-center h-9 w-9 rounded-none border transition-all duration-300 cursor-pointer shrink-0 ${effectiveScrolled
              ? 'border-[#DDE3DD] bg-white text-[#111827] hover:bg-[#F6F8F6] dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900'
              : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenSubmitModal}
            className={`hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-none text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${effectiveScrolled
              ? 'bg-[#1E3A2F] text-white hover:bg-[#162C23] dark:bg-white dark:text-black dark:hover:bg-neutral-200'
              : 'bg-[#1E3A2F] text-white hover:bg-[#162C23] border border-white/20 dark:bg-white dark:text-black dark:hover:bg-neutral-200'
              }`}
          >
            Submit Paper
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-none transition-colors cursor-pointer shrink-0 ${effectiveScrolled
              ? 'text-[#111827] hover:bg-[#F6F8F6] dark:text-white dark:hover:bg-neutral-900'
              : 'text-white hover:bg-white/15'
              }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full mt-1 bg-white/95 dark:bg-black/95 backdrop-blur-lg rounded-none border border-[#DDE3DD] dark:border-white/15">
            <nav
              aria-label="Mobile Navigation"
              className="px-4 py-3 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) =>
                item.children ? (
                  <div key={item.href} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileSubmenuOpen}
                      onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-none text-sm font-medium text-[#111827] dark:text-neutral-200 hover:bg-[#F6F8F6] dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#475569] transition-transform duration-200 ${mobileSubmenuOpen
                          ? 'rotate-180 text-[#111827] dark:text-white'
                          : ''
                          }`}
                      />
                    </button>
                    {mobileSubmenuOpen && (
                      <div className="ml-3 pl-3 border-l border-[#DDE3DD] dark:border-neutral-800 flex flex-col gap-0.5 mb-1">
                        {item.children.map((sub) => (
                          <a
                            key={sub.href}
                            href={`/${sub.href}`}
                            onClick={(e) => handleLinkClick(e, sub.href)}
                            className="px-3 py-2 rounded-none text-sm font-medium text-[#475569] dark:text-neutral-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F6F8F6] dark:hover:bg-neutral-900 transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`px-3 py-2.5 rounded-none text-sm font-medium transition-colors ${effectiveActiveSection === item.href
                      ? 'bg-[#F6F8F6] dark:bg-neutral-900 text-[#1E3A2F] dark:text-white font-semibold'
                      : 'text-[#475569] dark:text-neutral-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F6F8F6] dark:hover:bg-neutral-900'
                      }`}
                  >
                    {item.label}
                  </a>
                )
              )}
              <div className="pt-2.5 mt-1.5 border-t border-[#DDE3DD] dark:border-neutral-800 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSubmitModal();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Paper
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
