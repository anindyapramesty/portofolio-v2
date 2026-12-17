import { useSyncExternalStore } from 'react'

// true saat kolase disusun ke bawah (tablet & HP). Angkanya sama dengan di About.css
const query = '(max-width: 900px)'

function subscribe(callback) {
  const media = window.matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

export default function useIsStacked() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}