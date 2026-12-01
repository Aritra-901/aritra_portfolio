import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const submittedFields = {
      firstName: String(formData.get('firstName') ?? '').trim(),
      lastName: String(formData.get('lastName') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      subject: String(formData.get('subject') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    };

    setFirstName(submittedFields.firstName);
    setLastName(submittedFields.lastName);
    setSenderEmail(submittedFields.email);
    setSubject(submittedFields.subject);
    setMessage(submittedFields.message);

    const missingFields = [
      ['First Name', submittedFields.firstName],
      ['Last Name', submittedFields.lastName],
      ['Email Address', submittedFields.email],
      ['Subject', submittedFields.subject],
      ['Message', submittedFields.message],
    ]
      .filter(([, value]) => !value)
      .map(([label]) => label);

    if (missingFields.length > 0) {
      setError(`Please complete: ${missingFields.join(', ')}.`);
      return;
    }

    setError('');
    setIsSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: submittedFields.firstName,
          lastName: submittedFields.lastName,
          email: submittedFields.email,
          subject: submittedFields.subject,
          message: submittedFields.message,
        }),
      });
      const responseText = await response.text();
      let result: unknown = null;
      if (responseText.trim()) {
        try {
          result = JSON.parse(responseText);
        } catch {
          result = null;
        }
      }

      const apiError =
        typeof result === 'object' &&
        result !== null &&
        'error' in result &&
        typeof result.error === 'string'
          ? result.error
          : null;

      if (!response.ok) {
        throw new Error(
          apiError ??
            `The server returned an unexpected response (HTTP ${response.status}). Please try again.`
        );
      }

      if (
        typeof result !== 'object' ||
        result === null ||
        !('ok' in result) ||
        result.ok !== true
      ) {
        throw new Error(
          apiError ??
            'The server response was incomplete, so delivery could not be confirmed. Please try again.'
        );
      }

      setFirstName('');
      setLastName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
      setSubmissionStatus('Message sent.');
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Your message could not be sent. Please try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-12 xl:gap-12">
          {/* Left Column: Direct Details & Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-5"
          >
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              04. Get in Touch
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Let&apos;s build something dependable together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Available for full-stack development, enterprise backend systems, Next.js and
              TypeScript applications, and AI/LLM integrations.
            </p>

            <div className="mt-8 space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Phone</div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
                  className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex flex-wrap items-center gap-6 text-sm font-medium">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-7"
          >
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/75 p-6 sm:p-8">
              {submissionStatus && (
                <p role="status" className="mb-4 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  {submissionStatus}
                </p>
              )}
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        First Name
                      </label>
                      <input
                        id="contact-first-name"
                        name="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Jane"
                        className="w-full min-h-[44px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="contact-last-name"
                        name="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="w-full min-h-[44px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="What would you like to discuss?"
                      className="w-full min-h-[44px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Project or Opportunity Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a quick overview of your engineering role, product idea, or timeline..."
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-zinc-950 text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-wait disabled:opacity-60"
                    >
                      {!isSending && <Send className="w-4 h-4" aria-hidden="true" />}
                      <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
