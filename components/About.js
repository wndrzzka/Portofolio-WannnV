const stats = [
  { value: '15+', label: 'Bot Dibikin', icon: 'fas fa-robot' },
  { value: '3+', label: 'Tahun Ngoding', icon: 'fas fa-calendar' },
  { value: '∞', label: 'Vibecoding', icon: 'fas fa-sync' },
  { value: '5', label: 'Problem Solver', icon: 'fas fa-star' },
]

export default function About() {
  return (
    <section className="py-12 sm:py-16" id="tentang">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-center mb-2 sm:mb-4 reveal">
        <i className="fas fa-user-circle text-[var(--accent)] mr-2 sm:mr-3"></i>Tentang
      </h2>
      <p className="text-center font-bold text-[10px] sm:text-xs max-w-lg mx-auto mb-8 sm:mb-12 reveal reveal-d1 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        Bot Developer &amp; SysAdmin — based in Indonesia
      </p>

      <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 items-start">
        <div className="border-l-4 border-[var(--accent)] pl-5 sm:pl-6 reveal reveal-d2">
          <p className="text-xs sm:text-sm leading-loose" style={{ color: 'var(--text-sec)' }}>
            Saya <strong style={{ color: 'var(--text)' }}>Wannofficial</strong>, developer
            dari Indonesia. Fokus utama saya pengembangan bot Telegram, backend, dan
            automation — mengubah pekerjaan repetitif menjadi sistem yang berjalan
            otomatis. Selain itu saya aktif di jual-beli akun Telegram dan mengelola
            server untuk bot-bot yang berjalan di production.
          </p>
          <p className="mt-4 text-xs sm:text-sm leading-loose" style={{ color: 'var(--text-sec)' }}>
            Saya <strong style={{ color: 'var(--text)' }}>self-taught</strong> — belajar dari
            dokumentasi, trial dan error, serta pengalaman langsung menangani projek.
            Saya juga <strong style={{ color: 'var(--text)' }}>vibe coding developer</strong> —
            memanfaatkan AI untuk automasi bisnis saya.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`bg-[var(--surface)] border-4 border-[var(--border)] rounded-xl brutal-shadow-sm px-4 py-4 sm:px-5 sm:py-5 min-h-[92px] sm:min-h-[112px] flex flex-col justify-between brutal-card reveal ${i < 2 ? 'reveal-d3' : 'reveal-d4'}`}
            >
              <span className="text-2xl sm:text-3xl font-black leading-none text-[var(--accent)]">
                {stat.value}
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[var(--text-sec)]">
                <i className={`${stat.icon} text-[var(--text-muted)]`}></i>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
