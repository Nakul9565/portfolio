import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuArrowLeft } from 'react-icons/lu';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ComingSoon({
  title,
  message = "I'm still cooking something good here.",
  statusLabel = 'In Progress',
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="coming-soon-heading"
      className="flex flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:px-8"
    >
      <div className="mx-auto flex max-w-md flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
          <motion.span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent)]"
            animate={
              prefersReduced
                ? undefined
                : {
                    opacity: [0.45, 1, 0.45],
                    scale: [0.9, 1.12, 0.9],
                  }
            }
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
            {statusLabel}
          </span>
        </div>

        <h1
          id="coming-soon-heading"
          className="mt-5 font-serif text-5xl tracking-tight text-[var(--text-primary)] sm:text-6xl"
        >
          {title}
        </h1>

        <p className="mt-3 text-base font-light text-[var(--text-secondary)] sm:text-lg">
          {message}
        </p>

        <div
          aria-hidden="true"
          className="relative mt-7 h-[1.5px] w-36 overflow-hidden rounded-full bg-[var(--border)]"
        >
          <motion.div
            className="h-full w-14 rounded-full bg-[var(--accent)]"
            animate={
              prefersReduced
                ? { x: 44 }
                : {
                    x: ['-100%', '260%'],
                  }
            }
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <Link
          to="/"
          className="group mt-9 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
        >
          <LuArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>Back to home</span>
        </Link>
      </div>
    </section>
  );
}

