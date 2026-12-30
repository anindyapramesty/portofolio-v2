import { createContext, useContext } from 'react'

export const LangContext = createContext(null)

// Cara pakai di komponen:
//   const { t } = useLang()
//   t('About', 'Tentang')  -> 'About' saat mode EN, 'Tentang' saat mode ID
export default function useLang() {
  return useContext(LangContext)
}
