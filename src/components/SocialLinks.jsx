import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function SocialLinks({ items, containerVariants, itemVariants }) {
  const [hoveredName, setHoveredName] = useState(null);

  return (
    <motion.ul
      variants={containerVariants}
      aria-label="Coding profiles and social links"
      className="flex flex-wrap items-center justify-center gap-3.5"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isHovered = hoveredName === item.name;

        return (
          <motion.li key={item.name} variants={itemVariants} className="relative">
            <motion.a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={item.name}
              onMouseEnter={() => setHoveredName(item.name)}
              onMouseLeave={() => setHoveredName(null)}
              onFocus={() => setHoveredName(item.name)}
              onBlur={() => setHoveredName(null)}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="theme-transition inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--accent)] hover:shadow-[0_6px_18px_-6px_var(--accent-soft)]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-[var(--text-primary)] shadow-sm"
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

