import { motion } from 'framer-motion'
import { CheckCircle2, Sparkles } from 'lucide-react'
import './WhyAttend.css'

// Direct configuration mock data to replace the missing import file
const ASSETS = {
  theme: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" // Abstract glowing mesh image matching the dark tech style
}

const WHY_ATTEND = [
  "Connect with 150+ institutional leaders and global policy visionaries.",
  "Gain actionable insights on transnational degrees and AI policy setups.",
  "Participate in closed-door roundtable tracks across 4 dynamic pathways.",
  "Access premium networking mixers with curated investors and EdTech founders."
]

export default function WhyAttend() {
  return (
    <section id="why-attend" className="wa-section" data-testid="why-attend-section">
      <div className="container-x wa-row">
        <div className="wa-left">
          <span className="wa-eyebrow">— WHY ATTEND</span>
          <h2 className="wa-title">A summit engineered for <span className="neon-text">tomorrow's educators</span>.</h2>
          <p className="wa-sub">
            Every session, panel and exhibit is crafted to surface ideas you can ship — not slides
            you'll forget. Here's what waits inside.
          </p>

          <ul className="wa-list">
            {WHY_ATTEND.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-testid={`why-item-${i}`}
              >
                <CheckCircle2 size={18} className="wa-icon" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <a href="#touch" className="wa-cta pulse-glow">
            <Sparkles size={16} /> Reserve your seat
          </a>
        </div>

        <motion.div
          className="wa-right"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="wa-mockup"
            animate={{ y: [0, -14, 0], rotateX: [3, 5, 3], rotateY: [-6, -4, -6] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="wa-mockup-bar">
              <span /> <span /> <span />
              <div className="wa-mockup-url">eduverse.live / day-1</div>
            </div>
            <div className="wa-mockup-screen">
              <div className="wa-mockup-hero">
                <div className="wa-mockup-title">Day 1 · Opening Keynote</div>
                <div className="wa-mockup-time">09:00 — 10:30 IST</div>
              </div>
              <div className="wa-mockup-grid">
                {['Track A', 'Track B', 'Track C', 'Track D'].map((t) => (
                  <div key={t} className="wa-mockup-tile">
                    <div className="wa-mockup-dot" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
              <div className="wa-mockup-progress">
                <div className="wa-mockup-bar-fill" />
              </div>
            </div>
            <div className="wa-mockup-glow" />
          </motion.div>

          {/* Floating accent images */}
          <motion.img
            src={ASSETS.theme}
            alt=""
            className="wa-accent"
            animate={{ y: [0, 10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  )
}