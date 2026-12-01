'use client'
import { useEffect, useRef, useState } from 'react'

const badges = [
  { icon: 'fas fa-crown', label: 'Bot Architect' },
  { icon: 'fab fa-python', label: 'Python Expert' },
  { icon: 'fas fa-bolt', label: 'Automation' },
  { icon: 'fab fa-git-alt', label: 'Git Master' },
]

const statCards = [
  {
    key: 'stats',
    alt: 'GitHub Stats',
    src: 'https://github-readme-stats.vercel.app/api?username=wndrzzka&show_icons=true&hide_border=true&bg_color=ffffff&title_color=c63612&icon_color=c63612&text_color=57534e&include_all_commits=true&count_private=true',
    width: 'max-w-sm',
    reveal: 'reveal-d2',
    span: '',
  },
  {
    key: 'streak',
    alt: 'GitHub Streak',
    src: 'https://streak-stats.demolab.com/?user=wndrzzka&hide_border=true&background=ffffff&ring=c63612&fire=c63612&currStreakNum=57534e&sideNums=57534e&currStreakLabel=c63612&sideLabels=57534e&dates=8a8279',
    width: 'max-w-sm',
    reveal: 'reveal-d2',
    span: '',
  },
  {
    key: 'langs',
    alt: 'Top Languages',
    src: 'https://github-readme-stats.vercel.app/api/top-langs/?username=wndrzzka&layout=compact&hide_border=true&bg_color=ffffff&title_color=c63612&text_color=57534e&langs_count=6&count_private=true',
    width: 'max-w-md',
    reveal: 'reveal-d3',
    span: 'md:col-span-2',
  },
  {
    key: 'chart',
    alt: 'GitHub Contributions',
    src: 'https://ghchart.rshah.org/c63612/wndrzzka',
    width: 'max-w-2xl',
    reveal: 'reveal-d4',
    span: 'md:col-span-2',
  },
]

function StatCard({ card, onFail }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  const checkImage = (img) => {
    if (!img) return
    if (img.naturalWidth < 50 || img.naturalHeight < 50) {
      onFail()
      return
    }
    setLoaded(true)
  }

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete) checkImage(img)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={`bg-[var(--surface)] border-4 border-brutal rounded-xl brutal-shadow p-3 sm:p-5 flex items-center justify-center brutal-card card-glow reveal ${card.reveal} ${card.span}`}
    >
      <div className="relative flex w-full min-h-[120px] items-center justify-center">
        {!loaded && (
          <div
            className="absolute inset-0 rounded-lg animate-pulse"
            style={{ background: 'var(--surface-2)' }}
            aria-hidden="true"
          />
        )}
        <img
          ref={imgRef}
          src={card.src}
          alt={card.alt}
          className={`${card.width} w-full transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          decoding="async"
          onLoad={(e) => checkImage(e.currentTarget)}
          onError={onFail}
        />
      </div>
    </div>
  )
}

export default function Stats() {
  const [failed, setFailed] = useState({})
  const visible = statCards.filter((c) => !failed[c.key])

  if (visible.length === 0) return null

  return (
    <section className="py-12 sm:py-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-center mb-2 sm:mb-4 reveal">
        <i className="fas fa-chart-simple text-[var(--accent)] mr-2 sm:mr-3"></i>Statistik
      </h2>
      <p className="text-center font-bold text-[10px] sm:text-xs max-w-lg mx-auto mb-6 sm:mb-10 reveal reveal-d1 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
        Aktivitas &amp; Pencapaian di GitHub
      </p>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 reveal reveal-d2">
        {badges.map((b, i) => (
          <span key={i} className="tag">
            <span className="tag-icon"><i className={b.icon}></i></span>{b.label}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        {visible.map((card) => (
          <StatCard
            key={card.key}
            card={card}
            onFail={() => setFailed((prev) => ({ ...prev, [card.key]: true }))}
          />
        ))}
      </div>
    </section>
  )
}
