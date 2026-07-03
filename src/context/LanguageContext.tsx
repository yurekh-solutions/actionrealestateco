import { createContext, useContext, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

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
  const [isRTL, setIsRTL] = useState(true)

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = isRTL ? 'ar' : 'en'
  }, [isRTL])

  const toggleLanguage = () => {
    const newLang = isRTL ? 'en' : 'ar'
    i18n.changeLanguage(newLang)
    setIsRTL(!isRTL)
  }

  return (
    <LanguageContext.Provider value={{ isRTL, toggleLanguage, lang: isRTL ? 'ar' : 'en' }}>
      {children}
    </LanguageContext.Provider>
  )
}
