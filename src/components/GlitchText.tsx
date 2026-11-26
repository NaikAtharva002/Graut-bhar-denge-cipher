import { useState } from 'react';
import { synthAudio } from '../utils/synthAudio';

interface GlitchTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'span';
  className?: string;
}

export function GlitchText({
  text,
  as: Tag = 'h1',
  className = '',
}: GlitchTextProps) {
  const [burst, setBurst] = useState(false);

  const triggerBurst = () => {
    setBurst(true);
    synthAudio.playGlitchBlip();
    window.setTimeout(() => setBurst(false), 320);
  };

  return (
    <Tag
      onMouseEnter={triggerBurst}
      onClick={triggerBurst}
      className={`relative inline-block cursor-default select-none ${className}`}
    >
      <span className="relative z-10 block">{text}</span>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 text-[#B6FF00] mix-blend-screen transition-transform duration-75 ${
          burst ? '-translate-x-1.5 translate-y-0.5 opacity-90' : 'glitch-layer-acid opacity-85'
        }`}
      >
        {text}
      </span>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 text-[#FF3030] mix-blend-screen transition-transform duration-75 ${
          burst ? 'translate-x-1.5 -translate-y-0.5 opacity-90' : 'glitch-layer-alert opacity-85'
        }`}
      >
        {text}
      </span>
    </Tag>
  );
}
