import { useEffect, useState } from 'react'
import { LangContext } from '../../hooks/useLang'

// Menyimpan bahasa yang dipilih dan membagikannya ke semua komponen
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (localStorage.getItem('lang') === 'id' ? 'id' : 'en'))

  // Ingat pilihan pengunjung, dan beri tahu browser bahasa halamannya
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = {
    lang,
    toggle: () => setLang(lang === 'en' ? 'id' : 'en'),
    t: (en, id) => (lang === 'id' ? id : en),
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
