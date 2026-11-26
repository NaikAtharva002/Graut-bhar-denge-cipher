import { motion } from 'framer-motion';

interface CipherXLogoProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function CipherXLogo({ size = 'lg', className = '' }: CipherXLogoProps) {
  const isLarge = size === 'lg';

  return (
    <motion.div
      initial={{ opacity: 0.92 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.18 }}
      className={`inline-flex items-center select-none ${
        isLarge ? 'gap-2 sm:gap-3' : 'gap-1.5'
      } ${className}`}
      aria-label="CIPHER X"
    >
      <span
        className={`font-[var(--font-pixel)] tracking-[0.06em] text-[#F1F1F1] ${
          isLarge
            ? 'text-4xl sm:text-6xl md:text-7xl leading-none'
            : 'text-base sm:text-lg leading-none'
        }`}
      >
        CIPHER
      </span>

      <svg
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className={
          isLarge
            ? 'h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 -ml-1 drop-shadow-[0_0_16px_rgba(182,255,0,0.45)]'
            : 'h-5 w-5 -ml-0.5 drop-shadow-[0_0_8px_rgba(182,255,0,0.45)]'
        }
      >
        {/* Subtle electric red glitch offset */}
        <path
          d="M14 10L76 78M74 10L12 78"
          stroke="#FF3030"
          strokeOpacity="0.45"
          strokeWidth="9"
          strokeLinecap="square"
          transform="translate(2, -1)"
        />
        {/* Primary slashed neon green X */}
        <path
          d="M12 10L44 44L76 10L64 10L44 33L24 10H12Z"
          fill="#B6FF00"
        />
        <path
          d="M10 78L44 42L78 78H64L44 55L24 78H10Z"
          fill="#B6FF00"
        />
        {/* Slash cut across center */}
        <path
          d="M6 52L82 34L80 39L8 57L6 52Z"
          fill="#080808"
        />
        <path
          d="M7 51L83 33"
          stroke="#B6FF00"
          strokeWidth="2.5"
        />
      </svg>
    </motion.div>
  );
}
