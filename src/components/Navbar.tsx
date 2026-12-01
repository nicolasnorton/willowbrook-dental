import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Hours', href: '#hours' },
  { label: 'AI Chat', href: '#chat' },
  { label: 'Book', href: '#book' },
]

function Cloudmark() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.4 18.5A4.4 4.4 0 0 1 6 9.8a5.6 5.6 0 0 1 10.7-1.4 4.1 4.1 0 0 1 .9 8.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Dual Disclaimer Bar above the fold on desktop and 390px */}
      <div
        className="w-full px-3 py-1.5 text-center text-[11px] leading-tight text-[#1d1418]"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f6e9ee 100%)', fontWeight: 500 }}
        role="status"
      >
        Fictional practice (Willowbrook Family Dental) — no real clinical care offered. Medical emergency? Call 911.
      </div>

      <div className="shell flex items-center gap-4 min-h-[68px]">
        <a href="#top" className="inline-flex items-center gap-2 text-[15.5px] font-medium text-white shrink-0">
          <Cloudmark />
          <span>Willowbrook</span>
        </a>

        {/* Centered floating pill rail */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full mx-auto"
          style={{
            background: 'rgba(14, 20, 16, 0.56)',
            border: '1px solid var(--hairline)',
            backdropFilter: 'blur(16px) saturate(120%)',
          }}
        >
          {LINKS.map((link) => {
            const isActive = active === link.label
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                className="px-4 py-1.5 rounded-full text-[13px] transition-colors duration-200"
                style={{
                  background: isActive ? 'rgba(255, 255, 255, 0.16)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--ink-soft)',
                }}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a href="#chat" className="text-[13.5px] text-white/75 hover:text-white transition-colors">
            AI Receptionist
          </a>
          <a href="#book" className="btn-ink !py-2.5 !px-5 !text-[13.5px]">
            New Patient
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden ml-auto p-2 text-white"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden mx-4 p-4 rounded-2xl flex flex-col"
          style={{
            background: 'rgba(10, 16, 12, 0.94)',
            border: '1px solid var(--hairline)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label)
                setOpen(false)
              }}
              className="py-3 px-1 text-[15px] text-white/80 border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="btn-pearl mt-4 w-full text-center"
          >
            Book New Patient
          </a>
        </div>
      )}
    </header>
  )
}
