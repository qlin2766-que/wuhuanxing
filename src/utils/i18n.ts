import { Converter } from 'opencc-js/cn2t';
import { AppLanguage } from '../types';

const cnToTwConverter = Converter({ from: 'cn', to: 'tw' });
const traditionalCache = new Map<string, string>();

/**
 * Convert Simplified Chinese text into Traditional Chinese (zh-TW) using phrase-aware OpenCC
 * with an in-memory cache so typewriter animations and re-renders stay instant.
 */
export function toTraditional(text: string): string {
  if (!text) return text;
  const cached = traditionalCache.get(text);
  if (cached !== undefined) {
    return cached;
  }
  const converted = cnToTwConverter(text);
  traditionalCache.set(text, converted);
  return converted;
}

/**
 * Select localized string for the active application language.
 */
export function selectText(
  language: AppLanguage,
  cn: string,
  en?: string,
  tw?: string
): string {
  if (language === 'en') {
    return en ?? cn;
  }
  if (language === 'zh-TW') {
    return tw ?? toTraditional(cn);
  }
  return cn;
}

/**
 * Select localized array of strings for the active application language.
 */
export function selectList(
  language: AppLanguage,
  cnList: string[],
  enList?: string[],
  twList?: string[]
): string[] {
  if (language === 'en') {
    return enList ?? cnList;
  }
  if (language === 'zh-TW') {
    return twList ?? cnList.map((item) => toTraditional(item));
  }
  return cnList;
}
