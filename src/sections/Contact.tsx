import { useState } from 'react';
import type { FormEvent } from 'react';
import { site } from '../data/site';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { ArrowUpRight, DownloadIcon, MailIcon, PhoneIcon } from '../components/Icons';

type Channel = {
  label: string;
  value: string;
  href: string;
  badge: string;
  external?: boolean;
  download?: boolean;
};

const cvUrl = `${import.meta.env.BASE_URL}${site.cv.href}`;

const channels: Channel[] = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, badge: 'mail' },
  { label: 'Phone', value: site.phone, href: site.phoneHref, badge: 'phone' },
  {
    label: 'LinkedIn',
    value: 'Profile',
    href: site.links.linkedin,
    badge: 'in',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'AaishaRasool',
    href: site.links.github,
    badge: 'gh',
    external: true,
  },
  {
    label: 'Curriculum vitae',
    value: 'PDF download',
    href: cvUrl,
    badge: 'cv',
    download: true,
  },
];

function Badge({ kind }: { kind: string }) {
  if (kind === 'mail') return <MailIcon />;
  if (kind === 'cv') return <DownloadIcon />;
  if (kind === 'phone') return <PhoneIcon />;
  return kind === 'gh' ? 'GH' : 'in';
}

export function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus('Please fill in every field.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    setStatus('Opening your email app…');
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    event.currentTarget.reset();
  };

  return (
    <section className="section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          titleId="contact-title"
          index="05"
          label="Contact"
          title={
            <>
              Let&apos;s start a <em>conversation</em>.
            </>
          }
          lead="Whether you have a role in mind, a project in progress, or simply want to say hello — my inbox is open."
        />

        <div className="contact__grid">
          <Reveal className="contact__channels">
            <ul className="contact-list">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                    {...(channel.download ? { download: site.cv.filename } : {})}
                  >
                    <span className="contact-list__badge" aria-hidden="true">
                      <Badge kind={channel.badge} />
                    </span>
                    <span className="contact-list__label">{channel.label}</span>
                    <span className="contact-list__value">{channel.value}</span>
                    <ArrowUpRight className="contact-list__arrow" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="contact__note">{site.locationLine}</p>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={100}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about the role or project…"
                  required
                />
              </div>

              <div className="contact__submit">
                <button type="submit" className="btn btn--primary">
                  Send message
                  <ArrowUpRight />
                </button>
                <p className="contact__hint">Opens your default email app — no message is sent from this site.</p>
              </div>

              <p className="contact__status" role="status" aria-live="polite">
                {status}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
