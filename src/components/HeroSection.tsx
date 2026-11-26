import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ExternalLink, Radio, ShieldAlert } from 'lucide-react';
import { GlitchText } from './GlitchText';
import { GOOGLE_FORM_URL } from '../config/signalConfig';
import { synthAudio } from '../utils/synthAudio';

interface HeroSectionProps {
  onInvestigate: () => void;
}

export function HeroSection({ onInvestigate }: HeroSectionProps) {
  const [frameGlitch, setFrameGlitch] = useState(false);
  const [liveTime, setLiveTime] = useState('00:00:00.00');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      const cs = String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');
      setLiveTime(`${hh}:${mm}:${ss}.${cs}`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 90);
    return () => window.clearInterval(id);
  }, []);

  const triggerImageGlitch = () => {
    setFrameGlitch(true);
    synthAudio.playGlitchBlip();
    window.setTimeout(() => setFrameGlitch(false), 360);
  };

  return (
    <section
      id="transmission-hero"
      className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center px-4 pt-20 pb-12 sm:px-6 lg:pt-24"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Hook */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 border border-[#FF3030]/45 bg-[#FF3030]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3030] sm:text-xs">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span>[ TRANSMISSION RECEIVED // 001 ]</span>
          </div>

          <div className="relative">
            <GlitchText
              as="h1"
              text="GRout BHAR DENGE."
              className="font-[var(--font-display)] text-[2.65rem] font-extrabold leading-[0.93] tracking-[-0.03em] text-[#F1F1F1] sm:text-6xl lg:text-[4.65rem]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.14, duration: 0.35 }}
            className="mt-4 font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#B6FF00] sm:mt-5 sm:text-4xl"
          >
            Par kis cheez mein?
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.24, duration: 0.35 }}
            className="mt-4 flex items-start gap-2.5 border-l-2 border-[#B6FF00]/60 pl-3.5 text-sm leading-relaxed text-[#F1F1F1]/85 sm:text-base"
          >
            <p>
              Something is happening. Nobody is telling you what.
              <span
                aria-hidden="true"
                className="animate-cursor ml-1.5 inline-block h-4 w-2.5 translate-y-0.5 bg-[#B6FF00]"
              />
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => synthAudio.playDecryptSuccess()}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 border-2 border-[#B6FF00] bg-[#B6FF00] px-6 py-4 text-xs font-extrabold tracking-[0.16em] text-[#080808] shadow-[0_0_32px_rgba(182,255,0,0.42)] transition hover:bg-[#080808] hover:text-[#B6FF00] active:scale-[0.97] sm:w-auto sm:text-sm"
            >
              <span>REGISTER NOW // GOOGLE FORM</span>
              <ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                synthAudio.playGlitchBlip();
                onInvestigate();
              }}
              className="group inline-flex w-full items-center justify-center gap-2 border border-[#F1F1F1]/35 bg-[#0F100F] px-5 py-4 text-xs font-bold tracking-[0.16em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] active:scale-[0.97] sm:w-auto sm:text-sm cursor-pointer"
            >
              <span>[ INVESTIGATE THE SIGNAL ]</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <span className="w-full text-[11px] uppercase tracking-[0.16em] text-[#8A8F8A]">
              PKT_CHK: <span className="text-[#F1F1F1]">0x7F_LEAK</span> // DIRECT FORM ACCESS
            </span>
          </motion.div>
        </motion.div>

        {/* Right Cinematic CRT Meme Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div
            onClick={triggerImageGlitch}
            onMouseEnter={triggerImageGlitch}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerImageGlitch();
              }
            }}
            aria-label="Intercepted visual transmission — tap to pulse glitch"
            className="group relative mx-auto max-w-sm cursor-pointer border border-[#F1F1F1]/20 bg-[#0F100F] p-2.5 shadow-[0_0_50px_rgba(182,255,0,0.08)] transition hover:border-[#B6FF00]/65 lg:max-w-none"
          >
            {/* Frame Header HUD */}
            <div className="mb-2 flex items-center justify-between border-b border-[#F1F1F1]/10 pb-1.5 text-[10px] tracking-[0.18em] text-[#8A8F8A]">
              <span className="flex items-center gap-1.5 text-[#FF3030]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3030] animate-pulse" />
                REC // CAM_04
              </span>
              <span className="tabular-nums text-[#F1F1F1]/80">{liveTime}</span>
            </div>

            {/* Image Container with CRT distortion */}
            <div className="relative aspect-[5/6] overflow-hidden bg-[#080808]">
              {/* Corner target brackets */}
              <span className="pointer-events-none absolute top-2.5 left-2.5 z-30 h-4 w-4 border-t-2 border-l-2 border-[#B6FF00]" />
              <span className="pointer-events-none absolute top-2.5 right-2.5 z-30 h-4 w-4 border-t-2 border-r-2 border-[#B6FF00]" />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-30 h-4 w-4 border-b-2 border-l-2 border-[#B6FF00]" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-30 h-4 w-4 border-b-2 border-r-2 border-[#B6FF00]" />

              {/* Main Clean Reference Meme Image */}
              <picture>
                <source srcSet="/media/grout-hero.webp" type="image/webp" />
                <img
                  src="/media/grout-hero.jpg"
                  alt="Intercepted surveillance frame from CIPHER X transmission"
                  loading="eager"
                  decoding="async"
                  className={`animate-signal-jitter h-full w-full object-cover object-top transition duration-150 ${
                    frameGlitch
                      ? 'scale-[1.03] contrast-150 saturate-150 -translate-x-1'
                      : 'group-hover:contrast-125'
                  }`}
                />
              </picture>

              {/* RGB Chromatic Split Duplicate on Glitch Burst */}
              {frameGlitch && (
                <>
                  <img
                    src="/media/grout-hero.jpg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full translate-x-2 object-cover object-top opacity-45 mix-blend-screen hue-rotate-90"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/3 z-20 h-6 bg-[#B6FF00]/20 backdrop-blur-[1px]"
                  />
                </>
              )}

              {/* Rolling CRT tracking bar & subtle green phosphor tint */}
              <div
                aria-hidden="true"
                className="animate-crt-roll pointer-events-none absolute inset-x-0 top-0 z-20 h-12 bg-gradient-to-b from-transparent via-[#B6FF00]/12 to-transparent"
              />
              <div
                aria-hidden="true"
                className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/30"
              />

              {/* Bottom Intercept Stamp */}
              <div className="absolute inset-x-3 bottom-3 z-30 flex items-end justify-between gap-2">
                <div className="border border-[#B6FF00]/50 bg-[#080808]/90 px-2.5 py-1.5 backdrop-blur-sm">
                  <p className="text-[10px] tracking-[0.18em] text-[#B6FF00]">
                    SUBJECT: UNIDENTIFIED
                  </p>
                  <p className="text-[11px] font-semibold text-[#F1F1F1]">
                    PROTOCOL // GROUT_01
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 border border-[#FF3030]/50 bg-[#080808]/90 px-2 py-1 text-[10px] tracking-wider text-[#FF3030]">
                  <ShieldAlert className="h-3 w-3" />
                  CLASSIFIED
                </span>
              </div>
            </div>

            {/* Frame Footer Telemetry */}
            <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.15em] text-[#8A8F8A]">
              <span>TAP VISUAL TO DISTORT</span>
              <span className="text-[#B6FF00]">SIGNAL: 99%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
