import React, { useState } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  Globe,
} from 'lucide-react';

export const VenueContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Paper Submission & CFP');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.error || 'Unable to submit inquiry right now. Please try again.'
        );
      }

      setReferenceId(payload.referenceId || null);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while sending inquiry.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="venue"
      className="bg-[#F6F8F6] dark:bg-black py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Conference Venue & Travel */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0a0a0a] rounded-none border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 transition-colors duration-200 overflow-hidden flex flex-col">
            <div className="relative h-56 sm:h-72 lg:flex-1 lg:min-h-[250px] overflow-hidden">
              <img
                src="/images/campus-hero.jpg"
                alt="IIMT University Greater Noida Campus"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <div>
                <div className="font-mono text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-400 mb-1.5">
                  Host Venue
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827] dark:text-white">
                  IIMT University, Greater Noida Campus
                </h2>
                <p className="mt-1.5 font-mono text-xs tracking-widest uppercase text-[#475569] dark:text-neutral-400">
                  Knowledge Park III, Greater Noida, Uttar Pradesh, India
                </p>
              </div>

              <div className="pt-5 border-t border-[#DDE3DD] dark:border-neutral-800 flex items-center text-xs text-[#475569] dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#111827] dark:text-neutral-200">
                  <Globe className="w-4 h-4 text-[#1E3A2F] dark:text-white" />
                  In-person &amp; Hybrid Technical Presentation.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Organizers */}
          <div
            id="contact"
            className="lg:col-span-5 bg-white dark:bg-[#0a0a0a] rounded-none p-6 sm:p-8 border border-[#DDE3DD] hover:border-[#1E3A2F] dark:border-neutral-800 dark:hover:border-white/40 transition-colors duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-xs tracking-widest uppercase text-[#4D7C0F] dark:text-neutral-400 mb-1.5">
                Secretariat
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#111827] dark:text-white">
                Contact Us
              </h2>

              <div className="mt-5 flex items-center gap-3 p-3.5 rounded-none bg-[#F6F8F6] dark:bg-[#111111] border border-[#DDE3DD] dark:border-neutral-800">
                <div className="w-9 h-9 rounded-none bg-[#1E3A2F] dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#111827] dark:text-white">
                    ICAST 2027 Organizing Desk
                  </div>
                  <div className="text-[#475569] dark:text-neutral-400">
                    ieee.iimtugncsb@gmail.com
                  </div>
                </div>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-none bg-[#F6F8F6] dark:bg-emerald-950/40 border border-[#4D7C0F]/30 dark:border-emerald-800/50 p-5 text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#4D7C0F] dark:text-emerald-400 mx-auto mb-2" />
                  <h3 className="font-display font-bold text-[#111827] dark:text-emerald-200 text-base">
                    Inquiry Recorded
                  </h3>
                  {referenceId && (
                    <div className="mt-1.5 inline-block px-2.5 py-0.5 border border-[#DDE3DD] dark:border-emerald-800 bg-white dark:bg-black font-mono text-[11px] uppercase tracking-widest text-[#1E3A2F] dark:text-emerald-300">
                      Ref: {referenceId}
                    </div>
                  )}
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-emerald-300">
                    Thank you for contacting the ICAST 2027 Secretariat. Our organizing committee will respond to your email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setReferenceId(null);
                      setSubmitError(null);
                    }}
                    className="mt-4 font-mono text-xs uppercase tracking-widest font-semibold text-[#1E3A2F] dark:text-white hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 rounded-none border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-xs text-red-800 dark:text-red-300"
                    >
                      {submitError}
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#111827] dark:text-neutral-200 mb-1"
                    >
                      Full Name &amp; Affiliation
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. A. Sharma, IIT Delhi"
                      className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:bg-white dark:focus:bg-[#161616] focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 dark:focus:ring-white/25 focus:border-[#1E3A2F] dark:focus:border-neutral-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#111827] dark:text-neutral-200 mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="author@university.edu"
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:bg-white dark:focus:bg-[#161616] focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 dark:focus:ring-white/25 focus:border-[#1E3A2F] dark:focus:border-neutral-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#111827] dark:text-neutral-200 mb-1"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:bg-white dark:focus:bg-[#161616] focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 dark:focus:ring-white/25 focus:border-[#1E3A2F] dark:focus:border-neutral-600"
                      >
                        <option>Paper Submission &amp; CFP</option>
                        <option>Technical Tracks &amp; Review</option>
                        <option>Registration &amp; Travel</option>
                        <option>IEEE Sponsorship</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#111827] dark:text-neutral-200 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can the organizing committee assist you?"
                      className="w-full px-3.5 py-2.5 rounded-none border border-[#DDE3DD] dark:border-neutral-800 bg-white dark:bg-[#111111] text-sm text-[#111827] dark:text-white focus:bg-white dark:focus:bg-[#161616] focus:outline-none focus:ring-1 focus:ring-[#1E3A2F]/30 dark:focus:ring-white/25 focus:border-[#1E3A2F] dark:focus:border-neutral-600 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none bg-[#1E3A2F] hover:bg-[#162C23] disabled:opacity-60 disabled:cursor-not-allowed dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry to Organizers'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
