import { useEffect } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ease } from '../animation/ease'

const soft = { stiffness: 60, damping: 18 }

// Tumpukan foto. Tiap lapisan bergeser sedikit mengikuti kursor (efek kedalaman).
// saved = true: foto hitam putih "dicuci" menjadi berwarna, badge ikut berubah.
export default function PhotoStack({ photo, saved }) {
  const reduce = useReducedMotion()
  const px = useSpring(0, soft) // -1 (kiri layar) sampai 1 (kanan layar)
  const py = useSpring(0, soft)

  useEffect(() => {
    if (reduce) return
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [px, py, reduce])

  const mainX = useTransform(px, (v) => v * -6)
  const mainY = useTransform(py, (v) => v * -6)
  const smallX = useTransform(px, (v) => v * 12)
  const smallY = useTransform(py, (v) => v * 12)
  const badgeX = useTransform(px, (v) => v * 20)
  const badgeY = useTransform(py, (v) => v * 20)

  return (
    <div className="absolute top-183 left-587 h-580 w-560 max-lg:relative max-lg:inset-x-auto max-lg:top-auto max-lg:[--u:min(1px,calc((100vw_-_2_*_var(--pad))_/_560))]">
      <motion.div
        className="absolute top-0 right-31 h-431 w-397 overflow-hidden"
        style={{ x: mainX, y: mainY }}
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.4, delay: 0.4, ease }}
      >
        <img
          src={photo}
          alt="Anindya Pramesty"
          className="absolute top-[-236%] left-[-114%] w-[315%] max-w-none grayscale"
        />
        {/* Foto berwarna di atas foto hitam putih, terbuka berbentuk lingkaran */}
        <motion.img
          className="absolute top-[-236%] left-[-114%] w-[315%] max-w-none filter-none [clip-path:circle(calc(var(--open)_*_1%)_at_52%_52%)]"
          src={photo}
          alt=""
          initial={false}
          animate={{ '--open': saved ? 120 : 0 }}
          transition={{ duration: saved ? 1.3 : 0.9, ease }}
        />
      </motion.div>

      <motion.div
        className="absolute top-311 left-0 h-269 w-254 overflow-hidden shadow-[0_--spacing(16)_--spacing(30)_--spacing(-12)_rgba(0,0,0,0.35)]"
        style={{ x: smallX, y: smallY }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
      >
        <img src={photo} alt="" className="absolute top-[-435%] left-[-235%] w-[547%] max-w-none" />
      </motion.div>

      {/* Badge jatuh seperti stempel */}
      <motion.p
        className="absolute top-443 left-401 w-151 rotate-7 rounded-[--spacing(8)] bg-[#ce2c20] px-0 pt-8 pb-9 text-center font-mono fs-17 leading-[1.3] text-white shadow-[0_--spacing(10)_--spacing(18)_--spacing(-8)_rgba(0,0,0,0.4)] max-lg:fs-17/12"
        style={{ x: badgeX, y: badgeY }}
        initial={{ opacity: 0, scale: 1.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 1.4 }}
      >
        {saved ? 'saved ✓' : 'npm run dev'}
        <span className="block font-sans fs-10 font-semibold tracking-[0.08em] uppercase max-lg:text-[8px]">
          {saved ? 'just now' : 'localhost:5173'}
        </span>
      </motion.p>
    </div>
  )
}
