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
    <div className="about-photos">
      <motion.div
        className="about-photo about-photo--main"
        style={{ x: mainX, y: mainY }}
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.4, delay: 0.4, ease }}
      >
        <img src={photo} alt="Anindya Pramesty" />
        {/* Foto berwarna di atas foto hitam putih, terbuka berbentuk lingkaran */}
        <motion.img
          className="about-photo__color"
          src={photo}
          alt=""
          initial={false}
          animate={{ '--open': saved ? 120 : 0 }}
          transition={{ duration: saved ? 1.3 : 0.9, ease }}
        />
      </motion.div>

      <motion.div
        className="about-photo about-photo--small"
        style={{ x: smallX, y: smallY }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9, ease }}
      >
        <img src={photo} alt="" />
      </motion.div>

      {/* Badge jatuh seperti stempel */}
      <motion.p
        className="about-badge"
        style={{ x: badgeX, y: badgeY }}
        initial={{ opacity: 0, scale: 1.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 1.4 }}
      >
        {saved ? 'saved ✓' : 'npm run dev'}
        <span>{saved ? 'just now' : 'localhost:5173'}</span>
      </motion.p>
    </div>
  )
}