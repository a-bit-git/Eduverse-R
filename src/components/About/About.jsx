import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

// Direct fallback configuration values to replace the missing config module
const ASSETS = {
  about: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop" // Premium tech conference audience asset
}

const ABOUT_STATS = [
  { label: "Global Speakers", value: 150, suffix: "+" },
  { label: "Attending Delegates", value: 1350, suffix: "+" },
  { label: "Represented Countries", value: 20, suffix: "+" },
  { label: "Premium Sessions", value: 35, suffix: "+" }
]

function Counter({ to, suffix = '', start }) {
  const [value, setValue] = useState(0)
  
  useEffect(() => {
    if (!start) return
    let raf
    const dur = 1800
    const t0 = performance.now()
    
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to, start])
  
  return <span>{value.toLocaleString()}{suffix}</span>
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Magnetic hover tilt
  const onCardMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`)
  }
  
  const onCardLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <section id="about" className="ab-section" ref={ref} data-testid="about-section">
      <div className="container-x ab-row">
        <motion.div
          className="ab-copy"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="ab-eyebrow">— ABOUT THE SUMMIT</span>
          <h2 className="ab-title">A global confluence of <span className="neon-text">Ed-Tech leaders</span> and visionaries.</h2>
          <p className="ab-body">
            Eduverse Summit Series 2026 unites policymakers, university chancellors, founders,
            and educators across continents to chart the next decade of learning. From
            transnational degrees to generative-AI tutors and inclusive policy frameworks —
            this is where the agenda for global education is set.
          </p>
          <p className="ab-body">
            Across two transformative days in Bengaluru, delegates will witness keynote
            addresses, deep-dive panels, hands-on workshops, and curated networking — all
            wired into a single, future-forward experience.
          </p>

          <div className="ab-hero-img">
            <img src={ASSETS.about} alt="About Eduverse 3D delegates" />
            <div className="ab-hero-glow" />
          </div>
        </motion.div>

        <div className="ab-stats">
          {ABOUT_STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="ab-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              onMouseMove={onCardMove}
              onMouseLeave={onCardLeave}
              data-testid={`stat-card-${s.label.toLowerCase()}`}
            >
              <div className="ab-card-inner">
                <div className="ab-card-num">
                  <Counter to={s.value} suffix={s.suffix} start={inView} />
                </div>
                <div className="ab-card-label">{s.label}</div>
                <div className="ab-card-line" />
                <div className="ab-card-orb" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}