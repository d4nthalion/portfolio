import { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Section } from './Section';
import { useI18n } from '../i18n/I18nContext';
import { PROFILE } from '../data/profile';

export function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }

  return (
    <Section id="contact" index={t.contact.index} title={t.contact.title}>
      <div className="reveal panel bracket rounded-2xl p-8 sm:p-12 text-center max-w-3xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--neon)] mb-4">
          {t.contact.subtitle}
        </p>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--text)] mb-9 max-w-xl mx-auto">
          {t.contact.text}
        </p>

        {/* Email row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-9">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg
                       font-medium text-sm text-[var(--bg)] bg-[var(--neon)]
                       transition-all duration-200 hover:brightness-110"
            style={{ boxShadow: '0 4px 24px -6px var(--glow)' }}
          >
            <Mail size={16} />
            {t.contact.email}
          </a>

          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-lg cursor-pointer
                       font-mono text-[13px] text-[var(--text-dim)]
                       border border-[var(--border)] bg-[var(--surface-hi)]
                       transition-all duration-200
                       hover:border-[var(--neon)] hover:text-[var(--neon)]"
          >
            {copied ? (
              <>
                <Check size={14} className="text-[var(--neon-2)]" />
                {t.contact.copied}
              </>
            ) : (
              <>
                <Copy size={14} />
                {PROFILE.email}
              </>
            )}
          </button>
        </div>

        {/* Socials */}
        <div className="flex items-center justify-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-dim)]">
            {t.contact.or}
          </span>
          <div className="flex gap-2">
            {[
              { href: PROFILE.github, Icon: GithubIcon, label: 'GitHub' },
              { href: PROFILE.linkedin, Icon: LinkedinIcon, label: 'LinkedIn' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid place-items-center w-11 h-11 rounded-lg text-[var(--text-dim)]
                           border border-[var(--border)] bg-[var(--surface-hi)]
                           transition-all duration-200
                           hover:text-[var(--neon)] hover:border-[var(--neon)] hover:-translate-y-0.5"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
