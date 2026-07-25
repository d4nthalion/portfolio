import { ExternalLink, Check } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { Section } from './Section';
import { useI18n } from '../i18n/I18nContext';
import { PROJECTS } from '../data/profile';

export function Projects() {
  const { t } = useI18n();

  return (
    <Section
      id="projects"
      index={t.projects.index}
      title={t.projects.title}
      subtitle={t.projects.subtitle}
    >
      <div className="grid lg:grid-cols-2 gap-5">
        {PROJECTS.map((project, i) => {
          const copy = t.projects[project.id];
          return (
            <article
              key={project.id}
              className="reveal panel bracket rounded-xl p-6 sm:p-7 flex flex-col"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-lg font-semibold text-[var(--text-hi)]">
                  {copy.name}
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-dim)] shrink-0 pt-1">
                  {project.year}
                </span>
              </div>

              <p className="text-[14.5px] leading-relaxed text-[var(--text)] mb-5">
                {copy.desc}
              </p>

              <ul className="space-y-1.5 mb-6">
                {copy.highlights.map(h => (
                  <li key={h} className="flex gap-2 text-[13px] text-[var(--text-dim)]">
                    <Check size={14} className="shrink-0 mt-0.5 text-[var(--neon-2)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map(tag => (
                  <li
                    key={tag}
                    className="px-2 py-0.5 rounded font-mono text-[10.5px]
                               text-[var(--neon)] bg-[var(--surface-hi)]
                               border border-[var(--border)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-2">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium
                               text-[var(--text)] border border-[var(--border)]
                               transition-all duration-200
                               hover:border-[var(--neon)] hover:text-[var(--neon)]"
                  >
                    <GithubIcon size={14} />
                    {t.projects.viewCode}
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium
                               text-[var(--neon)] border border-[var(--neon)]/40 bg-[var(--neon)]/8
                               transition-all duration-200 hover:bg-[var(--neon)]/15"
                  >
                    <ExternalLink size={14} />
                    {t.projects.viewLive}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
