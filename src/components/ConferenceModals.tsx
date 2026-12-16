import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  FileText,
  Calendar,
  ShieldAlert,
  Users,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import {
  IMPORTANT_DATES,
  PROGRAM_COMMITTEES,
  TECHNICAL_TRACKS,
  type TechnicalTrack,
} from '../data/conferenceData';
import type { PolicyTopic } from './Footer';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  title,
  onClose,
  children,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3A2F]/60 dark:bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#0a0a0a] rounded-none border border-[#DDE3DD] dark:border-neutral-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur border-b border-[#DDE3DD] dark:border-neutral-800 px-6 py-5 flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-[#111827] dark:text-white">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-none text-[#475569] hover:text-[#111827] hover:bg-[#F6F8F6] dark:hover:text-white dark:hover:bg-[#161616] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export const TrackDetailModal: React.FC<{
  track: TechnicalTrack | null;
  onClose: () => void;
  onSubmitToTrack: (trackTitle: string) => void;
}> = ({ track, onClose, onSubmitToTrack }) => {
  if (!track) return null;

  return (
    <ModalShell
      title={track.title}
      subtitle={`Technical Track ${track.number} · ICAST 2027`}
      onClose={onClose}
    >
      <p className="text-sm sm:text-base text-[#475569] dark:text-neutral-300 leading-relaxed">
        {track.shortDescription}
      </p>

      <div className="mt-6">
        <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#111827] dark:text-white mb-3">
          <Layers className="w-4 h-4 text-[#1E3A2F] dark:text-white" />
          Topics of Interest
        </h4>
        <ul className="space-y-2.5">
          {track.topics.map((topic) => (
            <li
              key={topic}
              className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-neutral-300 bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 px-3.5 py-2.5 rounded-none"
            >
              <CheckCircle2 className="w-4 h-4 text-[#4D7C0F] dark:text-white shrink-0 mt-0.5" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 p-4 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-[#111827] dark:text-white">
        <div className="font-mono text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-300">
          Target Domains &amp; Impact
        </div>
        <p className="mt-1 text-sm text-[#475569] dark:text-neutral-300">{track.applications}</p>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 text-sm font-semibold text-[#475569] dark:text-neutral-300 hover:bg-[#F6F8F6] dark:hover:bg-[#161616] cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => onSubmitToTrack(track.title)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-white text-sm font-semibold cursor-pointer"
        >
          Submit Paper to Track {track.number}
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </ModalShell>
  );
};

export const CommitteeModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <ModalShell
      title="International Program Committee"
      subtitle="ICAST 2027 · Editorial & Technical Governance"
      onClose={onClose}
    >
      <div className="space-y-6">
        {PROGRAM_COMMITTEES.map((group) => (
          <div key={group.groupName}>
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#4D7C0F] dark:text-neutral-300 mb-3">
              <Users className="w-4 h-4 text-[#1E3A2F] dark:text-white" />
              {group.groupName}
            </h4>
            <div className="space-y-2.5">
              {group.members.map((member) => (
                <div
                  key={`${group.groupName}-${member.name}`}
                  className="p-3.5 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <div>
                    <div className="font-display font-bold text-sm text-[#111827] dark:text-white">
                      {member.name}
                    </div>
                    <div className="text-xs text-[#475569] dark:text-neutral-400">
                      {member.affiliation}
                    </div>
                  </div>
                  <span className="inline-block self-start sm:self-center px-2.5 py-1 rounded-none bg-white dark:bg-[#0a0a0a] border border-[#DDE3DD] dark:border-neutral-800 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#1E3A2F] dark:text-neutral-200">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

export const SubmitPaperModal: React.FC<{
  open: boolean;
  initialTrack?: string;
  onClose: () => void;
}> = ({ open, initialTrack, onClose }) => {
  const [selectedTrack, setSelectedTrack] = useState(
    initialTrack || TECHNICAL_TRACKS[0].title
  );
  const [portal] = useState<'CMT'>('CMT');
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [paperTitle, setPaperTitle] = useState('');
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialTrack) setSelectedTrack(initialTrack);
  }, [initialTrack]);

  if (!open) return null;

  const handleSubmissionIntent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: authorName.trim(),
          authorEmail: authorEmail.trim(),
          paperTitle: paperTitle.trim(),
          track: selectedTrack,
          portal,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        submissionId?: string;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.error || 'Could not register submission intent right now.'
        );
      }

      setSubmissionId(payload.submissionId || null);
      setAuthorName('');
      setAuthorEmail('');
      setPaperTitle('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while registering submission.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ModalShell
      title="Submit Manuscript — ICAST 2027"
      subtitle="Author Submission Portal & Checklist"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="p-4 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-sm text-[#475569] dark:text-neutral-300 space-y-2">
          <div className="font-display font-bold text-[#111827] dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#1E3A2F] dark:text-white" />
            Pre-Submission Requirements
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] dark:text-neutral-300 list-disc pl-5">
            <li>Standard 4-page conference format written in English.</li>
            <li>Original work screened via Turnitin prior to review.</li>
            <li>Evaluated by a minimum of 2 independent peer reviewers (~20% acceptance rate).</li>
          </ul>
        </div>

        {submissionId ? (
          <div className="p-5 rounded-none bg-[#F6F8F6] dark:bg-emerald-950/30 border border-[#4D7C0F]/30 text-sm text-[#111827] dark:text-emerald-200 space-y-2">
            <div className="font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#4D7C0F] dark:text-emerald-400" />
              Manuscript Intent Registered for {portal}
            </div>
            <div className="inline-block px-2.5 py-0.5 border border-[#DDE3DD] dark:border-emerald-800 bg-white dark:bg-black font-mono text-xs uppercase tracking-widest text-[#1E3A2F] dark:text-emerald-300">
              Tracking ID: {submissionId}
            </div>
            <p className="text-xs text-[#475569] dark:text-emerald-300 leading-relaxed">
              Selected track: <strong>{selectedTrack}</strong>. Your submission intent has been recorded cleanly. The official {portal} upload link is coordinated through the ICAST 2027 Program Chair.
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSubmissionId(null)}
                className="px-4 py-2 rounded-none border border-[#DDE3DD] dark:border-neutral-800 text-xs font-mono uppercase tracking-widest text-[#475569] dark:text-neutral-300 hover:bg-white dark:hover:bg-[#161616] cursor-pointer"
              >
                Register Another
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-white text-xs font-mono uppercase tracking-widest cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmissionIntent} className="space-y-4">
            {submitError && (
              <div
                role="alert"
                className="p-3 rounded-none border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-xs text-red-800 dark:text-red-300"
              >
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="submit-author-name"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-neutral-300 mb-1.5"
                >
                  Corresponding Author
                </label>
                <input
                  id="submit-author-name"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Dr. A. Sharma"
                  className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label
                  htmlFor="submit-author-email"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-neutral-300 mb-1.5"
                >
                  Author Email
                </label>
                <input
                  id="submit-author-email"
                  type="email"
                  required
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  placeholder="author@university.edu"
                  className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 focus:border-[#1E3A2F]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="submit-paper-title"
                className="block font-mono text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-neutral-300 mb-1.5"
              >
                Manuscript Title
              </label>
              <input
                id="submit-paper-title"
                type="text"
                required
                value={paperTitle}
                onChange={(e) => setPaperTitle(e.target.value)}
                placeholder="High-Sensitivity Optical Fiber Bragg Sensor..."
                className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 focus:border-[#1E3A2F]"
              />
            </div>

            <div>
              <label
                htmlFor="submit-track-select"
                className="block font-mono text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-neutral-300 mb-1.5"
              >
                Select Technical Track
              </label>
              <select
                id="submit-track-select"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm font-medium text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 focus:border-[#1E3A2F]"
              >
                {TECHNICAL_TRACKS.map((t) => (
                  <option key={t.id} value={t.title}>
                    Track {t.number}: {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-neutral-300 mb-2">
                Submission Management System
              </span>
              <div className="px-4 py-3 rounded-none border text-sm font-semibold bg-[#1E3A2F] text-white border-[#1E3A2F] dark:bg-white dark:text-black dark:border-white text-center">
                CMT
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 text-sm font-semibold text-[#475569] dark:text-neutral-300 hover:bg-[#F6F8F6] dark:hover:bg-[#161616] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] disabled:opacity-60 disabled:cursor-not-allowed dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-white text-sm font-semibold cursor-pointer"
              >
                {isSubmitting ? 'Registering...' : `Proceed via ${portal}`}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
};

export const DatesModal: React.FC<{
  open: boolean;
  highlightedMilestone?: string;
  onClose: () => void;
  onSubmitManuscript?: () => void;
}> = ({ open, highlightedMilestone, onClose, onSubmitManuscript }) => {
  if (!open) return null;

  return (
    <ModalShell
      title="Important Dates & Submission Milestones"
      subtitle="ICAST 2027 Schedule & Deadlines"
      onClose={onClose}
    >
      <div className="space-y-3">
        {IMPORTANT_DATES.map((item) => {
          const isFocused = highlightedMilestone === item.milestone;
          return (
            <div
              key={item.milestone}
              className={`p-4 rounded-none border transition-colors ${isFocused
                  ? 'bg-[#F6F8F6] dark:bg-[#141414] border-[#1E3A2F] dark:border-white'
                  : 'bg-[#F6F8F6] dark:bg-[#111111] border-[#DDE3DD] dark:border-neutral-800'
                }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#111827] dark:text-white">
                    {item.milestone}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#4D7C0F] dark:text-neutral-400 tabular-nums">
                    Cutoff: {item.timeIST}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 px-3 py-1.5 rounded-none bg-white border border-[#DDE3DD] text-[#1E3A2F] dark:bg-black dark:border-neutral-700 dark:text-white font-mono text-xs tracking-wider uppercase font-bold tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-white" />
                  {item.date}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-neutral-300 mt-2.5 leading-relaxed">
                {item.details}
              </p>
            </div>
          );
        })}
      </div>

      {/* Submission Portal & Formatting Summary */}
      <div className="mt-5 p-4 rounded-none bg-white dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800 text-xs text-[#475569] dark:text-neutral-300 space-y-1.5">
        <div className="font-mono font-bold text-xs uppercase tracking-wider text-[#111827] dark:text-white">
          Submission Portal &amp; Formatting Guidelines
        </div>
        <p>
          • <strong>Format &amp; Language:</strong> Standard 4-page conference manuscript in English (~400 total volume pages).
        </p>
        <p>
          • <strong>Portal &amp; Screening:</strong> Submit via CMT; all papers undergo Turnitin screening and evaluation by at least 2 independent reviewers.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 text-sm font-semibold text-[#475569] dark:text-neutral-300 hover:bg-[#F6F8F6] dark:hover:bg-[#161616] cursor-pointer"
        >
          Close
        </button>
        {onSubmitManuscript && (
          <button
            type="button"
            onClick={onSubmitManuscript}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-white text-sm font-semibold cursor-pointer"
          >
            Submit Manuscript
            <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </ModalShell>
  );
};

export const PolicyModal: React.FC<{
  topic: PolicyTopic | null;
  onClose: () => void;
}> = ({ topic, onClose }) => {
  if (!topic) return null;

  const content: Record<
    PolicyTopic,
    { title: string; subtitle: string; body: string[] }
  > = {
    review: {
      title: 'Peer Review Policy',
      subtitle: 'Editorial Quality Assurance',
      body: [
        'All submitted 4-page manuscripts undergo rigorous peer review (Single-Blind / Single-Blind as configured by the Technical Program Committee).',
        'Each manuscript is evaluated by a minimum of 2 independent domain reviewers on originality, technical soundness, clarity, and relevance to ICAST 2027 tracks.',
        'Target selectivity is approximately 20% (100 accepted papers out of ~500 expected submissions).',
      ],
    },
    ethics: {
      title: 'Publication Ethics',
      subtitle: 'IEEE & Academic Integrity Standards',
      body: [
        'Submissions must represent original, previously unpublished work not concurrently under review at any other conference or journal.',
        'All listed authors must have made substantive scientific contributions and approved the final manuscript.',
        'At least one author of an accepted paper must register and present the work at ICAST 2027 for inclusion in the electronic proceedings volume.',
      ],
    },
    plagiarism: {
      title: 'Plagiarism Screening Policy',
      subtitle: 'Turnitin Verification',
      body: [
        'Every manuscript submitted to ICAST 2027 is screened using Turnitin prior to reviewer assignment.',
        'Manuscripts exhibiting unattributed overlap, duplicate publication, or fabricated data are subject to immediate desk rejection.',
      ],
    },
  };

  const active = content[topic];

  return (
    <ModalShell
      title={active.title}
      subtitle={active.subtitle}
      onClose={onClose}
    >
      <div className="space-y-3">
        {active.body.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-[#475569] dark:text-neutral-300 leading-relaxed flex items-start gap-2.5"
          >
            <ShieldAlert className="w-4 h-4 text-[#4D7C0F] dark:text-white shrink-0 mt-1" />
            <span>{paragraph}</span>
          </p>
        ))}
      </div>
    </ModalShell>
  );
};
