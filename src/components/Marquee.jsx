const item = {
  light: 'gap-36.5 pr-36.5 fs-29 font-medium uppercase max-lg:gap-24 max-lg:pr-24 max-lg:fs-18',
  dark: 'gap-31 pr-31 fs-17 font-normal normal-case',
}

// items: [{ text: 'HTML', italic: false }, ...]
// dark = versi gelap di footer
export default function Marquee({ items, dark = false }) {
  const row = [...items, ...items, ...items] // diulang supaya penuh selebar layar

  return (
    <div
      className={`group flex items-center overflow-hidden border-y whitespace-nowrap ${
        dark ? 'h-54 border-night bg-black text-white' : 'h-82 border-black max-lg:h-56'
      }`}
    >
      <div
        className={`inline-flex group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
          dark ? 'animate-marquee-fast' : 'animate-marquee'
        }`}
      >
        {row.map((entry, i) => (
          <span key={i} className={`inline-flex items-center ${dark ? item.dark : item.light}`}>
            <span
              className={entry.italic ? 'font-serif font-normal normal-case italic' : undefined}
            >
              {entry.text}
            </span>
            <span className={`text-red ${dark ? 'fs-15' : 'fs-17 max-lg:fs-11'}`}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
