import { createContext, type Dispatch, type SetStateAction } from 'react'
import type { Locale } from '../content/types'

export type LanguageContextValue = {
  locale: Locale
  setLocale: Dispatch<SetStateAction<Locale>>
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
