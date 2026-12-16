import { useEffect, useId, useState } from 'react'

// Tiap baris judul. italic = huruf miring
const LINES = [
  { text: 'clean' },
  { text: 'responsive' },
  { text: 'simple.', italic: true },
]

// Judul digambar dengan pensil: garis luar tiap huruf ditarik satu per satu,
// lalu hurufnya terisi. Warna gradasi dan ukuran huruf tetap sesuai desain.
export default function PencilTitle() {
  const id = useId()
  const [ready, setReady] = useState(false)

  // Tunggu font selesai dimuat, supaya yang digambar bukan font cadangan
  useEffect(() => {
    let active = true
    const start = () => active && setReady(true)
    Promise.all([
      document.fonts.load('400 100px "Bodoni Moda"'),
      document.fonts.load('italic 400 100px "Bodoni Moda"'),
    ]).then(start, start)
    return () => {
      active = false
    }
  }, [])

  // Nomor urut huruf pertama di tiap baris: 0, 5, 15
  const firstIndex = (row) =>
    LINES.slice(0, row).reduce((total, line) => total + line.text.length, 0)

  return (
    <h1 className={ready ? 'about-head__title pencil is-ready' : 'about-head__title pencil'}>
      {/* Teks asli: tidak terlihat, tetapi tetap menentukan ukuran dan dibaca Google */}
      {LINES.map((line) => (
        <span key={line.text} className={line.italic ? 'pencil__text is-italic' : 'pencil__text'}>
          {line.text}
        </span>
      ))}

      <svg className="pencil__drawing" aria-hidden="true">
        <defs>
          {/* Gradasi abu-abu dari desain */}
          <radialGradient id={`${id}-ink`} gradientUnits="userSpaceOnUse" cx="72%" cy="44%" r="96%">
            <stop offset="0%" stopColor="#57524d" />
            <stop offset="25%" stopColor="#6b6661" />
            <stop offset="62%" stopColor="#a8a39d" />
          </radialGradient>

          {/* Tekstur pensil: tepi sedikit bergerigi dan berbintik */}
          <filter id={`${id}-grain`} x="-5%" y="-10%" width="110%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" result="rough" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.5"
              result="dots"
            />
            <feComposite in="rough" in2="dots" operator="in" />
          </filter>
        </defs>

        <g filter={`url(#${id}-grain)`} fill={`url(#${id}-ink)`} stroke={`url(#${id}-ink)`}>
          {LINES.map((line, row) => (
            <text
              key={line.text}
              className={line.italic ? 'is-italic' : undefined}
              x="0"
              y={`${0.83 + row * 0.952}em`}
            >
              {line.text.split('').map((char, i) => (
                <tspan key={i} className="pencil__char" style={{ '--i': firstIndex(row) + i }}>
                  {char}
                </tspan>
              ))}
            </text>
          ))}
        </g>
      </svg>
    </h1>
  )
}