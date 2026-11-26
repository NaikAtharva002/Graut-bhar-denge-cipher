import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { SignalTopBar } from './components/SignalTopBar';
import { HeroSection } from './components/HeroSection';
import { ClassifiedFilesSection } from './components/ClassifiedFilesSection';
import { MemeSection } from './components/MemeSection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { FinalTeaserSection } from './components/FinalTeaserSection';
import { Footer } from './components/Footer';

export function App() {
  const [transitionGlitch, setTransitionGlitch] = useState(false);

  const scrollWithGlitch = (targetId: string) => {
    setTransitionGlitch(true);
    window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 90);
    window.setTimeout(() => {
      setTransitionGlitch(false);
    }, 320);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080808] text-[#F1F1F1]">
        <AtmosphereLayer />

        <SignalTopBar
          onJumpToTerminal={() => scrollWithGlitch('cipher-terminal')}
          onQuickShare={() => scrollWithGlitch('signal-final')}
        />

        {/* Brief cinematic glitch flash on section transitions */}
        <AnimatePresence>
          {transitionGlitch && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="pointer-events-none fixed inset-0 z-50 bg-[#B6FF00]/8 backdrop-blur-[1px]"
            >
              <div className="h-1.5 w-full translate-y-[32vh] bg-[#B6FF00]/45" />
              <div className="h-1 w-full translate-y-[66vh] bg-[#FF3030]/45" />
            </motion.div>
          )}
        </AnimatePresence>

        <main className="relative z-10">
          <HeroSection
            onInvestigate={() => scrollWithGlitch('classified-files')}
          />

          <div
            aria-hidden="true"
            className="mx-auto max-w-6xl px-4 sm:px-6"
          >
            <div className="h-px bg-gradient-to-r from-transparent via-[#B6FF00]/30 to-transparent" />
          </div>

          <ClassifiedFilesSection />

          <div
            aria-hidden="true"
            className="mx-auto max-w-6xl px-4 sm:px-6"
          >
            <div className="h-px bg-gradient-to-r from-transparent via-[#FF3030]/35 to-transparent" />
          </div>

          <MemeSection />

          <div
            aria-hidden="true"
            className="mx-auto max-w-6xl px-4 sm:px-6"
          >
            <div className="h-px bg-gradient-to-r from-transparent via-[#B6FF00]/30 to-transparent" />
          </div>

          <InteractiveTerminal />

          <FinalTeaserSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
