import { motion } from 'framer-motion';

export function TechBadge({ name, icon: Icon, variants }) {
  return (
    <motion.li
      variants={variants}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="theme-transition group inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] tracking-tight text-[var(--text-primary)] select-none hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:shadow-[0_0_18px_-4px_var(--accent-soft)] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
    >
      {Icon && (
        <Icon
          className="h-3 w-3 shrink-0 text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:h-3.5 sm:w-3.5"
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </motion.li>
  );
}

