import { ArrowDown, Mail, FolderCode } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useI18n } from '../i18n/I18nContext';
import { PROFILE } from '../data/profile';

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16"
    >
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          {/* ── Text ── */}
          <div className="max-w-2xl">
            {/* Status pill */}
            <div
              className="reveal inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                         border border-[var(--border)] bg-[var(--surface)]/60 backdrop-blur
                         font-mono text-[11px] text-[var(--text-dim)] mb-7"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-[var(--neon-2)] animate-ping opacity-70" />
                <span className="relative w-2 h-2 rounded-full bg-[var(--neon-2)]" />
              </span>
              {t.hero.status}
            </div>

            <p
              className="reveal font-mono text-sm text-[var(--neon)] mb-4"
              style={{ transitionDelay: '60ms' }}
            >
              &gt; {t.hero.greeting}
            </p>

            <h1
              className="reveal text-[clamp(2.25rem,7vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-[var(--text-hi)] mb-3"
              style={{ transitionDelay: '120ms' }}
            >
              <span className="glitch" data-text={PROFILE.shortName}>
                {PROFILE.shortName}
              </span>
            </h1>

            <h2
              className="reveal text-[clamp(1.25rem,3.6vw,2rem)] font-semibold tracking-tight text-[var(--text-dim)] mb-6"
              style={{ transitionDelay: '180ms' }}
            >
              <span className="text-[var(--neon)]">{'{ '}</span>
              {t.hero.role}
              <span className="text-[var(--neon)]">{' }'}</span>
            </h2>

            <p
              className="reveal text-base sm:text-lg leading-relaxed text-[var(--text)] mb-9 max-w-xl"
              style={{ transitionDelay: '240ms' }}
            >
              {t.hero.tagline}
            </p>

            {/* CTAs */}
            <div
              className="reveal flex flex-wrap items-center gap-3"
              style={{ transitionDelay: '300ms' }}
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-lg
                           font-medium text-sm text-[var(--bg)] bg-[var(--neon)]
                           transition-all duration-200 hover:brightness-110"
                style={{ boxShadow: '0 4px 24px -6px var(--glow)' }}
              >
                <Mail size={16} />
                {t.hero.cta}
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg
                           font-medium text-sm text-[var(--text-hi)]
                           border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur
                           transition-all duration-200
                           hover:border-[var(--neon)] hover:text-[var(--neon)]"
              >
                <FolderCode size={16} />
                {t.hero.ctaAlt}
              </a>

              <div className="w-px h-8 bg-[var(--border)] mx-1 hidden sm:block" />

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid place-items-center w-11 h-11 rounded-lg text-[var(--text-dim)]
                           border border-[var(--border)] bg-[var(--surface)]/50
                           transition-all duration-200 hover:text-[var(--neon)] hover:border-[var(--neon)]"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid place-items-center w-11 h-11 rounded-lg text-[var(--text-dim)]
                           border border-[var(--border)] bg-[var(--surface)]/50
                           transition-all duration-200 hover:text-[var(--neon)] hover:border-[var(--neon)]"
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
          </div>

          {/* ── Photo ── */}
          <div
            className="reveal order-first lg:order-last mx-auto lg:mx-0"
            style={{ transitionDelay: '160ms' }}
          >
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-72 lg:h-72">
              {/* rotating ring */}
              <div
                className="absolute -inset-3 rounded-2xl opacity-60"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent, var(--neon), transparent 40%, var(--neon-alt), transparent 70%)',
                  animation: 'spin 9s linear infinite',
                  filter: 'blur(14px)',
                }}
              />
              <div className="absolute -inset-px rounded-2xl border border-[var(--border-hi)]" />

              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={PROFILE.photo}
                  alt={t.a11y.profilePhoto}
                  className="w-full h-full object-cover"
                  loading="eager"
                  width={288}
                  height={288}
                  onError={e => {
                    // Fallback until the real photo is dropped into /public
                    e.currentTarget.src = '/profile.svg';
                  }}
                />
                {/* scanline sheen */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, transparent 45%, var(--glow) 50%, transparent 55%, transparent 100%)',
                    backgroundSize: '100% 260%',
                    animation: 'sheen 5.5s ease-in-out infinite',
                  }}
                />
              </div>

              {/* corner ticks */}
              {[
                'top-0 left-0 border-t-2 border-l-2 rounded-tl-lg',
                'top-0 right-0 border-t-2 border-r-2 rounded-tr-lg',
                'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg',
                'bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg',
              ].map(pos => (
                <span
                  key={pos}
                  className={`absolute w-5 h-5 border-[var(--neon)] ${pos}`}
                  style={{ margin: '-6px' }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#about"
          className="reveal absolute left-1/2 -translate-x-1/2 bottom-8 hidden sm:flex flex-col items-center gap-1.5
                     font-mono text-[10px] uppercase tracking-widest text-[var(--text-dim)]
                     hover:text-[var(--neon)] transition-colors"
          style={{ transitionDelay: '420ms' }}
        >
          {t.hero.scroll}
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes sheen {
          0%, 100% { background-position: 0 -80%; }
          50%      { background-position: 0 180%; }
        }
      `}</style>
    </section>
  );
}
