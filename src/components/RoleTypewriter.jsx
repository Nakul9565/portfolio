import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function useCyclingTypewriter(phrases, prefersReduced) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? '';

  useEffect(() => {
    if (prefersReduced || phrases.length === 0) {
      return undefined;
    }

    let timeoutId;

    if (!isDeleting && charCount < currentPhrase.length) {
      timeoutId = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 52);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1850);
    } else if (isDeleting && charCount > 0) {
      timeoutId = setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, 30);
    } else if (isDeleting && charCount === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 280);
    }

    return () => clearTimeout(timeoutId);
  }, [charCount, currentPhrase.length, isDeleting, phrases.length, prefersReduced]);

  if (prefersReduced) {
    return { text: phrases[0] ?? '', isPaused: false };
  }

  return {
    text: currentPhrase.slice(0, charCount),
    isPaused: !isDeleting && charCount === currentPhrase.length,
  };
}

export function RoleTypewriter({ roles, prefersReduced, variants }) {
  const { text: typedRole, isPaused } = useCyclingTypewriter(roles, prefersReduced);

  return (
    <motion.p
      variants={variants}
      aria-label={roles[0]}
      className="mt-2 font-mono text-xs leading-5 tracking-wider text-[var(--accent)] sm:text-sm sm:leading-5"
    >
      <span aria-hidden="true">
        {'\u200B'}
        {typedRole}
        {!prefersReduced && (
          <motion.span
            animate={{ opacity: isPaused ? [1, 0, 1] : 1 }}
            transition={
              isPaused
                ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.1 }
            }
            className="ml-0.5 inline-block h-[1.05em] w-[1.5px] translate-y-[2px] bg-[var(--accent)] align-baseline"
          />
        )}
      </span>
    </motion.p>
  );
}

