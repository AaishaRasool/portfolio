import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, site } from '../data/site';
import { ScrollLink } from './ScrollLink';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const MENU_BREAKPOINT = '(min-width: 900px)';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const location = useLocation();
  const onHome = location.pathname === '/';

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable — the choice still applies for this visit */
    }
    const meta = document.getElementById('theme-color');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f6f7f9' : '#0a0e17');
    setTheme(next);
  };

  // Follow live system changes only while the visitor hasn't picked a theme.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      return;
    }
    if (stored) return;
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = () => {
      const next: Theme = query.matches ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      const meta = document.getElementById('theme-color');
      if (meta) meta.setAttribute('content', next === 'light' ? '#f6f7f9' : '#0a0e17');
      setTheme(next);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  // Hairline background once the page has moved.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [location.key]);

  // Close the menu if the viewport grows past the breakpoint (rotation, resize).
  useEffect(() => {
    const query = window.matchMedia(MENU_BREAKPOINT);
    const handleChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  // Escape closes the open menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.querySelector<HTMLButtonElement>('.nav__toggle')?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  // Lock background scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Highlight the section currently being read (home page only).
  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          // Back at the hero, nothing in the menu should read as active.
          setActive(entry.target.id === 'top' ? null : entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ['top', ...navLinks.map((link) => link.id)]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__brand">
          <span className="nav__mark" aria-hidden="true">
            A
          </span>
          <span className="nav__name">{site.name}</span>
        </Link>

        <nav id="primary-menu" className="nav__menu" aria-label="Primary">
          <ul className="nav__list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <ScrollLink
                  target={link.id}
                  className={`nav__link${active === link.id ? ' is-active' : ''}`}
                  onNavigate={() => setOpen(false)}
                >
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--ghost btn--small nav__cv"
            href={`${import.meta.env.BASE_URL}${site.cv.href}`}
            download={site.cv.filename}
            aria-label="Download CV (PDF)"
          >
            CV
          </a>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__theme"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="primary-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
