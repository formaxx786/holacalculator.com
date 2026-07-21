import { ui, defaultLang, languages, type TranslationKey } from './ui';

export function getLangFromUrl(url: URL): keyof typeof ui {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: TranslationKey): string {
    return ui[lang][key] || ui[defaultLang][key] || key;
  };
}

export function getLocalizedPath(pathname: string, targetLang: keyof typeof ui): string {
  const segments = pathname.split('/').filter(Boolean);
  const currentLang = segments[0] in languages ? segments[0] : null;

  let cleanPathSegments = currentLang ? segments.slice(1) : segments;
  
  if (targetLang === defaultLang) {
    return '/' + cleanPathSegments.join('/') + (cleanPathSegments.length > 0 ? '/' : '');
  } else {
    return '/' + targetLang + '/' + cleanPathSegments.join('/') + (cleanPathSegments.length > 0 ? '/' : '');
  }
}
