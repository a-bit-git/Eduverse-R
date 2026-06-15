import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, ChevronDown, Ticket, Menu, X } from 'lucide-react'
import './Header.css'

// Direct fallback configuration values to prevent missing-module import errors
const EVENTBRITE_URL = "https://www.eventbrite.com"
const PAST_EVENTS = [
  { id: 'p1', title: 'Eduverse Summit India', year: '2024', url: '#' },
  { id: 'p2', title: 'Eduverse Summit Canada', year: '2025', url: '#' },
  { id: 'p3', title: 'Eduverse Summit UK', year: '2025', url: '#' }
]
const INITIATIVES = [
  { id: 'i1', title: 'Global Education Awards', url: '#' },
  { id: 'i2', title: 'EdTech Innovation Incubator', url: '#' },
  { id: 'i3', title: 'Future Leaders Scholarship', url: '#' }
]

const NAV_ANCHORS = [
  { label: 'About', href: '#about' },
  { label: 'Why Attend', href: '#why-attend' },
  { label: 'Themes', href: '#theme' },
  { label: 'Be a sponsor', href: '#touch' },
  { label: 'Join as a speaker', href: '#touch' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(null) // 'past' | 'init' | null
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const reload = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => window.location.reload(), 350)
  }

  return (
    <motion.header
      data-testid="site-header"
      className={`eh-header ${scrolled ? 'eh-header--dock' : ''}`}
      initial={false}
      animate={{ paddingTop: scrolled ? 12 : 24, paddingBottom: scrolled ? 12 : 24 }}
      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
    >
      <div className={`eh-inner ${scrolled ? 'eh-inner--dock' : ''}`}>
        {/* Logo */}
        <a href="/" onClick={reload} className="eh-logo" data-testid="header-logo">
          <AnimatePresence initial={false} mode="wait">
            {scrolled ? (
              <motion.span
                key="globe"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.35 }}
                className="eh-logo-globe"
              >
                <Globe className="spin-slow" size={26} />
              </motion.span>
            ) : (
              <motion.span
                key="full"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="eh-logo-text"
              >
                <Globe className="spin-slow eh-logo-orb" size={20} />
                <span>EDUVERSE <em>SUMMIT SERIES</em> 2026</span>
              </motion.span>
            )}
          </AnimatePresence>
        </a>

        {/* Desktop Nav */}
        <nav className="eh-nav">
          {NAV_ANCHORS.map((n) => (
            <a key={n.label} href={n.href} className="eh-nav-item" data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, '-')}`}>
              {n.label}
            </a>
          ))}

          <DropdownMenu
            label="Past events"
            open={openMenu === 'past'}
            onToggle={() => setOpenMenu(openMenu === 'past' ? null : 'past')}
            items={PAST_EVENTS.map((p) => ({ title: p.title + ' ' + p.year, href: p.url }))}
            testid="nav-past-events"
          />
          <DropdownMenu
            label="Our initiatives"
            open={openMenu === 'init'}
            onToggle={() => setOpenMenu(openMenu === 'init' ? null : 'init')}
            items={INITIATIVES.map((p) => ({ title: p.title, href: p.url }))}
            testid="nav-initiatives"
          />
        </nav>

        <a
          href={EVENTBRITE_URL}
          target="_blank"
          rel="noreferrer"
          className="eh-cta pulse-glow"
          data-testid="header-book-tickets"
        >
          <Ticket size={16} /> Book Tickets
        </a>

        <button className="eh-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu" data-testid="mobile-menu-open">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            className="eh-drawer"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            data-testid="mobile-drawer"
          >
            <button className="eh-drawer-close" onClick={() => setMobileOpen(false)} aria-label="Close"><X size={24} /></button>
            <div className="eh-drawer-list">
              {NAV_ANCHORS.map((n) => (
                <a key={n.label} href={n.href} onClick={() => setMobileOpen(false)}>{n.label}</a>
              ))}
              <div className="eh-drawer-group">Past Events</div>
              {PAST_EVENTS.map((p) => <a key={p.id} href={p.url} target="_blank" rel="noreferrer">{p.title} {p.year}</a>)}
              <div className="eh-drawer-group">Initiatives</div>
              {INITIATIVES.map((p) => <a key={p.id} href={p.url} target="_blank" rel="noreferrer">{p.title}</a>)}
              <a href={EVENTBRITE_URL} target="_blank" rel="noreferrer" className="eh-cta eh-cta--lg pulse-glow"><Ticket size={16}/> Book Tickets</a>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

function DropdownMenu({ label, open, onToggle, items, testid }) {
  return (
    <div className="eh-dd" onMouseLeave={() => open && onToggle()}>
      <button className="eh-nav-item eh-dd-btn" onClick={onToggle} data-testid={testid}>
        {label} <ChevronDown size={14} className={`eh-dd-chev ${open ? 'eh-dd-chev--open' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="eh-dd-menu glass"
          >
            {items.map((it) => (
              <a key={it.title} href={it.href} target="_blank" rel="noreferrer" className="eh-dd-item">
                {it.title}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}