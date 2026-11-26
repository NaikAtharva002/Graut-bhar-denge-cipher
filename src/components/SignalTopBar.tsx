import { useState } from 'react';
import { Volume2, VolumeX, Terminal, Share2, ExternalLink } from 'lucide-react';
import { synthAudio } from '../utils/synthAudio';
import { GOOGLE_FORM_URL } from '../config/signalConfig';
import { CipherXLogo } from './CipherXLogo';

interface SignalTopBarProps {
  onJumpToTerminal: () => void;
  onQuickShare: () => void;
}

export function SignalTopBar({
  onJumpToTerminal,
  onQuickShare,
}: SignalTopBarProps) {
  const [soundOn, setSoundOn] = useState(false);

  const handleToggleAudio = () => {
    const next = synthAudio.toggle();
    setSoundOn(next);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#F1F1F1]/10 bg-[#080808]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF3030] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3030]" />
          </span>
          <CipherXLogo size="sm" />
          <span className="hidden md:inline-block border-l border-[#F1F1F1]/15 pl-2.5 text-[11px] tracking-[0.18em] text-[#8A8F8A]">
            NODE_STATUS: UNVERIFIED
          </span>
        </div>

        <nav
          aria-label="Signal controls"
          className="flex shrink-0 items-center gap-1 sm:gap-2"
        >
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-pressed={soundOn}
            className={`inline-flex items-center gap-1.5 border px-2 py-1.5 text-[11px] font-medium tracking-wider transition active:scale-[0.97] sm:px-2.5 cursor-pointer ${
              soundOn
                ? 'border-[#B6FF00]/70 bg-[#B6FF00]/10 text-[#B6FF00]'
                : 'border-[#F1F1F1]/15 bg-[#0F100F] text-[#8A8F8A] hover:border-[#F1F1F1]/35 hover:text-[#F1F1F1]'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {soundOn ? 'SFX: ON' : 'SFX: OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              synthAudio.playKeyTick();
              onJumpToTerminal();
            }}
            className="inline-flex items-center gap-1 border border-[#F1F1F1]/15 bg-[#0F100F] px-2 py-1.5 text-[11px] font-medium tracking-wider text-[#F1F1F1] transition hover:border-[#B6FF00]/60 hover:text-[#B6FF00] active:scale-[0.97] sm:gap-1.5 sm:px-2.5 cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-[#B6FF00]" />
            <span>CLI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              synthAudio.playKeyTick();
              onQuickShare();
            }}
            aria-label="Jump to share section"
            className="inline-flex items-center gap-1.5 border border-[#F1F1F1]/15 bg-[#0F100F] px-2 py-1.5 text-[11px] font-medium tracking-wider text-[#F1F1F1] transition hover:border-[#B6FF00]/60 hover:text-[#B6FF00] active:scale-[0.97] sm:px-2.5 cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">LEAK LINK</span>
          </button>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => synthAudio.playDecryptSuccess()}
            className="inline-flex items-center gap-1 border border-[#B6FF00] bg-[#B6FF00] px-2.5 py-1.5 text-[11px] font-extrabold tracking-wider text-[#080808] shadow-[0_0_16px_rgba(182,255,0,0.3)] transition hover:bg-[#080808] hover:text-[#B6FF00] active:scale-[0.97] sm:gap-1.5 sm:px-3"
          >
            <span className="sm:hidden">REGISTER</span>
            <span className="hidden sm:inline">GOOGLE FORM</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </nav>
      </div>
    </header>
  );
}
