import { Server, Database, Cloud, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Section } from './Section';
import { useI18n } from '../i18n/I18nContext';
import { SKILLS, type SkillGroup } from '../data/profile';

const ICONS: Record<SkillGroup['key'], LucideIcon> = {
  backend: Server,
  databases: Database,
  cloud: Cloud,
  tools: Wrench,
};

export function Stack() {
  const { t } = useI18n();

  return (
    <Section
      id="stack"
      index={t.stack.index}
      title={t.stack.title}
      subtitle={t.stack.subtitle}
    >
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        {SKILLS.map((group, i) => {
          const Icon = ICONS[group.key];
          return (
            <article
              key={group.key}
              className="reveal panel bracket rounded-xl p-6 group"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <h3 className="flex items-center gap-2.5 mb-5">
                <span
                  className="grid place-items-center w-9 h-9 rounded-lg
                             bg-[var(--surface-hi)] border border-[var(--border)]
                             text-[var(--neon)] transition-transform duration-300
                             group-hover:scale-110"
                >
                  <Icon size={16} />
                </span>
                <span className="font-semibold text-[var(--text-hi)]">
                  {t.stack[group.key]}
                </span>
              </h3>

              <ul className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <li
                    key={item}
                    className="px-2.5 py-1 rounded-md font-mono text-[11.5px]
                               text-[var(--text)] bg-[var(--surface-hi)]
                               border border-[var(--border)]
                               transition-colors duration-200
                               hover:border-[var(--neon)] hover:text-[var(--neon)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
