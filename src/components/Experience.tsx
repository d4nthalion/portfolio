import { Briefcase, ChevronRight } from 'lucide-react';
import { Section } from './Section';
import { useI18n } from '../i18n/I18nContext';

export function Experience() {
  const { t } = useI18n();

  return (
    <Section id="experience" index={t.experience.index} title={t.experience.title}>
      <ol className="relative">
        {/* timeline rail */}
        <span
          className="absolute left-[19px] top-3 bottom-3 w-px hidden sm:block"
          style={{
            background:
              'linear-gradient(to bottom, var(--neon), var(--border) 60%, transparent)',
          }}
        />

        <li className="reveal relative sm:pl-14">
          {/* node */}
          <span
            className="absolute left-0 top-1 hidden sm:grid place-items-center w-10 h-10 rounded-full
                       bg-[var(--surface)] border border-[var(--border-hi)] text-[var(--neon)] z-10"
            style={{ boxShadow: '0 0 0 4px var(--bg), 0 0 22px -4px var(--glow)' }}
          >
            <Briefcase size={16} />
          </span>

          <article className="panel bracket rounded-xl p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
              <h3 className="text-lg font-semibold text-[var(--text-hi)]">
                {t.experience.nttRole}
              </h3>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                           font-mono text-[10px] uppercase tracking-wider
                           text-[var(--neon-2)] bg-[var(--surface-hi)]
                           border border-[var(--border)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-2)] animate-pulse" />
                {t.experience.current}
              </span>
            </div>

            <p className="font-mono text-sm text-[var(--neon)] mb-1">
              {t.experience.nttCompany}
            </p>
            <p className="font-mono text-xs text-[var(--text-dim)] mb-5">
              {t.experience.nttDate}
            </p>

            <p className="text-[15px] leading-relaxed text-[var(--text)] mb-5">
              {t.experience.nttDesc}
            </p>

            <ul className="space-y-2">
              {t.experience.nttPoints.map(point => (
                <li key={point} className="flex gap-2 text-sm text-[var(--text)]">
                  <ChevronRight
                    size={15}
                    className="shrink-0 mt-0.5 text-[var(--neon)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </li>
      </ol>
    </Section>
  );
}
