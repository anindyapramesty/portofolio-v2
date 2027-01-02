import { useEffect, useState } from 'react'
import useLang from '../../hooks/useLang'

// Daftar isi yang menandai bagian yang sedang dibaca.
// Background dan My role berdampingan, jadi keduanya bisa menyala bersamaan.
export default function CaseContents({ items }) {
  const { t } = useLang()
  const [active, setActive] = useState([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const { id } = entry.target
          setActive((ids) => {
            const others = ids.filter((other) => other !== id)
            return entry.isIntersecting ? [...others, id] : others
          })
        })
      },
      // Garis baca: 20% dari atas layar, tepat di bawah navbar
      { rootMargin: '-20% 0px -79% 0px' },
    )
    items.forEach(({ id }) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [items])

  return (
    <ol className="mt-6.5 font-mono fs-[11.7]/9 leading-22 max-lg:fs-12 max-lg:leading-34">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`inline-block transition-[color,translate] duration-500 ease-smooth hover:text-red ${active.includes(item.id) ? 'translate-x-8 text-red' : ''}`}
          >
            ({'ABCDEF'[i]}) {t(...item.label)}
          </a>
        </li>
      ))}
    </ol>
  )
}