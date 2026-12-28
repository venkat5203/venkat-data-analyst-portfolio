import { Suspense, lazy, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { initSmoothScroll } from './lib/scroll';
import { syncTheme } from './lib/theme';
import Nav from './components/Nav';
import PullCord from './components/PullCord';
import Hero from './components/Hero';
import AirlineProjectPage from './components/AirlineProjectPage';

const Below = lazy(() => import('./components/Below'));

export default function App() {
  useEffect(() => {
    const refreshTheme = () => syncTheme();
    refreshTheme();
    const timer = window.setInterval(refreshTheme, 60_000);
    window.addEventListener('focus', refreshTheme);
    window.addEventListener('storage', refreshTheme);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refreshTheme);
      window.removeEventListener('storage', refreshTheme);
    };
  }, []);

  useEffect(() => initSmoothScroll(), []);

  const isAirlineProject = new URLSearchParams(window.location.search).get('view') === 'airline-project';
  if (isAirlineProject) {
    return <MotionConfig reducedMotion="user"><AirlineProjectPage /></MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <PullCord />
      <main id="main">
        <Hero />
        <Suspense fallback={<div className="min-h-[40vh]" />}>
          <Below />
        </Suspense>
      </main>
    </MotionConfig>
  );
}
