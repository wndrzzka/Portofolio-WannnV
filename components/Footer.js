export default function Footer() {
  return (
    <footer className="border-t-4 border-brutal py-6 sm:py-8 mt-4 sm:mt-6 text-center reveal">
      <a href="#" className="mb-3 sm:mb-4 inline-flex items-baseline gap-2 no-underline">
        <span className="text-2xl sm:text-3xl font-black tracking-tighter text-[var(--text)]">
          Wannn
        </span>
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
          Official
        </span>
      </a>
      <p className="font-bold text-[10px] sm:text-xs" style={{ color: 'var(--text-muted)' }}>&copy; Wannn Official &mdash; Since 2023</p>
    </footer>
  )
}
