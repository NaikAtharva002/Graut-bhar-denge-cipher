import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FileWarning, Lock, ShieldAlert, RefreshCw, Eye, ExternalLink } from 'lucide-react';
import {
  CLASSIFIED_FILES,
  GOOGLE_FORM_URL,
  type ClassifiedFile,
} from '../config/signalConfig';
import { synthAudio } from '../utils/synthAudio';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*!?█▓░';

function scrambleString(target: string, progress: number): string {
  return target
    .split('')
    .map((char, idx) => {
      if (char === ' ') return ' ';
      if (idx < target.length * progress) return char;
      return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    })
    .join('');
}

export function ClassifiedFilesSection() {
  const [selectedId, setSelectedId] = useState<ClassifiedFile['id'] | null>(null);
  const [accessedIds, setAccessedIds] = useState<Set<ClassifiedFile['id']>>(
    () => new Set()
  );
  const [decoding, setDecoding] = useState(false);
  const [scrambledBody, setScrambledBody] = useState('');
  const scrambleTimerRef = useRef<number | null>(null);

  const selectedFile =
    CLASSIFIED_FILES.find((file) => file.id === selectedId) ?? null;

  const startScramble = (targetMessage: string) => {
    if (scrambleTimerRef.current !== null) {
      window.clearInterval(scrambleTimerRef.current);
      scrambleTimerRef.current = null;
    }

    setDecoding(true);
    setScrambledBody(scrambleString(targetMessage, 0.15));
    let step = 1;
    const totalSteps = 8;

    scrambleTimerRef.current = window.setInterval(() => {
      step += 1;
      setScrambledBody(scrambleString(targetMessage, step / totalSteps));
      if (step >= totalSteps) {
        if (scrambleTimerRef.current !== null) {
          window.clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
        setScrambledBody(targetMessage);
        setDecoding(false);
      }
    }, 30);
  };

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current !== null) {
        window.clearInterval(scrambleTimerRef.current);
      }
    };
  }, []);

  const handleOpenFile = (file: ClassifiedFile) => {
    if (file.status === 'CLASSIFIED') {
      synthAudio.playAccessDenied();
    } else {
      synthAudio.playDecryptSuccess();
    }

    setSelectedId(file.id);
    setAccessedIds((prev) => {
      const next = new Set(prev);
      next.add(file.id);
      return next;
    });
    startScramble(file.message);
  };

  const reRunDecode = () => {
    if (!selectedFile) return;
    synthAudio.playGlitchBlip();
    startScramble(selectedFile.message);
  };

  const getStatusBadgeStyle = (status: ClassifiedFile['status']) => {
    switch (status) {
      case 'CORRUPTED':
        return 'border-[#FF3030]/60 bg-[#FF3030]/15 text-[#FF3030]';
      case 'ENCRYPTED':
        return 'border-[#B6FF00]/60 bg-[#B6FF00]/12 text-[#B6FF00]';
      case 'CLASSIFIED':
        return 'border-[#FF3030]/45 bg-[#1B0D0D] text-[#FF3030]';
    }
  };

  const getStatusIcon = (status: ClassifiedFile['status']) => {
    switch (status) {
      case 'CORRUPTED':
        return <FileWarning className="h-4 w-4 text-[#FF3030]" />;
      case 'ENCRYPTED':
        return <Lock className="h-4 w-4 text-[#B6FF00]" />;
      case 'CLASSIFIED':
        return <ShieldAlert className="h-4 w-4 text-[#FF3030]" />;
    }
  };

  return (
    <section
      id="classified-files"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.26 }}
        className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#FF3030]">
            [ RESTRICTED DIRECTORY // LEAKED FRAGMENTS ]
          </p>
          <h2 className="font-[var(--font-display)] text-3xl font-extrabold uppercase tracking-tight text-[#F1F1F1] sm:text-5xl">
            YOU WEREN&apos;T SUPPOSED TO FIND THIS.
          </h2>
        </div>

        <div className="inline-flex w-fit items-center gap-2 border border-[#F1F1F1]/15 bg-[#0F100F] px-3 py-1.5 text-[11px] tracking-[0.16em] text-[#8A8F8A]">
          <Eye className="h-3.5 w-3.5 text-[#B6FF00]" />
          <span>
            FILES PROBED:{' '}
            <strong className="text-[#F1F1F1]">{accessedIds.size}/3</strong>
          </span>
        </div>
      </motion.div>

      {/* 3 Clickable File Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {CLASSIFIED_FILES.map((file, idx) => {
          const isSelected = selectedId === file.id;
          const wasOpened = accessedIds.has(file.id);

          return (
            <motion.button
              key={file.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: idx * 0.04, duration: 0.24 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleOpenFile(file)}
              aria-expanded={isSelected}
              className={`group relative flex scroll-mt-24 flex-col justify-between border p-5 text-left transition cursor-pointer ${
                isSelected
                  ? 'border-[#B6FF00] bg-[#141712] shadow-[0_0_30px_rgba(182,255,0,0.12)]'
                  : 'border-[#F1F1F1]/15 bg-[#0F100F]/90 hover:border-[#B6FF00]/55 hover:bg-[#131513]'
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8A8F8A]">
                    {getStatusIcon(file.status)}
                    {file.checksum}
                  </span>

                  <span
                    className={`border px-2 py-0.5 text-[10px] font-bold tracking-[0.16em] ${getStatusBadgeStyle(
                      file.status
                    )}`}
                  >
                    Status: {file.status}
                  </span>
                </div>

                <h3 className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#F1F1F1] sm:text-xl">
                  {file.code} — {file.title}
                </h3>
                <p className="mt-1.5 text-xs tracking-wider text-[#8A8F8A]">
                  {file.size}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F1F1F1]/10 pt-3 text-[11px] tracking-[0.16em]">
                <span
                  className={
                    isSelected
                      ? 'font-semibold text-[#B6FF00]'
                      : 'text-[#F1F1F1]/75 group-hover:text-[#B6FF00]'
                  }
                >
                  {isSelected
                    ? '[ ACTIVE STREAM ]'
                    : wasOpened
                    ? '[ RE-OPEN RECORD ]'
                    : '[ CLICK TO DECRYPT ]'}
                </span>
                <span className="text-[#8A8F8A] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Decrypted Dossier Output Panel */}
      {selectedFile ? (
        <motion.div
          key={selectedFile.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 border border-[#B6FF00]/45 bg-[#0C0D0C] p-5 shadow-[0_0_40px_rgba(0,0,0,0.6)] sm:p-7"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F1F1]/10 pb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[#B6FF00] px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#080808]">
                {selectedFile.code}
              </span>
              <span className="text-xs font-semibold tracking-[0.14em] text-[#FF3030]">
                {selectedFile.crypticHeadline}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#8A8F8A]">
                {selectedFile.interceptTime}
              </span>
              <button
                type="button"
                onClick={reRunDecode}
                className="inline-flex items-center gap-1.5 border border-[#F1F1F1]/20 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#F1F1F1] transition hover:border-[#B6FF00] hover:text-[#B6FF00] cursor-pointer"
              >
                <RefreshCw
                  className={`h-3 w-3 ${decoding ? 'animate-spin' : ''}`}
                />
                SCRAMBLE
              </button>
            </div>
          </div>

          <p className="font-[var(--font-mono)] text-sm leading-relaxed text-[#F1F1F1] sm:text-base">
            {scrambledBody || selectedFile.message}
          </p>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#F1F1F1]/10 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between">
            <code className="bg-[#151815] px-2.5 py-1 text-[#B6FF00]">
              {selectedFile.redactedLine}
            </code>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] tracking-[0.14em] text-[#FF3030]">
                {selectedFile.footnote}
              </span>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => synthAudio.playDecryptSuccess()}
                className="inline-flex items-center gap-1.5 border border-[#B6FF00]/65 bg-[#B6FF00]/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#B6FF00] transition hover:bg-[#B6FF00] hover:text-[#080808]"
              >
                <span>OPEN ACCESS FORM</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="mt-6 border border-dashed border-[#F1F1F1]/15 bg-[#0B0C0B]/60 p-4 text-center text-xs tracking-[0.16em] text-[#8A8F8A]">
          [ SELECT ANY FILE ABOVE TO FORCE PARTIAL DECRYPTION ]
        </div>
      )}

      {accessedIds.size === CLASSIFIED_FILES.length && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-right text-[11px] tracking-[0.18em] text-[#B6FF00]"
        >
          [ 3/3 RECORDS ACCESSED — TRACE LOGGED. SCROLL DEEPER. ]
        </motion.p>
      )}
    </section>
  );
}
