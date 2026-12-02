import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { techStack } from '../data/techStack';
import { socials } from '../data/socials';
import { TechBadge } from '../components/TechBadge';
import { SocialLinks } from '../components/SocialLinks';
import { RoleTypewriter } from '../components/RoleTypewriter';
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
      delayChildren: 0.42,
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
      delayChildren: 0.26,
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
  const roles = profile.roles?.length ? profile.roles : [profile.role];

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-4 sm:px-8 sm:py-6">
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
            className="font-serif text-[2.75rem] leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-7xl md:text-[4.75rem] md:leading-[1.02]"
          >
            {profile.name}
          </motion.h1>

          <RoleTypewriter
            roles={roles}
            prefersReduced={prefersReduced}
            variants={fadeUpVariants}
          />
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

        {/* Cluster 3: Links & Tech Stack */}
        <div className="mt-7">
          <SocialLinks
            items={socials}
            containerVariants={socialContainerVariants}
            itemVariants={socialItemVariants}
          />
        </div>

        <motion.ul
          variants={badgeContainerVariants}
          aria-label="Core technologies"
          className="mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-1.5 sm:gap-2.5"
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
