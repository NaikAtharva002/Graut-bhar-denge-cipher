import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, CornerDownLeft, ExternalLink } from 'lucide-react';
import {
  GOOGLE_FORM_URL,
  QUICK_TERMINAL_COMMANDS,
  TERMINAL_BOOT_LINES,
} from '../config/signalConfig';
import { synthAudio } from '../utils/synthAudio';

interface TerminalLine {
  id: string;
  text: string;
  tone: 'boot' | 'input' | 'acid' | 'alert' | 'muted' | 'chalk';
  href?: string;
}

const KNOWN_COMMANDS = [
  'help',
  'cipher',
  'secret',
  'grout',
  'whoami',
  'enter',
  'ls',
  'clear',
  'status',
  'uxclub',
  'leak',
];

function createInitialLines(): TerminalLine[] {
  return TERMINAL_BOOT_LINES.map((text, index) => ({
    id: `boot-${index}`,
    text,
    tone: index === TERMINAL_BOOT_LINES.length - 1 ? 'acid' : 'boot',
  }));
}

export function InteractiveTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(createInitialLines);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newEntries: Omit<TerminalLine, 'id'>[]) => {
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setLines((prev) => [
      ...prev,
      ...newEntries.map((entry, idx) => ({
        ...entry,
        id: `${stamp}-${idx}`,
      })),
    ]);
  };

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    if (normalized === 'clear' || normalized === 'cls') {
      synthAudio.playKeyTick();
      setLines(createInitialLines());
      setInput('');
      return;
    }

    const commandEcho: Omit<TerminalLine, 'id'> = {
      text: `visitor@cipher-x:~$ ${trimmed}`,
      tone: 'input',
    };

    let responses: Omit<TerminalLine, 'id'>[] = [];

    switch (normalized) {
      case 'help':
        synthAudio.playDecryptSuccess();
        responses = [
          { text: 'AVAILABLE SIGNAL COMMANDS:', tone: 'acid' },
          {
            text: '  help    — list known probes',
            tone: 'chalk',
          },
          {
            text: '  cipher  — inspect signal proximity',
            tone: 'chalk',
          },
          {
            text: '  secret  — attempt restricted override',
            tone: 'chalk',
          },
          {
            text: '  grout   — check structural build status',
            tone: 'chalk',
          },
          {
            text: '  whoami  — trace current session node',
            tone: 'chalk',
          },
          {
            text: '  enter   — unlock external registration form',
            tone: 'chalk',
          },
          {
            text: '  ls      — list intercepted fragments',
            tone: 'chalk',
          },
          {
            text: '  clear   — reset console buffer',
            tone: 'chalk',
          },
          {
            text: '[HINT: NOT ALL COMMANDS ARE DOCUMENTED.]',
            tone: 'muted',
          },
        ];
        break;

      case 'grout':
        synthAudio.playDecryptSuccess();
        responses = [
          { text: 'CONSTRUCTION STATUS: 99% COMPLETE.', tone: 'acid' },
          {
            text: '[███████████████████░] 99% // PAR KIS CHEEZ MEIN?',
            tone: 'muted',
          },
        ];
        break;

      case 'secret':
        synthAudio.playAccessDenied();
        responses = [
          { text: 'ACCESS DENIED. NOT YET.', tone: 'alert' },
          {
            text: 'INCIDENT LOGGED // PATIENCE IS PART OF THE TEST.',
            tone: 'muted',
          },
        ];
        break;

      case 'cipher':
      case 'cipher x':
      case 'cipherx':
        synthAudio.playDecryptSuccess();
        responses = [
          { text: "YOU'RE GETTING CLOSER.", tone: 'acid' },
          {
            text: 'DECRYPTION KEY MISSING. CHECK BACK WHEN THE NOISE STOPS.',
            tone: 'muted',
          },
        ];
        break;

      case 'whoami':
        synthAudio.playKeyTick();
        responses = [
          {
            text: 'VISITOR_ID: #CURIOUS_NODE // CLEARANCE: LEVEL_0',
            tone: 'chalk',
          },
          {
            text: 'STATUS: YOU ARE NOT SUPPOSED TO BE HERE.',
            tone: 'alert',
          },
        ];
        break;

      case 'ls':
      case 'dir':
        synthAudio.playKeyTick();
        responses = [
          {
            text: 'FILE_001.corrupt   FILE_002.enc   FILE_003.classified   grout_cam04.raw',
            tone: 'chalk',
          },
        ];
        break;

      case 'status':
        synthAudio.playKeyTick();
        responses = [
          {
            text: 'SIGNAL: ACTIVE // LEAK VELOCITY: INCREASING // EXPLANATION: REDACTED',
            tone: 'acid',
          },
        ];
        break;

      case 'uxclub':
      case 'ux':
        synthAudio.playDecryptSuccess();
        responses = [
          {
            text: 'TRANSMISSION ORIGIN: UX CLUB // BROADCASTING UNDER COVER.',
            tone: 'acid',
          },
        ];
        break;

      case 'enter':
      case 'register':
      case 'form':
      case 'join':
      case 'access':
        synthAudio.playDecryptSuccess();
        responses = [
          {
            text: 'PORTAL UNLOCKED // DIRECT FORM UPLINK READY.',
            tone: 'acid',
          },
          {
            text: '[ CLICK TO OPEN CIPHER X FORM ↗ ]',
            tone: 'acid',
            href: GOOGLE_FORM_URL,
          },
        ];
        break;

      case 'leak':
      case 'date':
      case 'venue':
      case 'schedule':
      case 'sudo':
      case 'sudo su':
        synthAudio.playAccessDenied();
        responses = [
          {
            text: "NICE TRY. PROTOCOL FORBIDS PREMATURE DISCLOSURE. TYPE 'enter' IF YOU DARE.",
            tone: 'alert',
          },
        ];
        break;

      default:
        synthAudio.playAccessDenied();
        responses = [
          {
            text: `ERR_UNKNOWN_CMD: '${trimmed}' — NOT RECOGNIZED. TYPE 'help' OR KEEP PROBING.`,
            tone: 'alert',
          },
        ];
        break;
    }

    appendLines([commandEcho, ...responses]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = KNOWN_COMMANDS.find((cmd) =>
        cmd.startsWith(input.trim().toLowerCase())
      );
      if (match) {
        setInput(match);
      }
    }
  };

  const getToneClass = (tone: TerminalLine['tone']) => {
    switch (tone) {
      case 'acid':
        return 'text-[#B6FF00] font-semibold';
      case 'alert':
        return 'text-[#FF3030] font-semibold';
      case 'input':
        return 'text-[#F1F1F1]/75';
      case 'muted':
        return 'text-[#8A8F8A]';
      case 'boot':
      case 'chalk':
        return 'text-[#F1F1F1]';
    }
  };

  return (
    <section
      id="cipher-terminal"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.26 }}
        className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#B6FF00]">
            [ SECURE_SHELL // INTERACTIVE PROBE ]
          </p>
          <h2 className="font-[var(--font-display)] text-3xl font-extrabold uppercase tracking-tight text-[#F1F1F1] sm:text-4xl">
            QUERY THE SIGNAL.
          </h2>
        </div>
        <span className="text-xs tracking-[0.14em] text-[#8A8F8A]">
          TYPE A COMMAND OR TAP A PAYLOAD BELOW
        </span>
      </motion.div>

      {/* Terminal Window */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.28 }}
        onClick={() => inputRef.current?.focus()}
        className="overflow-hidden border border-[#B6FF00]/35 bg-[#0A0B0A] shadow-[0_0_50px_rgba(182,255,0,0.07)]"
      >
        {/* Terminal Chrome Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#F1F1F1]/10 bg-[#111311] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF3030]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F1F1F1]/30" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#B6FF00]" />
            <span className="ml-1.5 flex min-w-0 items-center gap-1.5 truncate text-[11px] tracking-[0.12em] text-[#8A8F8A] sm:ml-2 sm:tracking-[0.16em]">
              <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#B6FF00]" />
              <span className="truncate">CIPHER_X://tty0</span>
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap text-[10px] tracking-[0.14em] text-[#B6FF00] sm:tracking-[0.18em]">
            <span className="sm:hidden">ENC: ACTIVE</span>
            <span className="hidden sm:inline">ENCRYPTION: ACTIVE</span>
          </span>
        </div>

        {/* Scrollable Terminal Log */}
        <div
          ref={outputRef}
          className="terminal-scroll h-72 overflow-y-auto p-4 font-[var(--font-mono)] text-xs leading-6 sm:h-80 sm:p-6 sm:text-sm sm:leading-7"
        >
          {lines.map((line) => (
            <div
              key={line.id}
              className={`break-words whitespace-pre-wrap ${getToneClass(
                line.tone
              )}`}
            >
              {line.href ? (
                <a
                  href={line.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    synthAudio.playDecryptSuccess();
                  }}
                  className="mt-1 inline-flex items-center gap-1.5 border border-[#B6FF00] bg-[#B6FF00]/15 px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#B6FF00] transition hover:bg-[#B6FF00] hover:text-[#080808]"
                >
                  <span>{line.text}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>

        {/* Quick Command Pills for Mobile & Rapid Exploration */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#F1F1F1]/10 bg-[#0D0E0D] px-4 py-2.5 sm:px-6">
          <span className="text-[10px] tracking-[0.16em] text-[#8A8F8A]">
            PROBES:
          </span>
          {QUICK_TERMINAL_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
              }}
              className="border border-[#F1F1F1]/15 bg-[#141614] px-2.5 py-1 text-[11px] font-medium text-[#B6FF00] transition hover:border-[#B6FF00] hover:bg-[#B6FF00] hover:text-[#080808] active:scale-[0.96] cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Live Command Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[#F1F1F1]/15 bg-[#080808] px-4 py-3 sm:px-6"
        >
          <label
            htmlFor="cipher-cli-input"
            className="shrink-0 text-xs font-semibold text-[#B6FF00] sm:text-sm"
          >
            &gt;
          </label>
          <input
            id="cipher-cli-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type command (help, grout, cipher)..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="w-full bg-transparent text-xs text-[#F1F1F1] placeholder-[#8A8F8A]/65 outline-none sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Execute command"
            className="inline-flex shrink-0 items-center gap-1 border border-[#B6FF00]/50 bg-[#B6FF00]/10 px-2.5 py-1 text-[11px] font-semibold text-[#B6FF00] transition hover:bg-[#B6FF00] hover:text-[#080808] cursor-pointer"
          >
            <span>RUN</span>
            <CornerDownLeft className="h-3 w-3" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
