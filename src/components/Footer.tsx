import { useI18n } from '../i18n/I18nContext';
import { PROFILE } from '../data/profile';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border)] py-8">
      <div
        className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row
                   items-center justify-between gap-3 font-mono text-[11.5px] text-[var(--text-dim)]"
      >
        <p>
          © {year} {PROFILE.name} · {t.footer.rights}
        </p>
        <p className="flex items-center gap-1.5">
          <span className="text-[var(--neon)]">&lt;/&gt;</span>
          {t.footer.built}
        </p>
      </div>
    </footer>
  );
}
