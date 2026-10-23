'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Copy, Loader2, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { profile, socialLinks } from '@/content/profile';
import { useCopyEmail } from '@/components/providers/Feedback';
import { Magnetic, SectionHeading, SocialIcon } from '@/components/ui/primitives';

const projectTypes = ['Website', 'Web app / SaaS', 'Mobile app', 'Business system', 'UI/UX design', 'Something else'];

type Fields = { name: string; email: string; type: string; message: string; company_site: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: '', email: '', type: projectTypes[0], message: '', company_site: '' };

const validate = (fields: Fields): Errors => {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) errors.email = 'Please enter a valid email.';
  if (fields.message.trim().length < 10) errors.message = 'Tell me a little more (10+ characters).';
  return errors;
};

const mailtoFor = (fields: Fields) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`${fields.type} enquiry from ${fields.name}`)}&body=${encodeURIComponent(
    `${fields.message}\n\n— ${fields.name} (${fields.email})`
  )}`;

function SuccessMark() {
  return (
    <svg viewBox="0 0 52 52" className="h-14 w-14 text-accent" aria-hidden>
      <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
      <motion.path
        d="M15 27l7 7 15-16"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.45, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const copyEmail = useCopyEmail(profile.email);

  const update = (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (res.status === 503) {
        setStatus('fallback');
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setServerMessage(data.error ?? 'Something went wrong. Please try again or email me directly.');
        setStatus('error');
        return;
      }
      setStatus('sent');
      setFields(empty);
    } catch {
      setServerMessage('Network error. Please try again or email me directly.');
      setStatus('error');
    }
  };

  const channels = [
    { label: 'WhatsApp', href: profile.whatsapp, icon: <SocialIcon name="whatsapp" /> },
    { label: profile.phoneDisplay, href: `tel:${profile.phoneRaw}`, icon: <Phone size={18} /> },
    ...socialLinks
      .filter((link) => ['linkedin', 'github', 'telegram'].includes(link.key))
      .map((link) => ({ label: link.label, href: link.url, icon: <SocialIcon name={link.key} /> })),
  ];

  const fieldClass = (key: keyof Fields) => `input ${errors[key] ? '!border-rose-500' : ''}`;

  return (
    <section id="contact" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="11"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s digitalize <span className="serif-accent text-accent-ink">your</span> business.
            </>
          }
          description="Tell me about your project. I reply within one working day, from Addis Ababa (GMT+3)."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-6">
            <div className="card p-7">
              <p className="eyebrow mb-3">Email</p>
              <button type="button" onClick={copyEmail} data-cursor="Copy" className="group flex w-full items-center justify-between gap-4 text-left">
                <span className="min-w-0 break-all text-[clamp(0.95rem,4.1vw,1.5rem)] font-medium tracking-tight sm:break-normal">{profile.email}</span>
                <Copy size={18} className="shrink-0 text-subtle transition-colors group-hover:text-fg" />
              </button>
            </div>

            <ul className="card divide-y divide-line">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 px-7 py-4 transition-colors hover:bg-elevated/60"
                  >
                    <span className="text-muted transition-colors group-hover:text-fg">{channel.icon}</span>
                    <span className="flex-1">{channel.label}</span>
                    <ArrowUpRight size={16} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>

            <Magnetic className="self-start">
              <a href={profile.bookCallUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <CalendarDays size={16} /> Book a call
              </a>
            </Magnetic>
          </div>

          <div className="card relative overflow-hidden p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[26rem] flex-col items-start justify-center gap-5" role="status">
                  <SuccessMark />
                  <h3 className="text-3xl font-medium">Message sent.</h3>
                  <p className="max-w-sm text-muted">Thank you! I&apos;ll get back to you within one working day.</p>
                  <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm text-muted">Name</span>
                      <input value={fields.name} onChange={update('name')} autoComplete="name" className={fieldClass('name')} aria-invalid={Boolean(errors.name)} aria-describedby="err-name" />
                      {errors.name && <span id="err-name" className="mt-1.5 block text-sm text-rose-500">{errors.name}</span>}
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm text-muted">Email</span>
                      <input type="email" value={fields.email} onChange={update('email')} autoComplete="email" className={fieldClass('email')} aria-invalid={Boolean(errors.email)} aria-describedby="err-email" />
                      {errors.email && <span id="err-email" className="mt-1.5 block text-sm text-rose-500">{errors.email}</span>}
                    </label>
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm text-muted">Project type</legend>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <label
                          key={type}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                            fields.type === type ? 'border-transparent bg-btn text-white' : 'border-line text-muted hover:text-fg'
                          }`}
                        >
                          <input type="radio" name="type" value={type} checked={fields.type === type} onChange={update('type')} className="sr-only" />
                          {type}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block">
                    <span className="mb-2 block text-sm text-muted">Project details</span>
                    <textarea value={fields.message} onChange={update('message')} rows={5} className={`${fieldClass('message')} resize-none`} placeholder="Goals, timeline, budget range…" aria-invalid={Boolean(errors.message)} aria-describedby="err-message" />
                    {errors.message && <span id="err-message" className="mt-1.5 block text-sm text-rose-500">{errors.message}</span>}
                  </label>
                  {/* Honeypot: hidden from people, irresistible to bots. */}
                  <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
                    Company website
                    <input tabIndex={-1} autoComplete="off" value={fields.company_site} onChange={update('company_site')} />
                  </label>

                  {status === 'error' && <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300">{serverMessage}</p>}
                  {status === 'fallback' && (
                    <p className="rounded-2xl border border-line bg-elevated/60 p-4 text-sm text-muted">
                      The form can&apos;t send right now.{' '}
                      <a href={mailtoFor(fields)} className="font-medium text-fg underline underline-offset-4">
                        Open it in your email app
                      </a>{' '}
                      instead: your message is already filled in.
                    </p>
                  )}

                  <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
                    {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
