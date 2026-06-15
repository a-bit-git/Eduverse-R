import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Mic, Sparkles, ArrowRight } from 'lucide-react'
import './CoverPage.css'

// Direct hardcoded variables from your project blueprint
const EVENT_DATE_ISO = "2026-02-04T09:00:00Z"
const EVENT_LOCATION = "Bengaluru, India"
const ASSETS = {
  hero: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop" // Premium tech summit visual placeholder
}

function useCountdown(targetIso) {
  const target = new Date(targetIso).getTime()
  
  // FIXED: Using a pure initialization function callback to comply with React linting rules
  const [now, setNow] = useState(() => Date.now())
  
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  
  const diff = Math.max(0, target - now)
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff / 3600000) % 24)
  const minutes = Math.floor((diff / 60000) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

const pad = (n) => String(n).padStart(2, '0')

export default function CoverPage() {
  const t = useCountdown(EVENT_DATE_ISO)

  return (
    <section id="home" className="cp-section" data-testid="hero-section">
      {/* Aura background */}
      <div className="cp-aura" />
      <div className="cp-grid" />

      <div className="container-x cp-grid-row">
        {/* Left copy */}
        <motion.div
          className="cp-copy"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.span
            className="cp-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Sparkles size={14} /> EDUVERSE SUMMIT SERIES 2026
          </motion.span>

          <h1 className="cp-title">
            Where Ideas <br />
            <span className="neon-text">Inspire Impact</span>
          </h1>

          <p className="cp-sub">
            Join the world's most consequential gathering of educators, policy leaders, and
            ed-tech visionaries — driving the future of learning across every border.
          </p>

          {/* meta row */}
          <div className="cp-meta">
            <span><Calendar size={16} /> 4 February 2026</span>
            <span><MapPin size={16} /> {EVENT_LOCATION}</span>
          </div>

          {/* Countdown */}
          <div className="cp-countdown" data-testid="countdown-grid">
            {[
              { v: t.days, l: 'Days' },
              { v: t.hours, l: 'Hours' },
              { v: t.minutes, l: 'Minutes' },
              { v: t.seconds, l: 'Seconds' },
            ].map((u, i) => (
              <motion.div
                key={u.l}
                className="cp-tile glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                data-testid={`countdown-${u.l.toLowerCase()}`}
              >
                <div className="cp-tile-value">{pad(u.v)}</div>
                <div className="cp-tile-label">{u.l}</div>
                <div className="cp-tile-bar" />
              </motion.div>
            ))}
          </div>

          {/* CTAs */}
          <div className="cp-ctas">
            <a href="#touch" className="cp-btn cp-btn--primary pulse-glow" data-testid="cta-register">
              Register Now <ArrowRight size={18} />
            </a>
            <a href="#touch" className="cp-btn cp-btn--ghost" data-testid="cta-partner">
              Become a Partner
            </a>
          </div>

          {/* feature pills */}
          <div className="cp-pills">
            <span><Mic size={14}/> 150+ Global Speakers</span>
            <span>20+ Countries</span>
            <span>1,350+ Delegates</span>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          className="cp-visual"
          initial={{ opacity: 0, x: 60, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
        >
          <motion.div
            className="cp-visual-card float-slow"
            animate={{ rotate: [0, 0.6, 0, -0.6, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img src={ASSETS.hero} alt="Eduverse Summit 3D podium with microphone" />
            <div className="cp-visual-glow" />
            <div className="cp-visual-ring" />
          </motion.div>

          {/* floating chips */}
          <motion.div
            className="cp-chip cp-chip--a glass"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Mic size={14} /> Live · Bengaluru
          </motion.div>
          <motion.div
            className="cp-chip cp-chip--b glass"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="cp-chip-dot" /> 4 Feb 2026
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}