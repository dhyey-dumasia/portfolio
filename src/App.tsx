import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { BackgroundEffects } from './components/BackgroundEffects';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Philosophy } from './components/Philosophy';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <div className="relative min-h-screen bg-[#0B0D12] text-slate-100">
            <BackgroundEffects />
            <CustomCursor />
            <ScrollProgress />

            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

              <main className="flex-1">
                <Hero />
                <Highlights />
                <About />
                <Skills />
                <Projects />
                <Education />
                <Achievements />
                <Philosophy />
                <Contact />
              </main>

              <Footer />
            </div>

            <CommandPalette
              open={commandOpen}
              onClose={() => setCommandOpen(false)}
            />
          </div>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
