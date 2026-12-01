'use client'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#tech', label: 'Stack' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setNavOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme',
      document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    )
  }

  return (
    <>
      {mounted && navOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: 'var(--ink)', opacity: 0.4 }}
          onClick={() => setNavOpen(false)}
        />
      )}
      <nav className="flex items-center justify-between gap-4 py-4 sm:py-6 reveal show relative z-40">
        <a href="#" className="flex shrink-0 items-baseline gap-2 no-underline">
          <span className="text-lg font-black tracking-tighter text-[var(--text)] sm:text-xl">
            Wannn
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
            Official
          </span>
        </a>

        <ul
          className={`fixed lg:static right-4 top-20 w-64 bg-[var(--surface)] border-4 border-brutal rounded-2xl brutal-shadow p-5 flex-col gap-2 list-none z-50 lg:z-auto lg:flex lg:flex-1 lg:flex-row lg:justify-center lg:items-center lg:gap-6 lg:w-auto lg:bg-transparent lg:border-0 lg:rounded-none lg:shadow-none lg:p-0 transition-all duration-200 ${mounted ? (navOpen ? 'flex' : 'hidden lg:flex') : 'hidden lg:flex'}`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setNavOpen(false)}
                className="block font-bold text-[11px] uppercase tracking-wide text-[var(--text-sec)] hover:text-[var(--accent)] border-b-2 border-transparent hover:border-[var(--accent)] transition-colors py-1.5 lg:py-1 text-center"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            className="btn btn-surface btn-sm w-10 h-10 !p-0"
            aria-label="Toggle theme"
          >
            <span className="btn-icon text-[var(--accent)]">
              <i className="fas fa-sun dark:hidden block"></i>
              <i className="fas fa-moon hidden dark:block"></i>
            </span>
          </button>

          <button
            onClick={() => setNavOpen(!navOpen)}
            className="btn btn-accent btn-sm w-10 h-10 !p-0 lg:hidden relative z-50"
            aria-label={navOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={navOpen}
          >
            <span className="btn-icon text-[var(--accent-ink)] text-base">
              <i className={navOpen ? 'fas fa-xmark' : 'fas fa-bars'}></i>
            </span>
          </button>
        </div>
      </nav>
    </>
  )
}
