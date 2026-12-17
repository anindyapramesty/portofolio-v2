import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Navbar from './Navbar'
import Footer from './Footer'
import SmoothScroll from './SmoothScroll'
import CursorFollower from './CursorFollower'

export default function Layout() {
  return (
    // reducedMotion="user": animasi dimatikan kalau pengguna memilih "kurangi animasi"
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CursorFollower />
    </MotionConfig>
  )
}