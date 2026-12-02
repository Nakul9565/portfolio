import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { techStack } from '../data/techStack';
import { socials } from '../data/socials';
import { TechBadge } from '../components/TechBadge';
import { SocialLinks } from '../components/SocialLinks';
import { useReducedMotion } from '../hooks/useReducedMotion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const badgeContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.28,
    },
  },
};

const badgeItemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const socialContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.48,
    },
  },
};

const socialItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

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

export default function Home() {
  const prefersReduced = useReducedMotion();
  const roles = profile.roles?.length ? profile.roles : [profile.role];
  const { text: typedRole, isPaused } = useCyclingTypewriter(roles, prefersReduced);

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center px-5 py-6 sm:px-8">
      <div className="flex-1" aria-hidden="true" />

      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        aria-labelledby="hero-name"
        className="mx-auto flex w-full max-w-2xl flex-col items-center text-center"
      >
        {/* Cluster 1: Identity */}
        <div className="flex flex-col items-center">
          <motion.h1
            id="hero-name"
            variants={fadeUpVariants}
            className="font-serif text-5xl tracking-tight text-[var(--text-primary)] sm:text-7xl md:text-[4.75rem] md:leading-[1.02]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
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
        </div>

        {/* Cluster 2: Bio */}
        {profile.intro?.length > 0 && (
          <motion.div
            variants={fadeUpVariants}
            className="mt-6 max-w-lg space-y-2 text-sm leading-relaxed font-light text-[var(--text-secondary)] sm:text-[15px]"
          >
            {profile.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>
        )}

        {/* Cluster 3: Tech Stack & Links */}
        <motion.ul
          variants={badgeContainerVariants}
          aria-label="Core technologies"
          className="mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {techStack.map((tech) => (
            <TechBadge
              key={tech.name}
              name={tech.name}
              icon={tech.icon}
              variants={badgeItemVariants}
            />
          ))}
        </motion.ul>

        <div className="mt-6">
          <SocialLinks
            items={socials}
            containerVariants={socialContainerVariants}
            itemVariants={socialItemVariants}
          />
        </div>
      </motion.section>

      <div className="flex flex-1 items-end justify-center pt-6">
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="text-center font-mono text-[11px] tracking-wider text-[var(--text-secondary)]/85"
        >
          © {profile.copyrightYear} {profile.name}
        </motion.footer>
      </div>
    </div>
  );
}
