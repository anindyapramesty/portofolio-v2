import { motion, useMotionTemplate, useSpring } from 'motion/react'

const soft = { stiffness: 220, damping: 26 }

// Judul "Work": huruf muncul sebagai jendela berisi foto project,
// lalu terisi tinta hitam dari bawah (gelombangnya ada di work-motion.css).
// Saat kursor di atas judul, foto project terlihat lagi di dalam huruf seperti disenter.
export default function WorkTitle() {
  const x = useSpring(0, soft)
  const y = useSpring(0, soft)
  const radius = useSpring(0, { stiffness: 160, damping: 22 })
  const clipPath = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`

  const follow = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - box.left
    const py = e.clientY - box.top
    if (e.type === 'pointerenter') {
      // Mulai tepat di bawah kursor, tidak meluncur dari pojok
      x.jump(px)
      y.jump(py)
      radius.set(box.height * 0.42)
    } else {
      x.set(px)
      y.set(py)
    }
  }

  return (
    <h1
      className="work-hero__title work-title"
      aria-label="Work"
      onPointerEnter={follow}
      onPointerMove={follow}
      onPointerLeave={() => radius.set(0)}
    >
      <span className="work-title__photo work-title__photo--intro" aria-hidden="true">
        Work
      </span>
      <span className="work-title__ink" aria-hidden="true">
        Work
      </span>
      <motion.span className="work-title__photo" style={{ clipPath }} aria-hidden="true">
        Work
      </motion.span>
    </h1>
  )
}