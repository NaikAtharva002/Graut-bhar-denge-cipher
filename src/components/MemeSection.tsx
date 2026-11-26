import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, HelpCircle, Image as ImageIcon, Volume2, VolumeX } from 'lucide-react';
import { synthAudio } from '../utils/synthAudio';

export function MemeSection() {
  const [revealed, setRevealed] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [playVideo, setPlayVideo] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleConfusedClick = () => {
    synthAudio.playDecryptSuccess();
    setRevealed(true);
    setClickCount((c) => c + 1);
  };

  const handleToggleClip = () => {
    synthAudio.playGlitchBlip();
    setPlayVideo((prev) => !prev);
  };

  const handleToggleMute = () => {
    setVideoMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  return (
    <section
      id="grout-protocol"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="relative overflow-hidden border border-[#F1F1F1]/15 bg-[#0C0D0C]/95 p-5 sm:p-10">
        {/* Subtle grid accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(182,255,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(182,255,0,0.03)_1px,transparent_1px)] bg-[size:32px_32px]"
        />

        <div className="relative z-10 grid items-center gap-8 md:grid-cols-12 md:gap-10">
          {/* Central Uploaded Captioned Meme Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28 }}
            className="md:col-span-5"
          >
            <div className="mx-auto max-w-[330px] border border-[#B6FF00]/45 bg-[#080808] p-2.5 shadow-[0_0_45px_rgba(182,255,0,0.1)]">
              <div className="mb-2 flex items-center justify-between text-[10px] tracking-[0.18em] text-[#8A8F8A]">
                <span className="text-[#B6FF00]">EXHIBIT_A // VIRAL_NODE</span>
                <span className="text-[#FF3030]">[UNEXPLAINED]</span>
              </div>

              <div className="relative aspect-[4/5] overflow-hidden bg-[#050505]">
                {playVideo ? (
                  <video
                    ref={videoRef}
                    src="/media/grout-intercept.mp4"
                    autoPlay
                    loop
                    playsInline
                    muted={videoMuted}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <picture>
                    <source srcSet="/media/grout-meme.webp" type="image/webp" />
                    <img
                      src="/media/grout-meme.jpg"
                      alt="Grout bhar dege viral meme visual"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-200 hover:scale-[1.02] hover:contrast-125"
                    />
                  </picture>
                )}

                <div
                  aria-hidden="true"
                  className="crt-scanlines pointer-events-none absolute inset-0 opacity-45"
                />

                {/* Top corner overlay controls for raw intercept clip */}
                <div className="absolute right-2 bottom-2 left-2 z-20 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleToggleClip}
                    className="inline-flex items-center gap-1.5 border border-[#B6FF00]/70 bg-[#080808]/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#B6FF00] backdrop-blur-sm transition hover:bg-[#B6FF00] hover:text-[#080808] cursor-pointer"
                  >
                    {playVideo ? (
                      <>
                        <ImageIcon className="h-3 w-3" />
                        <span>SHOW STILL</span>
                      </>
                    ) : (
                      <>
                        <Film className="h-3 w-3" />
                        <span>PLAY INTERCEPT</span>
                      </>
                    )}
                  </button>

                  {playVideo && (
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={videoMuted ? 'Unmute clip' : 'Mute clip'}
                      className="inline-flex items-center gap-1 border border-[#F1F1F1]/30 bg-[#080808]/90 px-2 py-1 text-[10px] text-[#F1F1F1] hover:border-[#B6FF00] hover:text-[#B6FF00] cursor-pointer"
                    >
                      {videoMuted ? (
                        <VolumeX className="h-3 w-3" />
                      ) : (
                        <Volume2 className="h-3 w-3 text-[#B6FF00]" />
                      )}
                      <span>{videoMuted ? 'MUTED' : 'AUDIO'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.14em] text-[#8A8F8A]">
                <span>STATUS: SPREADING</span>
                <span>MEME_HASH: #99</span>
              </div>
            </div>
          </motion.div>

          {/* Viral Phrase + Deadpan Interaction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28, delay: 0.05 }}
            className="md:col-span-7"
          >
            <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-[#B6FF00]">
              [ INTERCEPTED CULTURAL ARTIFACT ]
            </p>

            <h2 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl">
              GRout BHAR DENGE
            </h2>

            <div className="mt-6 space-y-2 border-l-2 border-[#FF3030]/75 pl-4">
              <p className="text-lg font-medium text-[#F1F1F1] sm:text-2xl">
                Ek baat toh pakki hai...
              </p>
              <p className="text-lg font-bold text-[#B6FF00] sm:text-2xl">
                Is baar kuch alag hone wala hai.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleConfusedClick}
                className="inline-flex items-center gap-2 border border-[#F1F1F1]/35 bg-[#121412] px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] active:scale-[0.97] cursor-pointer"
              >
                <HelpCircle className="h-4 w-4 text-[#FF3030]" />
                <span>[ I DON&apos;T GET IT ]</span>
              </button>

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 border border-[#B6FF00]/50 bg-[#B6FF00]/10 p-4"
                  >
                    <p className="font-[var(--font-display)] text-base font-bold text-[#B6FF00] sm:text-lg">
                      Good. You&apos;re exactly where you need to be.
                    </p>
                    <p className="mt-1 text-[11px] tracking-[0.16em] text-[#8A8F8A]">
                      {clickCount > 1
                        ? `[ CONFUSION CONFIRMED x${clickCount} // STILL NOT EXPLAINING IT ]`
                        : '[ CONFUSION INDEX: 100% // PROTOCOL WORKING AS INTENDED ]'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
