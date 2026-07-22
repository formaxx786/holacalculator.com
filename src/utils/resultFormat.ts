export interface ParsedResultLine {
  kind: 'labelValue' | 'plain' | 'caption';
  label?: string;
  value: string;
  isPrimary: boolean;
}

/**
 * Parses a calculator's raw result string (lines separated by \n) into a
 * structured shape so the UI can render a real hierarchy instead of a single
 * pre-wrapped text blob:
 *
 *  - Line 1            -> primary (big) value, optionally "Label: Value"
 *  - "Label: Value"     -> secondary chip
 *  - "(free text)"      -> muted caption (e.g. "(Live exchange rate)")
 *  - anything else      -> plain secondary text
 */
export function parseResultText(text: string): ParsedResultLine[] {
  const rawLines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return rawLines.map((line, i) => {
    const isPrimary = i === 0;

    if (/^\(.*\)$/.test(line)) {
      return { kind: 'caption', value: line.slice(1, -1).trim(), isPrimary };
    }

    const idx = line.indexOf(':');
    if (idx > 0 && idx < line.length - 1) {
      return {
        kind: 'labelValue',
        label: line.slice(0, idx).trim(),
        value: line.slice(idx + 1).trim(),
        isPrimary,
      };
    }

    return { kind: 'plain', value: line, isPrimary };
  });
}

export const CATEGORY_ACCENT: Record<string, string> = {
  finance: 'text-blue-600 dark:text-blue-400',
  math: 'text-purple-600 dark:text-purple-400',
  health: 'text-emerald-600 dark:text-emerald-400',
  other: 'text-amber-600 dark:text-amber-400',
};