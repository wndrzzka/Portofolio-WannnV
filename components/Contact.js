const links = [
  { href: 'https://t.me/WannnKW', icon: 'fab fa-telegram-plane', color: '#26A5E4', label: 'Telegram', delay: 'reveal-d2' },
  { href: 'https://www.youtube.com/wannoffc', icon: 'fab fa-youtube', color: '#FF0000', label: 'YouTube', delay: 'reveal-d2' },
  { href: 'https://github.com/wndrzzka', icon: 'fab fa-github', color: 'var(--ink)', label: 'GitHub', delay: 'reveal-d3' },
]

export default function Contact() {
  return (
    <section className="py-12 sm:py-16" id="kontak">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-center mb-2 sm:mb-4 reveal">
        <i className="fas fa-paper-plane text-[var(--accent)] mr-2 sm:mr-3"></i>Kontak
      </h2>
      <p className="text-center font-bold text-[10px] sm:text-xs max-w-lg mx-auto mb-6 sm:mb-10 reveal reveal-d1 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        Tempat orang-orang biasa nyari saya
      </p>
      <div className="grid gap-3 sm:grid-cols-3 max-w-3xl mx-auto">
        {links.map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-surface w-full reveal ${l.delay}`}
          >
            <span className="btn-icon" style={{ color: l.color }}><i className={l.icon}></i></span>
            {l.label}
          </a>
        ))}
      </div>
    </section>
  )
}
