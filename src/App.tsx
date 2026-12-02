import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import type { MouseEvent } from 'react';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { NotFound } from './pages/NotFound';

export default function App() {
  const location = useLocation();

  // Return to the top on every route change — unless we were asked to land
  // on a section of the home page instead.
  useEffect(() => {
    if (location.search.includes('s=')) return;
    window.scrollTo(0, 0);
  }, [location]);

  const handleSkip = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('main')?.focus();
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main" onClick={handleSkip}>
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
