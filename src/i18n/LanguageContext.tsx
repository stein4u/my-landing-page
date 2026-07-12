import { useMemo, useState, type ReactNode } from 'react'
import type { Locale } from '../content/types'
import { LanguageContext } from './language-context'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')
  const value = useMemo(() => ({ locale, setLocale }), [locale])
  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}
