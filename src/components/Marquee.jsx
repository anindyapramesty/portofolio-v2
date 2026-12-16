import './Marquee.css'

// items: [{ text: 'HTML', italic: false }, ...]
export default function Marquee({ items, dark = false }) {
  const row = [...items, ...items, ...items] // diulang supaya penuh selebar layar

  return (
    <div className={`marquee ${dark ? 'marquee--dark' : ''}`}>
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={i} className="marquee__item">
            <span className={item.italic ? 'marquee__text--italic' : ''}>
              {item.text}
            </span>
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}