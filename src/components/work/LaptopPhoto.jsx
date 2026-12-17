import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { ease } from '../../utils/ease'

const soft = { stiffness: 150, damping: 20 }
const flicker = [0, 0.08, 0.2, 0.38, 0.55, 1]

// Ruangan gelap -> perintah diketik di layar -> layar laptop berkedip menyala
// -> cahayanya menyebar sampai seluruh ruangan terang (foto asli).
// screen = posisi 4 sudut layar laptop di foto, dalam persen [x, y]:
// kiri atas, kanan atas, kanan bawah, kiri bawah.
export default function LaptopPhoto({ to, src, alt, screen, command, delay = 0 }) {
  const ref = useRef(null)
  const ready = useRef(false) // hover baru aktif setelah lampu menyala
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  const typed = useMotionValue(0)
  const screenOn = useMotionValue(0)
  const glow = useMotionValue(0)
  const light = useMotionValue(-24) // jari-jari cahaya, dalam persen
  const night = useMotionValue(1)
  const zoom = useMotionValue(1.14)

  // Mengikuti kursor
  const rotateX = useSpring(0, soft)
  const rotateY = useSpring(0, soft)
  const badgeX = useSpring(0, soft)
  const badgeY = useSpring(0, soft)
  const badgeScale = useSpring(0, { stiffness: 260, damping: 20 })

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      screenOn.set(1)
      night.set(0)
      zoom.set(1)
      return
    }

    const on = delay + 0.85 // saat layar mulai menyala
    const runs = [
      animate(typed, command.length, { duration: 0.6, delay: delay + 0.1, ease: 'linear' }),
      animate(screenOn, [0, 0.9, 0.1, 1, 0.35, 1], { duration: 0.75, delay: on, times: flicker }),
      animate(glow, [0, 0.8, 0.1, 1, 0.3, 1], { duration: 0.75, delay: on, times: flicker }),
      animate(zoom, 1, { duration: 2.6, delay: on, ease }),
      animate(light, 100, { duration: 1.7, delay: on + 0.7, ease: [0.5, 0, 0.2, 1] }),
      animate(night, 0, {
        duration: 0.3,
        delay: on + 2.3,
        onComplete: () => {
          ready.current = true
        },
      }),
    ]
    // Cahaya kebiruan hilang setelah ruangan terang
    const glowOff = setTimeout(
      () => {
        runs.push(animate(glow, 0, { duration: 1.1 }))
      },
      (on + 1.3) * 1000,
    )

    return () => {
      clearTimeout(glowOff)
      runs.forEach((run) => run.stop())
    }
  }, [inView, reduce, delay, command, typed, screenOn, glow, zoom, light, night])

  const follow = (e) => {
    if (e.pointerType !== 'mouse' || reduce) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    rotateY.set((x / box.width - 0.5) * 7)
    rotateX.set((0.5 - y / box.height) * 7)
    badgeX.set(x)
    badgeY.set(y)
  }

  // Hover: lampu ruangan diredupkan, layar laptop tetap menyala
  const enter = (e) => {
    if (e.pointerType !== 'mouse' || reduce || !ready.current) return
    const box = e.currentTarget.getBoundingClientRect()
    badgeX.jump(e.clientX - box.left)
    badgeY.jump(e.clientY - box.top)
    badgeScale.set(1)
    light.set(-24)
    animate(night, 0.78, { duration: 0.6, ease })
    animate(glow, 0.7, { duration: 0.6, ease })
  }

  const leave = () => {
    rotateX.set(0)
    rotateY.set(0)
    badgeScale.set(0)
    if (!ready.current) return
    animate(night, 0, { duration: 0.8, ease })
    animate(glow, 0, { duration: 0.8, ease })
  }

  const centerX = screen.reduce((sum, [x]) => sum + x, 0) / 4
  const centerY = screen.reduce((sum, [, y]) => sum + y, 0) / 4
  const clipPath = `polygon(${screen.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

  const nightMask = useMotionTemplate`radial-gradient(circle at ${centerX}% ${centerY}%, transparent ${light}%, #000 calc(${light}% + 24%))`
  const commandText = useTransform(typed, (v) => command.slice(0, Math.round(v)))
  const commandOpacity = useTransform(screenOn, [0, 0.15], [1, 0])

  return (
    <Link
      ref={ref}
      to={to}
      data-laptop
      className="relative block"
      onPointerEnter={enter}
        data-cursor="hide"
      onPointerMove={follow}
      onPointerLeave={leave}
    >
      <motion.div
        className="relative overflow-hidden bg-[#05070f]"
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
      >
        <motion.div className="relative" style={{ scale: zoom }}>
          <img src={src} alt={alt} className="aspect-671/447 w-full object-cover" />
          <motion.div
            className="absolute inset-0 bg-[rgb(4_6_14_/_0.93)]"
            style={{ opacity: night, maskImage: nightMask, WebkitMaskImage: nightMask }}
          />
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(ellipse_52%_62%_at_var(--x)_var(--y),rgb(112_160_255_/_0.5),rgb(90_130_255_/_0.16)_55%,transparent)] mix-blend-screen"
            style={{ opacity: glow, '--x': `${centerX}%`, '--y': `${centerY}%` }}
          />
          <motion.img
            className="absolute inset-0 aspect-671/447 w-full bg-transparent object-cover"
            src={src}
            alt=""
            style={{ opacity: screenOn, clipPath }}
          />
          <motion.p
            className="absolute -rotate-2 font-mono fs-12/9 whitespace-pre text-[#b7f141] after:ml-[0.2em] after:inline-block after:h-[1.1em] after:w-[0.6em] after:animate-blink after:bg-current after:[vertical-align:-0.2em] after:content-['']"
            aria-hidden="true"
            style={{
              opacity: commandOpacity,
              left: `${screen[0][0] + 2.5}%`,
              top: `${screen[0][1] + 4}%`,
            }}
          >
            &gt; <motion.span>{commandText}</motion.span>
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.span
        className="pointer-events-none absolute -top-52 -left-52 z-2 grid size-104 place-items-center rounded-full bg-red fs-14/11 font-medium text-white [@media(hover:none)]:hidden"
        aria-hidden="true"
        style={{ x: badgeX, y: badgeY, scale: badgeScale }}
      >
        Open ↗
      </motion.span>
    </Link>
  )
}
