import React, { useState } from 'react';
import {
  ChevronDown,
  Linkedin,
  ArrowUpRight,
  Mail,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { VOLUME_EDITORS, type VolumeEditor } from '../data/conferenceData';

interface EditorAvatarProps {
  editor: VolumeEditor;
  sizeClass?: string;
}

/**
 * Reusable square profile photo container with automatic initials fallback.
 * Swap `editor.avatarUrl` in conferenceData.ts when real portraits are available.
 */
const EditorAvatar: React.FC<EditorAvatarProps> = ({
  editor,
  sizeClass = 'w-24 h-24',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`${sizeClass} rounded-none overflow-hidden shrink-0 border border-[#DDE3DD] dark:border-neutral-800 bg-[#F6F8F6] dark:bg-[#111111] flex items-center justify-center`}
    >
      {!imgFailed && editor.avatarUrl ? (
        <img
          src={editor.avatarUrl}
          alt={editor.name}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="font-mono text-xl font-bold tracking-tight text-[#1E3A2F] dark:text-white">
          {editor.initials}
        </span>
      )}
    </div>
  );
};

export const CommitteesSection: React.FC = () => {
  const [selectedEditorId, setSelectedEditorId] = useState<string>(
    VOLUME_EDITORS[0].id
  );
  const [isCommitteeOpen, setIsCommitteeOpen] = useState(false);

  const handleCardSelect = (editorId: string) => {
    setSelectedEditorId(editorId);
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

        {/* Centered Interactive 2-Column Profile Cards / Tabs */}
        <div
          role="tablist"
          aria-label="Volume Editors"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {VOLUME_EDITORS.map((editor) => {
            const isSelected = isCommitteeOpen && selectedEditorId === editor.id;
            return (
              <button
                key={editor.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCardSelect(editor.id)}
                className={`group relative overflow-hidden bg-white dark:bg-[#0a0a0a] dark:hover:bg-[#111111] rounded-none p-8 border transition-colors duration-200 flex flex-col items-center text-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F] dark:focus-visible:ring-white/40 ${isSelected
                    ? 'border-[#1E3A2F] dark:border-white/50'
                    : 'border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40'
                  }`}
              >
                {/* Crisp 2px top active/hover bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#1E3A2F] dark:bg-white origin-center transition-transform duration-300 ease-out ${isSelected
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                />

                <div className="mb-5">
                  <EditorAvatar editor={editor} sizeClass="w-24 h-24" />
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-[#111827] dark:text-white">
                  {editor.name}
                </h3>

                <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300">
                  {editor.role}
                </p>

                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:text-neutral-400 leading-relaxed max-w-xs">
                  {editor.affiliation}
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
                ? 'Collapse extended editor profiles'
                : 'Expand extended editor profiles'
            }
            onClick={() => setIsCommitteeOpen((prev) => !prev)}
            className="inline-flex items-center justify-center p-2 bg-transparent border-0 rounded-none text-[#1E3A2F] hover:text-[#4D7C0F] dark:text-neutral-300 dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A2F]/40 dark:focus-visible:ring-white/40"
          >
            <ChevronDown
              className={`w-6 h-6 transition-transform duration-300 ease-out ${isCommitteeOpen ? 'rotate-180' : 'rotate-0'
                }`}
              strokeWidth={1.75}
            />
          </button>
        </div>

        {/* Smooth Downward Fade-In ("Defade") Detail Panel — Exclusively the 2 Listed Editors */}
        <div
          id="editors-extended-panel"
          aria-hidden={!isCommitteeOpen}
          className={`max-w-3xl mx-auto grid transition-all duration-300 ease-out ${isCommitteeOpen
              ? 'grid-rows-[1fr] opacity-100 mt-6'
              : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
            }`}
        >
          <div className="overflow-hidden">
            <div
              className={`bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] dark:border-neutral-800 rounded-none divide-y divide-[#DDE3DD] dark:divide-neutral-800 transition-all duration-500 ease-out ${isCommitteeOpen
                  ? 'opacity-100 translate-y-0 blur-0'
                  : 'opacity-0 -translate-y-4 blur-[3px]'
                }`}
            >
              {VOLUME_EDITORS.map((editor, idx) => {
                const isHighlighted = selectedEditorId === editor.id;
                return (
                  <div
                    key={`${editor.id}-extended`}
                    style={{
                      transitionDelay: isCommitteeOpen ? `${idx * 90}ms` : '0ms',
                    }}
                    className={`p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-5 transition-all duration-500 ease-out ${isCommitteeOpen
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 -translate-y-3'
                      } ${isHighlighted
                        ? 'border-l-2 border-l-[#1E3A2F] dark:border-l-white bg-[#F6F8F6]/60 dark:bg-[#111111]/70'
                        : ''
                      }`}
                  >
                    <EditorAvatar editor={editor} sizeClass="w-14 h-14" />

                    {/* Extended Profile & Editorial Details */}
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#111827] dark:text-white">
                          {editor.name}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 bg-white dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#4D7C0F] dark:text-neutral-300">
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
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
