import React, { useState } from 'react';
import {
  ChevronDown,
  Linkedin,
  ArrowUpRight,
  Mail,
  Phone,
  ExternalLink,
} from 'lucide-react';
import {
  FEATURED_PATRONS,
  PROGRAM_COMMITTEES,
  VOLUME_EDITORS,
} from '../data/conferenceData';

interface ProfileAvatarProps {
  avatarUrl: string;
  name: string;
  initials: string;
  sizeClass?: string;
}

/**
 * Reusable square profile photo container with automatic initials fallback.
 */
const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  avatarUrl,
  name,
  initials,
  sizeClass = 'w-24 h-24',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`${sizeClass} rounded-none overflow-hidden shrink-0 border border-[#DDE3DD] dark:border-neutral-800 bg-[#F6F8F6] dark:bg-[#111111] flex items-center justify-center`}
    >
      {!imgFailed && avatarUrl ? (
        <img
          src={avatarUrl}
          alt={name}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="font-mono text-xl font-bold tracking-tight text-[#1E3A2F] dark:text-white">
          {initials}
        </span>
      )}
    </div>
  );
};

export const CommitteesSection: React.FC = () => {
  const [selectedPatronId, setSelectedPatronId] = useState<string | null>(null);
  const [isCommitteeOpen, setIsCommitteeOpen] = useState(false);

  const handleCardSelect = (patronId: string) => {
    setSelectedPatronId(patronId);
    if (!isCommitteeOpen) {
      setIsCommitteeOpen(true);
    }
  };

  return (
    <section
      id="committees"
      className="bg-[#F6F8F6] dark:bg-black border-t border-[#DDE3DD] dark:border-neutral-900 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white tracking-tight">
            Volume Editors &amp; Organizers
          </h2>
        </div>

        {/* Main Visible Cards: Chief Patron & Patron */}
        <div
          role="tablist"
          aria-label="Conference Patrons"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {FEATURED_PATRONS.map((patron) => {
            const isSelected = isCommitteeOpen && selectedPatronId === patron.id;
            return (
              <button
                key={patron.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCardSelect(patron.id)}
                className={`group relative overflow-hidden bg-white dark:bg-[#0a0a0a] dark:hover:bg-[#111111] rounded-none p-8 border transition-colors duration-200 flex flex-col items-center text-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F] dark:focus-visible:ring-white/40 ${
                  isSelected
                    ? 'border-[#1E3A2F] dark:border-white/50'
                    : 'border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40'
                }`}
              >
                {/* Crisp 2px top active/hover bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#1E3A2F] dark:bg-white origin-center transition-transform duration-300 ease-out ${
                    isSelected
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <div className="mb-5">
                  <ProfileAvatar
                    avatarUrl={patron.avatarUrl}
                    name={patron.name}
                    initials={patron.initials}
                    sizeClass="w-24 h-24"
                  />
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-[#111827] dark:text-white">
                  {patron.name}
                </h3>

                <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300">
                  {patron.role}
                </p>

                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:text-neutral-400 leading-relaxed max-w-xs">
                  {patron.affiliation}
                </p>
              </button>
            );
          })}
        </div>

        {/* Minimal Bare Chevron Accordion Trigger */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={isCommitteeOpen}
            aria-controls="editors-extended-panel"
            aria-label={
              isCommitteeOpen
                ? 'Collapse volume editors and organizing committee'
                : 'Expand volume editors and organizing committee'
            }
            onClick={() => setIsCommitteeOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 bg-transparent border-0 rounded-none text-[#1E3A2F] hover:text-[#4D7C0F] dark:text-neutral-300 dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F]/40 dark:focus-visible:ring-white/40"
          >
            <ChevronDown
              className={`w-6 h-6 transition-transform duration-300 ease-out ${
                isCommitteeOpen ? 'rotate-180' : 'rotate-0'
              }`}
              strokeWidth={1.75}
            />
          </button>
        </div>

        {/* Collapsible Detailed View Dropdown (Collapsed by Default) */}
        <div
          id="editors-extended-panel"
          aria-hidden={!isCommitteeOpen}
          className={`max-w-5xl mx-auto grid transition-all duration-300 ease-out ${
            isCommitteeOpen
              ? 'grid-rows-[1fr] opacity-100 mt-6'
              : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`space-y-8 transition-all duration-500 ease-out ${
                isCommitteeOpen
                  ? 'opacity-100 translate-y-0 blur-0'
                  : 'opacity-0 -translate-y-4 blur-[3px]'
              }`}
            >
              {/* Volume Editors Block (Moved inside dropdown with full contact links) */}
              <div className="bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] dark:border-neutral-800 rounded-none">
                <div className="px-6 py-4 border-b border-[#DDE3DD] dark:border-neutral-800 bg-[#F6F8F6]/70 dark:bg-[#111111]">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300">
                    Volume Editors
                  </h3>
                </div>

                <div className="divide-y divide-[#DDE3DD] dark:divide-neutral-800">
                  {VOLUME_EDITORS.map((editor, idx) => (
                    <div
                      key={`${editor.id}-extended`}
                      style={{
                        transitionDelay: isCommitteeOpen ? `${idx * 75}ms` : '0ms',
                      }}
                      className={`p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5 transition-all duration-500 ease-out ${
                        isCommitteeOpen
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-3'
                      }`}
                    >
                      <ProfileAvatar
                        avatarUrl={editor.avatarUrl}
                        name={editor.name}
                        initials={editor.initials}
                        sizeClass="w-16 h-16"
                      />

                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-lg font-bold tracking-tight text-[#111827] dark:text-white">
                            {editor.name}
                          </h4>
                          <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#4D7C0F] dark:text-neutral-300">
                            {editor.role}
                          </span>
                        </div>

                        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#475569] dark:text-neutral-400">
                          {editor.affiliation}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569] dark:text-neutral-300">
                          <a
                            href={`mailto:${editor.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#1E3A2F] dark:hover:text-white transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-neutral-400 shrink-0" />
                            <span>{editor.email}</span>
                          </a>
                          {editor.phone && (
                            <a
                              href={`tel:${editor.phone.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#1E3A2F] dark:hover:text-white transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-neutral-400 shrink-0" />
                              <span>{editor.phone}</span>
                            </a>
                          )}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <a
                            href={editor.academicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none border border-[#DDE3DD] hover:border-[#1E3A2F] bg-[#F6F8F6] hover:bg-[#1E3A2F] text-[#1E3A2F] hover:text-white dark:border-neutral-800 dark:bg-[#111111] dark:hover:bg-white dark:hover:border-white dark:text-neutral-200 dark:hover:text-black font-mono text-xs uppercase tracking-widest transition-colors duration-200"
                          >
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            <span>{editor.academicLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                          </a>

                          <a
                            href={editor.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none border border-[#DDE3DD] hover:border-[#1E3A2F] bg-[#F6F8F6] hover:bg-[#1E3A2F] text-[#1E3A2F] hover:text-white dark:border-neutral-800 dark:bg-[#111111] dark:hover:bg-white dark:hover:border-white dark:text-neutral-200 dark:hover:text-black font-mono text-xs uppercase tracking-widest transition-colors duration-200"
                          >
                            <Linkedin className="w-3.5 h-3.5 shrink-0" />
                            <span>LinkedIn Profile</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organizing Committee Grouped by Role */}
              <div className="bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] dark:border-neutral-800 rounded-none">
                <div className="px-6 py-4 border-b border-[#DDE3DD] dark:border-neutral-800 bg-[#F6F8F6]/70 dark:bg-[#111111]">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300">
                    Organizing Committee
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#DDE3DD] dark:bg-neutral-800">
                  {PROGRAM_COMMITTEES.map((group) => (
                    <div
                      key={group.groupName}
                      className="bg-white dark:bg-[#0a0a0a] p-6"
                    >
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300 pb-3 mb-3 border-b border-[#DDE3DD] dark:border-neutral-800">
                        {group.groupName}
                      </h4>

                      <ul className="space-y-3">
                        {group.members.map((member) => (
                          <li
                            key={`${group.groupName}-${member.name}`}
                            className="text-left"
                          >
                            <div className="font-display text-sm sm:text-base font-bold tracking-tight text-[#111827] dark:text-white">
                              {member.name}
                            </div>
                            <div className="mt-0.5 text-xs sm:text-[13px] text-[#475569] dark:text-neutral-400 leading-relaxed">
                              {member.affiliation}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
