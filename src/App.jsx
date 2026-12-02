import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { CursorGlow } from './components/CursorGlow';
import { PageTransition } from './components/PageTransition';
import { useTheme } from './hooks/useTheme';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Home from './pages/Home';
import { routeLoaders } from './pages/routeLoaders';

const Projects = lazy(routeLoaders['/projects']);
const Experience = lazy(routeLoaders['/experience']);
const Contact = lazy(routeLoaders['/contact']);
const Blog = lazy(routeLoaders['/blog']);

function RouteFallback() {
  return (
    <div
      aria-label="Loading page"
      className="flex flex-1 items-center justify-center"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  useSmoothScroll(location.pathname);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname}>
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </AnimatePresence>
      <SpeedInsights route={location.pathname} />
    </>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--text-primary)]">
          <CursorGlow />
          <div className="paper-grain" aria-hidden="true" />

          <Header theme={theme} onToggleTheme={toggleTheme} />

          <main className="relative z-10 flex flex-1 flex-col overflow-x-clip">
            <AnimatedRoutes />
          </main>
        </div>
        <Analytics />
      </BrowserRouter>
    </MotionConfig>
  );
}
