/**
 * Central content for the site.
 *
 * Everything that may need replacing later (social profile, the CV file)
 * lives here so it only ever has to be edited in one place.
 * Values marked "placeholder" are intentionally generic — swap them for the
 * real ones before publishing.
 */

export const site = {
  name: 'Aaisha Ayaz',
  firstName: 'Aaisha',
  role: 'Software Developer',
  headline: 'Building practical software solutions with Python.',
  intro:
    "I'm a Computer Science and Engineering graduate interested in Python development, backend engineering, and intelligent software applications. I enjoy building practical tools that solve real-world problems.",
  availability: 'Available for opportunities in the UAE',
  // TODO: set your actual current location here (e.g. 'Dubai, UAE').
  location: 'Open to opportunities across the UAE',
  locationLine: 'Open to opportunities across the UAE',
  email: 'aaishaayaz04@gmail.com',
  phone: '+971 56 784 8745',
  phoneHref: 'tel:+971567848745',
  links: {
    linkedin: 'https://www.linkedin.com/in/aaisha-ayaz-r-191534383/',
    github: 'https://github.com/AaishaRasool',
  },
  cv: {
    href: 'Aaisha-Ayaz-CV.pdf',
    filename: 'Aaisha-Ayaz-CV.pdf',
  },
} as const;

export type NavLink = {
  id: string;
  label: string;
};

/** In-page section navigation (smooth-scrolled from any route). */
export const navLinks: NavLink[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
