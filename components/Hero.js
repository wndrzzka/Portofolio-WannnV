export default function Hero() {
  return (
    <section className="grid lg:grid-cols-2 gap-6 sm:gap-8 py-6 sm:py-8 items-center">
      <div className="reveal show relative">
        {/* chicken above title */}
        <div className="chicken-random hidden sm:block">
          <svg width="38" height="34" viewBox="0 0 80 70">
            {/* body */}
            <ellipse cx="35" cy="42" rx="22" ry="16" fill="#FFF3CD" stroke="#000" strokeWidth="2.5" className="chicken-body" />
            {/* wing */}
            <ellipse cx="28" cy="40" rx="12" ry="9" fill="#FFE082" stroke="#000" strokeWidth="2" className="chicken-wing" />
            {/* neck */}
            <ellipse cx="55" cy="35" rx="10" ry="14" fill="#FFF3CD" stroke="#000" strokeWidth="2.5" />
            {/* head */}
            <circle cx="58" cy="22" r="12" fill="#FFF3CD" stroke="#000" strokeWidth="2.5" className="chicken-head" />
            {/* eye */}
            <circle cx="62" cy="20" r="2.5" fill="#000" />
            {/* beak */}
            <polygon points="68,22 76,20 68,25" fill="#FF8C42" stroke="#000" strokeWidth="1.5" />
            {/* comb */}
            <path d="M55,12 Q58,5 61,12 Q64,4 67,12" fill="#FF6B6B" stroke="#000" strokeWidth="1.5" className="chicken-comb" />
            {/* wattle */}
            <ellipse cx="58" cy="28" rx="3" ry="4" fill="#FF6B6B" stroke="#000" strokeWidth="1.2" />
            {/* tail feathers */}
            <path d="M14,38 Q2,30 8,22" fill="none" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
            <path d="M16,42 Q0,38 4,30" fill="none" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
            {/* legs */}
            <line x1="28" y1="56" x2="26" y2="68" stroke="#FF8C42" strokeWidth="2.5" className="chicken-leg" />
            <line x1="38" y1="56" x2="40" y2="68" stroke="#FF8C42" strokeWidth="2.5" className="chicken-leg2" />
          </svg>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-5">
          <span className="tag">
            <span className="tag-icon"><i className="fas fa-microchip"></i></span>
            Bot Developer
          </span>
          <span className="tag">
            <span className="tag-icon"><i className="fas fa-map-pin"></i></span>
            Indonesia
          </span>
          <span className="tag">
            <span className="tag-icon"><i className="fas fa-arrow-right-arrow-left"></i></span>
            Sell Telegram Acc
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase leading-[1] tracking-tighter relative">
          <span className="typing-cursor">WannOfficial</span>
        </h1>
        <div className="text-sm sm:text-base lg:text-lg font-bold mt-2 sm:mt-3 text-[var(--text-sec)]">
          &lt; Bot Telegram And Automation /&gt;
        </div>
        <p className="text-xs sm:text-sm lg:text-base font-bold mt-3 sm:mt-5 max-w-md leading-relaxed" style={{ color: 'var(--text-sec)' }}>
          Telegram Bot Developer, automating support for my business. Self-taught, WFH — Indonesia.
        </p>
        <p className="text-[11px] sm:text-xs font-bold mt-2 uppercase tracking-wider text-[var(--text-muted)]">
          <i className="fas fa-rocket mr-1.5 text-[var(--accent)]"></i>Dream: Public Speaker &bull; Businessman &bull; Investor
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <a href="#proyek" className="btn btn-accent">
            <span className="btn-icon"><i className="fas fa-folder-open"></i></span>
            View Project
          </a>
          <a href="https://t.me/WannnKW" target="_blank" rel="noopener noreferrer" className="btn btn-surface">
            <span className="btn-icon text-[var(--accent)]"><i className="fab fa-telegram-plane"></i></span>
            Telegram
          </a>
          <a href="https://www.youtube.com/wannoffc" target="_blank" rel="noopener noreferrer" className="btn btn-surface">
            <span className="btn-icon text-[var(--accent)]"><i className="fab fa-youtube"></i></span>
            YouTube
          </a>
        </div>
      </div>
      <div className="flex justify-center lg:justify-end reveal show reveal-d2 mt-4 lg:mt-0 relative">
        {/* bird above profile */}
        <div className="bird-float hidden sm:block">
          <svg width="36" height="30" viewBox="0 0 70 60">
            {/* body */}
            <ellipse cx="30" cy="35" rx="18" ry="12" fill="#4FC3F7" stroke="#000" strokeWidth="2.5" />
            {/* head */}
            <circle cx="48" cy="28" r="9" fill="#4FC3F7" stroke="#000" strokeWidth="2.5" />
            {/* eye */}
            <circle cx="51" cy="26" r="2.5" fill="#000" />
            {/* beak */}
            <polygon points="56,28 66,26 56,31" fill="#FF8C42" stroke="#000" strokeWidth="1.5" />
            {/* wing back */}
            <ellipse cx="22" cy="32" rx="14" ry="8" fill="#29B6F6" stroke="#000" strokeWidth="2" className="bird-wing2" />
            {/* wing front */}
            <ellipse cx="28" cy="34" rx="12" ry="7" fill="#4FC3F7" stroke="#000" strokeWidth="2" className="bird-wing" />
            {/* tail */}
            <polygon points="12,32 2,22 6,36" fill="#29B6F6" stroke="#000" strokeWidth="2" />
            {/* belly */}
            <ellipse cx="32" cy="38" rx="10" ry="6" fill="#E1F5FE" />
          </svg>
        </div>

        <div className="w-44 h-44 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-xl border-4 border-[var(--border)] brutal-shadow bg-[var(--accent)] relative float-loop overflow-hidden">
          <picture className="block w-full h-full">
            <source srcSet="/avatar.webp" type="image/webp" />
            <img
              src="/avatar.jpg"
              alt="Wannn Official"
              width="576"
              height="576"
              decoding="async"
              fetchpriority="high"
              className="w-full h-full object-cover rounded-[inherit]"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
