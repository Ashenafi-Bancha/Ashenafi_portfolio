import React from 'react';
import { ArrowUp } from 'lucide-react';
import { navigationItems, profile, socialLinks } from '../data/profile';
import { SocialIcon } from './ui';
import { ThemeToggle } from './Navbar';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t pt-20">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-semibold tracking-tight">
              {profile.fullName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Full-Stack Software Engineer &amp; problem solver. Computer Science graduate, Addis Ababa University.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-subtle">
              Beyond code, I also translate and localize English and Amharic into Wolaytta, including work for Telebirr and
              The Chosen.
            </p>
            <div className="mt-6 flex gap-1">
              {socialLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target={link.key === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="grid h-10 w-10 place-items-center rounded-full border text-muted transition-colors hover:bg-elevated hover:text-fg"
                >
                  <SocialIcon name={link.key} size={16} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-muted transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">Say hello</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="break-all text-muted transition-colors hover:text-fg">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneRaw}`} className="text-muted transition-colors hover:text-fg">
                  {profile.phoneDisplay}
                </a>
              </li>
              <li className="text-muted">{profile.location}</li>
              <li>
                <a href={profile.resumeUrl} download={profile.resumeFileName} className="font-medium text-fg underline-offset-4 hover:underline">
                  Download CV ↓
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t py-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>© {year} {profile.fullName}. Designed &amp; built in Addis Ababa.</p>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#home"
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-full border bg-surface/70 text-fg transition-colors hover:bg-elevated"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center text-[19vw] font-semibold leading-[0.8] tracking-[-0.06em] text-fg/[0.04]"
      >
        {profile.firstName}
      </p>
    </footer>
  );
};

export default Footer;
