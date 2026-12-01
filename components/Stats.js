const badges = [
  { icon: 'fas fa-crown', label: 'Bot Architect' },
  { icon: 'fab fa-python', label: 'Python Expert' },
  { icon: 'fas fa-bolt', label: 'Automation' },
  { icon: 'fab fa-git-alt', label: 'Git Master' },
]

export default function Stats() {
  return (
    <section className="py-12 sm:py-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-center mb-2 sm:mb-4 reveal">
        <i className="fas fa-chart-simple text-[var(--accent)] mr-2 sm:mr-3"></i>Statistik
      </h2>
      <p className="text-center font-bold text-[10px] sm:text-xs max-w-lg mx-auto mb-6 sm:mb-10 reveal reveal-d1 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        Aktivitas & Pencapaian di GitHub
      </p>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 reveal reveal-d2">
        {badges.map((b, i) => (
          <span key={i} className="tag">
            <span className="tag-icon"><i className={b.icon}></i></span>{b.label}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-6 reveal reveal-d2">
        <div className="bg-[var(--surface)] border-4 border-brutal rounded-xl brutal-shadow p-3 sm:p-5 flex items-center justify-center brutal-card card-glow">
          <img src="https://github-readme-stats.vercel.app/api?username=wndrzzka&show_icons=true&hide_border=true&bg_color=ffffff&title_color=c63612&icon_color=c63612&text_color=57534e&include_all_commits=true&count_private=true" alt="GitHub Stats" className="w-full max-w-sm" loading="lazy" decoding="async" />
        </div>
        <div className="bg-[var(--surface)] border-4 border-brutal rounded-xl brutal-shadow p-3 sm:p-5 flex items-center justify-center brutal-card card-glow">
          <img src="https://github-readme-streak-stats.herokuapp.com/?user=wndrzzka&hide_border=true&background=ffffff&ring=c63612&fire=c63612&currStreakNum=57534e&sideNums=57534e&currStreakLabel=c63612&sideLabels=57534e&dates=8a8279" alt="GitHub Streak" className="w-full max-w-sm" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="bg-[var(--surface)] border-4 border-brutal rounded-xl brutal-shadow p-3 sm:p-5 mt-4 sm:mt-6 flex items-center justify-center reveal reveal-d3 brutal-card card-glow">
        <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=wndrzzka&layout=compact&hide_border=true&bg_color=ffffff&title_color=c63612&text_color=57534e&langs_count=6&count_private=true" alt="Top Languages" className="w-full max-w-md" loading="lazy" decoding="async" />
      </div>
      <div className="bg-[var(--surface)] border-4 border-brutal rounded-xl brutal-shadow p-3 sm:p-5 mt-4 sm:mt-6 flex items-center justify-center reveal reveal-d4 brutal-card card-glow">
        <img src="https://ghchart.rshah.org/e8441f/wndrzzka" alt="GitHub Contributions" className="w-full" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}
