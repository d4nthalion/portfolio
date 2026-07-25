import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, index, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <header className="reveal mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[var(--neon)] tracking-widest">
              {index}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-hi)]">
              {title}
            </h2>
            <span className="flex-1 h-px bg-gradient-to-r from-[var(--border)] to-transparent ml-2" />
          </div>
          {subtitle && (
            <p className="mt-2.5 ml-8 text-sm text-[var(--text-dim)]">{subtitle}</p>
          )}
        </header>

        {children}
      </div>
    </section>
  );
}
