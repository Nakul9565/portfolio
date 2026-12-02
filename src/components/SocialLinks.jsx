import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function SocialLinks({ items, containerVariants, itemVariants }) {
  const [hoveredName, setHoveredName] = useState(null);

  return (
    <motion.ul
      variants={containerVariants}
      aria-label="Coding profiles and social links"
      className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isHovered = hoveredName === item.name;
        const tooltipId = `social-tooltip-${item.name.toLowerCase().replace(/\s+/g, '-')}`;
        const ariaLabel = item.external
          ? `${item.name} profile`
          : `Send email via ${item.name}`;

        return (
          <motion.li key={item.name} variants={itemVariants} className="relative">
            <motion.a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={ariaLabel}
              aria-describedby={isHovered ? tooltipId : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') {
                  setHoveredName(item.name);
                }
              }}
              onPointerLeave={() => setHoveredName(null)}
              onFocus={() => setHoveredName(item.name)}
              onBlur={() => setHoveredName(null)}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="theme-transition inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--accent)] hover:shadow-[0_6px_18px_-6px_var(--accent-soft)] sm:h-10 sm:w-10"
            >
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            </motion.a>

            <AnimatePresence>
              {isHovered && (
                <motion.span
                  id={tooltipId}
                  initial={{ opacity: 0, y: 4, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.94 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 z-30 hidden -translate-x-1/2 rounded-md bg-[var(--text-primary)] px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-[var(--bg)] shadow-md sm:block"
                >
                  {item.name}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[var(--text-primary)]"
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
