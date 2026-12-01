const items = [
  { icon: 'fab fa-python', label: 'Pyrogram' },
  { icon: 'fas fa-bolt', label: 'Telethon' },
  { icon: 'fab fa-python', label: 'Python' },
  { icon: 'fab fa-js', label: 'JavaScript' },
  { icon: 'fab fa-node-js', label: 'Node.js' },
  { icon: 'fas fa-database', label: 'Redis' },
  { icon: 'fas fa-leaf', label: 'MongoDB' },
  { icon: 'fas fa-database', label: 'MySQL' },
  { icon: 'fas fa-box', label: 'SQLite' },
  { icon: 'fas fa-cloud', label: 'AWS' },
  { icon: 'fab fa-digital-ocean', label: 'DigitalOcean' },
  { icon: 'fab fa-microsoft', label: 'Azure' },
]

export default function MarqueeSection() {
  const doubled = [...items, ...items]
  return (
    <div className="border-4 border-brutal rounded-xl brutal-shadow bg-[var(--surface)] overflow-hidden my-6 sm:my-10">
      <div className="flex gap-8 sm:gap-12 py-3 sm:py-4 px-4 sm:px-6 marquee text-[10px] sm:text-[11px] font-bold uppercase tracking-wide" style={{ color: 'var(--text-sec)' }}>
        {doubled.map((item, i) => (
          <span key={i}>
            <i className={`${item.icon} text-[var(--text-muted)]`} style={{ marginRight: '0.375rem' }}></i>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}
