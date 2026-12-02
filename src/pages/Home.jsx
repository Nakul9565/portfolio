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
      staggerChildren: 0.11,
      delayChildren: 0.05,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const badgeContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.25,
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
      delayChildren: 0.45,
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

export default function Home() {
  const prefersReduced = useReducedMotion();
  const fullRole = profile.role;
  const [typedCount, setTypedCount] = useState(
    prefersReduced ? fullRole.length : 0
  );

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setTypedCount(fullRole.length);
      return undefined;
    }

    setTypedCount(0);
    let intervalId;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= fullRole.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 34);
    }, 240);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [fullRole, prefersReduced]);

  const isTypingDone = typedCount >= fullRole.length;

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
        <motion.h1
          id="hero-name"
          variants={fadeUpVariants}
          className="font-serif text-5xl tracking-tight text-[var(--text-primary)] sm:text-7xl md:text-[5rem] md:leading-[1.02]"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={fadeUpVariants}
          aria-label={fullRole}
          className="mt-3 min-h-[1.75rem] text-base font-light tracking-wide text-[var(--text-secondary)] sm:text-lg"
        >
          <span aria-hidden="true">
            {fullRole.slice(0, typedCount)}
            {!prefersReduced && (
              <motion.span
                animate={
                  isTypingDone
                    ? { opacity: [1, 0, 1, 0] }
                    : { opacity: [1, 0.25, 1] }
                }
                transition={
                  isTypingDone
                    ? { duration: 1.6, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }
                    : { duration: 0.75, repeat: Infinity }
                }
                className="ml-0.5 inline-block h-[1em] w-[1.5px] translate-y-[2px] bg-[var(--accent)] align-baseline"
              />
            )}
          </span>
        </motion.p>

        <motion.ul
          variants={badgeContainerVariants}
          aria-label="Core technologies"
          className="mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-2 sm:mt-9 sm:gap-2.5"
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

        <div className="mt-8 sm:mt-9">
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

