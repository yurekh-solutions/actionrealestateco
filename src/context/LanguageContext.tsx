import { createContext, useContext, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { enableAutoTranslate, disableAutoTranslate } from '../i18n/autoTranslate'

interface LanguageContextType {
  isRTL: boolean
  toggleLanguage: () => void
  lang: string
}

const LanguageContext = createContext<LanguageContextType>({
  isRTL: true,
  toggleLanguage: () => {},
  lang: 'ar',
})

export const useLanguage = () => useContext(LanguageContext)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation()
  const [isRTL, setIsRTL] = useState(() => localStorage.getItem('arec_lang') !== 'en')

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = isRTL ? 'ar' : 'en'
    if (isRTL) {
      disableAutoTranslate()
    } else {
      // let React finish rendering before walking the DOM
      requestAnimationFrame(() => enableAutoTranslate())
    }
  }, [isRTL])

  useEffect(() => {
    if (localStorage.getItem('arec_lang') === 'en') i18n.changeLanguage('en')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar'
    i18n.changeLanguage(newLang)
    localStorage.setItem('arec_lang', newLang)
    setIsRTL(!isRTL)
  }

  return (
    <LanguageContext.Provider value={{ isRTL, toggleLanguage, lang: isRTL ? 'ar' : 'en' }}>
      {children}
    </LanguageContext.Provider>
  )
}
