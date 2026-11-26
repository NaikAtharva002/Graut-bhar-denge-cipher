export interface ClassifiedFile {
  id: 'file_001' | 'file_002' | 'file_003';
  code: string;
  title: string;
  status: 'CORRUPTED' | 'ENCRYPTED' | 'CLASSIFIED';
  accent: 'alert' | 'acid' | 'redacted';
  checksum: string;
  size: string;
  interceptTime: string;
  crypticHeadline: string;
  message: string;
  redactedLine: string;
  footnote: string;
}

/**
 * Configured event timestamp from the campaign brief (06 Dec 2026, 03:45 PM IST).
 * Kept silent in visible copy to preserve mystery; only drives the subtle T-minus lock.
 * Set to null to hide the countdown completely.
 */
export const EVENT_DATE_ISO: string | null = '2026-12-06T15:45:00+05:30';

/**
 * Direct Google Form URL (clean public viewform link without sign-in redirect wrapper).
 */
export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeS2BqWeKOg_s2dUP38rZaLgHJZL2GW1rT8PRS0ZDaTzRAX_Q/viewform?usp=header';

export const CLASSIFIED_FILES: ClassifiedFile[] = [
  {
    id: 'file_001',
    code: 'FILE_001',
    title: 'THE BEGINNING',
    status: 'CORRUPTED',
    accent: 'alert',
    checksum: 'ERR_0x4F9A',
    size: '14.8 KB [BROKEN]',
    interceptTime: '03:17:04 UTC',
    crypticHeadline: 'ORIGIN TRACE: UNVERIFIED CAMPUS NODE',
    message:
      'A damaged packet surfaced at 3:17 AM. No banner. No explanation. Just a single unredacted audio fragment repeating four words: "Grout bhar denge."',
    redactedLine: 'SOURCE_TAG: ██████████ // CLEARANCE: ZERO',
    footnote: 'DATA RECOVERY HALTED AT 26% — REMAINDER OVERWRITTEN BY STATIC',
  },
  {
    id: 'file_002',
    code: 'FILE_002',
    title: 'THE SIGNAL',
    status: 'ENCRYPTED',
    accent: 'acid',
    checksum: 'SHA_0xC1PH3R',
    size: '88.2 KB [LOCKED]',
    interceptTime: '11:42:59 UTC',
    crypticHeadline: 'ANOMALY DETECTED ACROSS GROUP CHATS',
    message:
      'Nobody knows who started forwarding it. Half the campus thinks it is a meme. The other half noticed the signal is getting louder every 24 hours.',
    redactedLine: 'PAYLOAD_HASH: 99% COMPLETE // TARGET: ██████',
    footnote: 'IF YOU ARE READING THIS, SOMEONE ALREADY SHARED THE LINK WITH YOU',
  },
  {
    id: 'file_003',
    code: 'FILE_003',
    title: 'THE TRUTH',
    status: 'CLASSIFIED',
    accent: 'redacted',
    checksum: 'REDACT_0x00X',
    size: '???.? KB [SEALED]',
    interceptTime: '??:??:?? UTC',
    crypticHeadline: 'UNAUTHORIZED ACCESS ATTEMPT LOGGED',
    message:
      'Stop looking for a brochure. There is no syllabus, no mercy, and nothing is handed out for free. If you wait for someone to explain it, you are already too late.',
    redactedLine: 'PROJECT: CIPHER X // PROTOCOL: ████████████',
    footnote: 'CLEARANCE DENIED — RETURN TO SURFACE TRANSMISSION',
  },
];

export const TERMINAL_BOOT_LINES = [
  '> Initializing CIPHER_X...',
  '> Establishing secure connection...',
  '> Analysing incoming transmission...',
  '> Something is coming...',
];

export const QUICK_TERMINAL_COMMANDS = [
  'help',
  'cipher',
  'secret',
  'grout',
  'whoami',
  'enter',
] as const;

export const SHARE_PAYLOAD = {
  title: 'CIPHER X // TRANSMISSION RECEIVED',
  text: 'GRout BHAR DENGE. Par kis cheez mein? 👀 Something weird just dropped. Nobody is telling us what CIPHER X is:',
  hashtags: ['CIPHERX', 'GroutBharDenge'],
};
