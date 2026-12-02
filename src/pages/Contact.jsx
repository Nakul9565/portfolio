import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowLeft,
  LuCheck,
  LuCopy,
  LuExternalLink,
  LuMail,
  LuMapPin,
  LuSend,
} from 'react-icons/lu';
import { profile } from '../data/profile';
import { socials } from '../data/socials';
import { SocialLinks } from '../components/SocialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.03,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const socialContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.25,
    },
  },
};

const socialItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Contact() {
  const prefersReduced = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const copyTimeoutRef = useRef(null);
  const draftTimeoutRef = useRef(null);

  useEffect(() => {
    document.title = `Contact — ${profile.name}`;
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      if (draftTimeoutRef.current) clearTimeout(draftTimeoutRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: focus/navigate mailto if clipboard API is unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim();
  const trimmedMessage = formData.message.trim();

  const subjectText = trimmedName
    ? `Portfolio Inquiry from ${trimmedName}`
    : 'Portfolio Inquiry';
  const bodyText =
    trimmedName || trimmedEmail || trimmedMessage
      ? `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
      : '';

  const gmailDirectUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}`;
  const gmailDraftUrl = `${gmailDirectUrl}&su=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  const handleCopyDraft = async () => {
    const draft = `To: ${profile.email}\nSubject: ${subjectText}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(draft);
      setDraftCopied(true);
      if (draftTimeoutRef.current) clearTimeout(draftTimeoutRef.current);
      draftTimeoutRef.current = setTimeout(() => setDraftCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    setSubmitted(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const otherSocials = socials.filter((item) => item.name !== 'Email');

  return (
    <section
      aria-labelledby="contact-heading"
      className="flex flex-1 flex-col items-center justify-center px-4 py-5 sm:px-8 sm:py-8"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-xl"
      >
        {/* Editorial Heading */}
        <motion.div variants={fadeUpVariants} className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
            <motion.span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.12, 0.9] }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase sm:text-[11px]">
              {profile.availability}
            </span>
          </div>

          <h1
            id="contact-heading"
            className="mt-3.5 font-serif text-4xl tracking-tight text-[var(--text-primary)] sm:mt-4 sm:text-6xl"
          >
            Get in touch
          </h1>

          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed font-light text-[var(--text-secondary)] sm:mt-3 sm:text-base">
            Have a backend role, system architecture challenge, or collaboration
            in mind? Drop a note below or reach out directly.
          </p>
        </motion.div>

        {/* Direct Email & Contact Card */}
        <motion.div
          variants={fadeUpVariants}
          className="theme-transition mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-soft)] sm:mt-6 sm:p-6"
        >
          {/* Direct Email Strip */}
          <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)]/70 text-[var(--accent)]">
                <LuMail className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-left">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                  Direct Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="block truncate font-mono text-xs text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent)] sm:text-sm"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:shrink-0 sm:justify-end">
              {profile.location && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  <LuMapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                  {profile.location}
                </span>
              )}

              <div className="flex items-center gap-2">
                <a
                  href={gmailDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Compose email in Gmail"
                  className="theme-transition inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>Gmail</span>
                  <LuExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {copied ? (
                    <>
                      <LuCheck className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                      <span className="text-[var(--text-primary)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <LuCopy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="theme-transition w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/55 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="theme-transition w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/55 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                data-lenis-prevent
                placeholder="Tell me a bit about what you're building or looking for..."
                value={formData.message}
                onChange={handleChange}
                className="theme-transition w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/55 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
              />
            </div>

            <div className="flex flex-col-reverse items-center gap-3 pt-1 sm:flex-row sm:justify-between">
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                Usually responds within 24 hours.
              </p>

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="theme-transition inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] shadow-xs hover:bg-[var(--accent)] hover:text-[#FDF8F2] sm:w-auto sm:py-2 dark:hover:text-[#1C1814]"
              >
                <span>Send message</span>
                <LuSend className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  key="submitted-fallback"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  role="status"
                  aria-live="polite"
                  className="theme-transition flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5"
                >
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    No default mail app? Open directly in Gmail or copy the draft:
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={gmailDraftUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="theme-transition inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>Open in Gmail</span>
                      <LuExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="theme-transition inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {draftCopied ? (
                        <>
                          <LuCheck className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                          <span className="text-[var(--text-primary)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <LuCopy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy draft</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Profiles & Back Navigation */}
        <motion.div
          variants={fadeUpVariants}
          className="mt-6 flex flex-col items-center gap-5"
        >
          <SocialLinks
            items={otherSocials}
            containerVariants={socialContainerVariants}
            itemVariants={socialItemVariants}
          />

          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
          >
            <LuArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to home</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
