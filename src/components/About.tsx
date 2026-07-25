import { GraduationCap, MapPin, Building2 } from 'lucide-react';
import { Section } from './Section';
import { useI18n } from '../i18n/I18nContext';
import { PROFILE } from '../data/profile';

export function About() {
  const { t } = useI18n();

  return (
    <Section id="about" index={t.about.index} title={t.about.title}>
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-14">
        {/* Prose */}
        <div className="reveal space-y-5 text-[15px] sm:text-base leading-relaxed text-[var(--text)]">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 font-mono text-xs text-[var(--text-dim)]">
            <span className="inline-flex items-center gap-1.5">
              <Building2 size={13} className="text-[var(--neon)]" />
              NTT DATA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-[var(--neon)]" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Education card */}
        <aside
          className="reveal panel bracket rounded-xl p-6"
          style={{ transitionDelay: '120ms' }}
        >
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--neon)] mb-5">
            <GraduationCap size={15} />
            {t.about.educationTitle}
          </h3>

          <ul className="space-y-5">
            {[
              { short: t.about.edu1Short, full: t.about.edu1 },
              { short: t.about.edu2Short, full: t.about.edu2 },
            ].map(edu => (
              <li key={edu.short} className="flex gap-3">
                <span
                  className="shrink-0 grid place-items-center w-11 h-11 rounded-lg
                             font-mono text-[11px] font-bold text-[var(--neon)]
                             bg-[var(--surface-hi)] border border-[var(--border)]"
                >
                  {edu.short}
                </span>
                <p className="text-sm leading-snug text-[var(--text)] pt-0.5">
                  {edu.full}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
