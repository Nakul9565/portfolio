import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMenu, LuX } from 'react-icons/lu';
import { navLinks, profile } from '../data/profile';
import { routeLoaders } from '../pages/routeLoaders';
import { ThemeToggle } from './ThemeToggle';

export function Header({ theme, onToggleTheme }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Close mobile drawer on Escape and prevent background scroll while open
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="theme-transition sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-8">
        <Link
          to="/"
          aria-label={`${profile.name} — Home`}
          className="group inline-flex items-baseline gap-0.5 font-serif text-2xl tracking-tight text-[var(--text-primary)] transition-opacity duration-200 hover:opacity-80"
        >
          <span>{profile.initials.replace(/\.$/, '')}</span>
          {profile.initials.endsWith('.') && (
            <span className="text-[var(--accent)] transition-transform duration-200 group-hover:scale-125">
              .
            </span>
          )}
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => routeLoaders[link.path]?.()}
                  onFocus={() => routeLoaders[link.path]?.()}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="theme-transition inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? (
                <LuX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <LuMenu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              data-lenis-prevent
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-14 z-40 bg-black/25 backdrop-blur-[2px] sm:top-16 md:hidden"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              key="drawer-panel"
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              aria-label="Mobile navigation"
              className="theme-transition fixed top-14 right-0 z-50 flex h-[calc(100dvh-3.5rem)] w-72 max-w-[82vw] flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--border)] bg-[var(--surface)] px-6 py-6 shadow-xl sm:top-16 sm:h-[calc(100dvh-4rem)] sm:px-7 sm:py-8 md:hidden"
            >
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors duration-200 ${
                        isActive
                          ? 'bg-[var(--accent-soft)] font-medium text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg)]/60 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <p className="font-mono text-xs text-[var(--text-secondary)]">
                {profile.name} · {profile.copyrightYear}
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

