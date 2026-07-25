import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X, Terminal, Languages } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const SECTIONS = ['about', 'stack', 'experience', 'projects', 'contact'] as const;

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { t, lang, toggleLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const iconBtn =
    'grid place-items-center w-9 h-9 rounded-lg cursor-pointer transition-all duration-200 ' +
    'text-[var(--text-dim)] hover:text-[var(--neon)] hover:bg-[var(--surface-hi)] ' +
    'border border-transparent hover:border-[var(--border)]';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'h-14 bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] backdrop-blur-xl border-b border-[var(--border)]'
            : 'h-16 border-b border-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center gap-6">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2 group shrink-0">
            <Terminal
              size={20}
              className="text-[var(--neon)] transition-transform duration-300 group-hover:rotate-6"
              style={{ filter: 'drop-shadow(0 0 8px var(--glow))' }}
            />
            <span className="font-mono font-bold text-[15px] tracking-tight text-[var(--text-hi)]">
              CB
              <span className="text-[var(--neon)]">.</span>
            </span>
          </a>

          <div className="flex-1" />

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {SECTIONS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative px-3 py-2 text-[13px] font-medium rounded-lg transition-colors duration-200 ${
                    active === id
                      ? 'text-[var(--neon)]'
                      : 'text-[var(--text-dim)] hover:text-[var(--text-hi)]'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[var(--neon)] opacity-60 mr-1.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {t.nav[id]}
                  {active === id && (
                    <span
                      className="absolute inset-x-3 -bottom-px h-px bg-[var(--neon)]"
                      style={{ boxShadow: '0 0 8px var(--neon)' }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block w-px h-5 bg-[var(--border)]" />

          {/* Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={toggleLang}
              className={`${iconBtn} !w-auto px-2.5 gap-1.5 font-mono text-[11px] font-semibold uppercase`}
              aria-label={t.a11y.toggleLang}
              title={t.a11y.toggleLang}
            >
              <Languages size={14} />
              {lang}
            </button>

            <button
              onClick={onToggleTheme}
              className={iconBtn}
              aria-label={t.a11y.toggleTheme}
              title={t.a11y.toggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setOpen(o => !o)}
              className={`${iconBtn} md:hidden`}
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[var(--bg)]/85 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <ul className="relative h-full flex flex-col items-center justify-center gap-2">
          {SECTIONS.map((id, i) => (
            <li key={id} className="w-full max-w-xs">
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-3 justify-center py-3.5 text-xl font-medium text-[var(--text)] hover:text-[var(--neon)] transition-colors"
              >
                <span className="font-mono text-xs text-[var(--neon)] opacity-60">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
