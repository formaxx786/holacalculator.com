/**
 * Real-time URL State Synchronization Helper for Zero-Click Calculators
 */

export function getUrlParams<T extends Record<string, string | number>>(defaults: T): T {
  if (typeof window === 'undefined') return defaults;
  
  const searchParams = new URLSearchParams(window.location.search);
  const result: Record<string, any> = { ...defaults };

  for (const key of Object.keys(defaults)) {
    if (searchParams.has(key)) {
      const rawValue = searchParams.get(key);
      const defaultVal = defaults[key];

      if (typeof defaultVal === 'number') {
        const parsed = Number(rawValue);
        if (!isNaN(parsed)) {
          result[key] = parsed;
        }
      } else {
        if (rawValue !== null) {
          result[key] = rawValue;
        }
      }
    }
  }

  return result as T;
}

export function updateUrlParams(params: Record<string, string | number>): void {
  if (typeof window === 'undefined') return;

  const url = new URL(window.location.href);
  
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  window.history.replaceState({}, '', url.toString());
}

export async function copyShareLink(): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  try {
    await navigator.clipboard.writeText(window.location.href);
    return true;
  } catch (e) {
    // Fallback if Clipboard API is blocked
    const input = document.createElement('input');
    input.value = window.location.href;
    document.body.appendChild(input);
    input.select();
    const success = document.execCommand('copy');
    document.body.removeChild(input);
    return success;
  }
}
