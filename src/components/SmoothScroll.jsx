import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Scroll halus seperti website Framer.
// Sekaligus menggantikan ScrollToTop: kembali ke atas setiap pindah halaman.
export default function SmoothScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Hormati pengaturan "kurangi animasi" di perangkat pengguna
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true })
    window.lenis = lenis

    return () => {
      lenis.destroy()
      window.lenis = null
    }
  }, [])

  useEffect(() => {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname])

  return null
}