export type Locale = 'en' | 'ko'

export type LocalizedString = {
  en: string
  ko?: string
}

export function pickLocale(value: LocalizedString, locale: Locale): string {
  if (locale === 'ko' && value.ko) return value.ko
  return value.en
}
