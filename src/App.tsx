import { I18nProvider } from './i18n/I18nContext';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Stack } from './components/Stack';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function Layout() {
  const { theme, toggleTheme } = useTheme();
  useReveal();

  return (
    <>
      {/* Background layers */}
      <div className="backdrop" aria-hidden="true" />
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: 480,
          height: 480,
          top: '-14%',
          right: '-8%',
          background: 'var(--neon)',
          opacity: 0.13,
        }}
      />
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: 400,
          height: 400,
          bottom: '4%',
          left: '-12%',
          background: 'var(--neon-alt)',
          opacity: 0.08,
        }}
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Layout />
    </I18nProvider>
  );
}
