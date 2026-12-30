import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Navbar from './Navbar'
import Footer from './Footer'
import SmoothScroll from './SmoothScroll'
import CursorFollower from './CursorFollower'
import useLang from '../../hooks/useLang'

export default function Layout() {
  const { lang } = useLang()

  return (
    // reducedMotion="user": animasi dimatikan kalau pengguna memilih "kurangi animasi"
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Navbar />
      {/* key={lang}: isi halaman dibuat ulang saat bahasa diganti, jadi semua animasi teksnya benar */}
      <main key={lang}>
        <Outlet />
      </main>
      <Footer key={`footer-${lang}`} />
      <CursorFollower />
    </MotionConfig>
  )
}