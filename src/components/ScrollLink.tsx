import { useLocation, useNavigate } from 'react-router-dom';
import type { MouseEvent, ReactNode } from 'react';
import { scrollToSection } from '../lib/scroll';

type ScrollLinkProps = {
  /** Id of the section on the home page. */
  target: string;
  children: ReactNode;
  className?: string;
  /** Called on click — used by the mobile menu to close itself. */
  onNavigate?: () => void;
};

/**
 * A link that scrolls to a section of the home page. If the visitor is on
 * another route (a project page, say) it navigates home first, carrying the
 * target along as a `?s=` parameter.
 */
export function ScrollLink({ target, children, className, onNavigate }: ScrollLinkProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate?.();
    if (pathname !== '/') {
      navigate({ pathname: '/', search: `?s=${target}` });
      return;
    }
    scrollToSection(target);
  };

  return (
    <a href={`#${target}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
