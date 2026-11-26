import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Radio, Share2, Sparkles } from 'lucide-react';
import { EVENT_DATE_ISO, GOOGLE_FORM_URL, SHARE_PAYLOAD } from '../config/signalConfig';
import { CipherXLogo } from './CipherXLogo';
import { synthAudio } from '../utils/synthAudio';

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft | null {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) return null;

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', expired: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    expired: false,
  };
}

export function FinalTeaserSection() {
  const [countdown, setCountdown] = useState<TimeLeft | null>(() =>
    EVENT_DATE_ISO ? computeTimeLeft(EVENT_DATE_ISO) : null
  );
  const [curiousLocked, setCuriousLocked] = useState(false);
  const [nodeBadge] = useState(
    () => `CX-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!EVENT_DATE_ISO) return;
    const id = window.setInterval(() => {
      setCountdown(computeTimeLeft(EVENT_DATE_ISO!));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://cipher-x.local';

  const handleStayCurious = () => {
    synthAudio.playDecryptSuccess();
    setCuriousLocked((prev) => !prev);
  };

  const handleNativeShare = async () => {
    synthAudio.playKeyTick();
    if (navigator.share) {
      try {
        await navigator.share({
          title: SHARE_PAYLOAD.title,
          text: SHARE_PAYLOAD.text,
          url: currentUrl,
        });
        return;
      } catch {
        // User dismissed or share unavailable; copy fallback below
      }
    }
    await handleCopyLink();
  };

  const handleCopyLink = async () => {
    synthAudio.playDecryptSuccess();
    try {
      await navigator.clipboard.writeText(`${SHARE_PAYLOAD.text} ${currentUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${SHARE_PAYLOAD.text} ${currentUrl}`
  )}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${SHARE_PAYLOAD.text}`
  )}&url=${encodeURIComponent(currentUrl)}&hashtags=${SHARE_PAYLOAD.hashtags.join(',')}`;

  return (
    <section
      id="signal-final"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden border border-[#B6FF00]/35 bg-gradient-to-b from-[#10120F] via-[#0A0B0A] to-[#080808] px-5 py-12 text-center shadow-[0_0_70px_rgba(182,255,0,0.08)] sm:px-10 sm:py-16"
      >
        <div className="mb-4 inline-flex items-center gap-2 border border-[#FF3030]/45 bg-[#FF3030]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#FF3030]">
          <Radio className="h-3.5 w-3.5 animate-pulse" />
          <span>FINAL BROADCAST // DO NOT DISMISS</span>
        </div>

        <h2 className="font-[var(--font-display)] text-4xl font-extrabold uppercase tracking-tight text-[#F1F1F1] sm:text-6xl">
          THE SIGNAL IS REAL.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm text-[#8A8F8A] sm:text-base">
          Some things are better experienced than explained.
        </p>

        {/* Brand Lockup + Coming Soon */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <CipherXLogo size="lg" />
          <div className="inline-flex items-center gap-2 border border-[#B6FF00]/60 bg-[#B6FF00]/10 px-4 py-1.5 text-xs font-bold tracking-[0.28em] text-[#B6FF00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00] animate-ping" />
            <span>COMING SOON</span>
          </div>
        </div>

        {/* Subtle Countdown (Only when EVENT_DATE_ISO is configured) */}
        {countdown && !countdown.expired && (
          <div className="mx-auto mt-8 max-w-md border border-[#F1F1F1]/12 bg-[#080808]/85 px-4 py-3">
            <p className="mb-2 text-[10px] tracking-[0.22em] text-[#8A8F8A]">
              SIGNAL LOCK // T-MINUS
            </p>
            <div className="grid grid-cols-4 gap-2 font-[var(--font-mono)] tabular-nums">
              {[
                { label: 'D', value: countdown.days },
                { label: 'H', value: countdown.hours },
                { label: 'M', value: countdown.minutes },
                { label: 'S', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="border border-[#F1F1F1]/10 bg-[#0F100F] py-2"
                >
                  <span className="text-xl font-bold text-[#F1F1F1] sm:text-2xl">
                    {unit.value}
                  </span>
                  <span className="ml-0.5 text-[10px] text-[#B6FF00]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Primary CTA */}
        <div className="mt-9 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => synthAudio.playDecryptSuccess()}
              className="inline-flex items-center gap-2 border-2 border-[#B6FF00] bg-[#B6FF00] px-7 py-3.5 text-xs font-extrabold tracking-[0.18em] text-[#080808] shadow-[0_0_28px_rgba(182,255,0,0.38)] transition hover:bg-[#080808] hover:text-[#B6FF00] active:scale-[0.97] sm:text-sm"
            >
              <span>REGISTER NOW // GOOGLE FORM</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleStayCurious}
              className="inline-flex items-center gap-2 border border-[#F1F1F1]/30 bg-[#121412] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] active:scale-[0.97] sm:text-sm cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[#B6FF00]" />
              <span>[ STAY CURIOUS ]</span>
            </button>
          </div>

          <AnimatePresence>
            {curiousLocked && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="max-w-md border border-[#B6FF00]/50 bg-[#121610] px-4 py-3 text-xs leading-relaxed text-[#F1F1F1]"
              >
                <span className="font-bold text-[#B6FF00]">
                  NODE {nodeBadge} MARKED.
                </span>{' '}
                Watch your group chats — or{' '}
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#B6FF00] underline underline-offset-4 hover:text-[#F1F1F1]"
                >
                  lock your spot on the form directly
                </a>
                .
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Social Share Strip */}
        <div className="mt-10 border-t border-[#F1F1F1]/10 pt-7">
          <p className="mb-3 text-[10px] tracking-[0.22em] text-[#8A8F8A]">
            SPREAD THE GLITCH // SEND TO THE GROUP CHAT
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 border border-[#F1F1F1]/25 bg-[#121412] px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] active:scale-[0.97] cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 text-[#B6FF00]" />
              <span>SHARE SIGNAL</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => synthAudio.playKeyTick()}
              className="inline-flex items-center gap-1.5 border border-[#B6FF00]/45 bg-[#B6FF00]/10 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#B6FF00] transition hover:bg-[#B6FF00] hover:text-[#080808] active:scale-[0.97]"
            >
              <span>WHATSAPP</span>
            </a>

            <a
              href={xShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => synthAudio.playKeyTick()}
              className="inline-flex items-center gap-1.5 border border-[#F1F1F1]/25 bg-[#121412] px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F1F1F1] transition hover:border-[#F1F1F1] active:scale-[0.97]"
            >
              <span>POST ON X</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 border border-[#F1F1F1]/25 bg-[#121412] px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] active:scale-[0.97] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B6FF00]" />
                  <span className="text-[#B6FF00]">LINK COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>COPY LINK</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
