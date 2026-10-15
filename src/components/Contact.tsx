import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { profile, socialLinks } from '../data/profile';
import { Accent, Reveal, Section, SocialIcon } from './ui';

const emptyForm = { name: '', email: '', subject: '', message: '' };

/** Builds a mailto: link so the visitor's own email app sends the message. No backend needed. */
const buildMailto = ({ name, email, subject, message }: typeof emptyForm) => {
  const body = `${message.trim()}

— ${name.trim()}
${email.trim()}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailto(formData);
    setStatus('success');
    window.setTimeout(() => setStatus('idle'), 6000);
  };

  return (
    <Section
      id="contact"
      index="10"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <Accent>remarkable</Accent>.
        </>
      }
      description="Hiring for a full-stack or AI-focused role, or have a product idea? My inbox is open — I usually reply within a day."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
        {/* Direct channels */}
        <div className="flex flex-col gap-4">
          <Reveal className="card relative overflow-hidden p-7">
            <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full orb blur-3xl" />
            <p className="eyebrow mb-3">Email me directly</p>
            <a
              href={`mailto:${profile.email}`}
              className="relative block break-all text-lg font-semibold transition-colors hover:text-accent sm:text-xl"
            >
              {profile.email}
            </a>
            <div className="relative mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={copyEmail} className="btn-ghost !py-2 text-xs">
                {copied ? <Check size={14} className="text-accent3" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy address'}
              </button>
              <a href={`tel:${profile.phoneRaw}`} className="btn-ghost !py-2 text-xs">
                {profile.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="card p-3">
            <ul>
              {socialLinks
                .filter((link) => link.key !== 'email')
                .map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-elevated"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl border bg-elevated/60 text-muted transition-colors group-hover:text-fg">
                        <SocialIcon name={link.key} size={17} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-semibold">{link.label}</span>
                        <span className="block text-xs text-muted">{link.handle}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      />
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="card flex items-center gap-3 p-5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent3 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent3" />
            </span>
            <p className="text-sm text-muted">
              <span className="font-medium text-fg">{profile.availability}.</span> Based in {profile.location} ({profile.timezone}).
            </p>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.08} className="card p-6 sm:p-8">
          <h3 className="text-xl font-semibold">Send a message</h3>
          <p className="mt-1 text-sm text-muted">Tell me about the role, project or idea. Sending opens your email app with the message ready to go.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="input"
                  placeholder="Jane Doe"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">Email</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="input"
                  placeholder="jane@company.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Subject</span>
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="input"
                placeholder="Full-stack role at …"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Message</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="input resize-none"
                placeholder="A few details about the role, timeline and goals."
              />
            </label>

            <button type="submit" className="btn-primary w-full !py-3.5">
              {status === 'success' ? (
                <>
                  <CheckCircle2 size={16} /> Email app opened
                </>
              ) : (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm text-emerald-700 dark:text-emerald-200"
                >
                  Your email app should open with the message filled in. Just press send. If it didn&apos;t open, email me at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline underline-offset-2">
                    {profile.email}
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
