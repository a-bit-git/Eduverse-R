import { motion } from 'framer-motion'
import { UserCheck, Ticket } from 'lucide-react'
import './Delegate.css'

const PERKS = [
  'Full 2-day pass to all keynote stages',
  'Curated networking with 1,350+ peers',
  'Closed-door policy roundtables',
  'Workshop kits + delegate swag',
  'Post-summit research repository',
  'On-stage shoutouts for cohort delegates',
]

export default function Delegate() {
  return (
    <section id="delegate" className="dg-section" data-testid="delegate-section">
      <div className="container-x">
        <div className="dg-card">
          <div className="dg-bg" />
          <div className="dg-row">
            <div className="dg-copy">
              <span className="dg-eyebrow">— DELEGATE EXPERIENCE</span>
              <h2 className="dg-title">Step inside the <span className="neon-text">inner circle</span>.</h2>
              <p className="dg-sub">
                Delegate access is engineered for substantive conversations and lasting
                partnerships — not crowd-shuffling. Here's what's included.
              </p>

              <ul className="dg-list">
                {PERKS.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <UserCheck size={16} /> {p}
                  </motion.li>
                ))}
              </ul>

              <a href="#touch" className="dg-cta pulse-glow" data-testid="delegate-register">
                <Ticket size={16} /> Register Now
              </a>
            </div>

            <div className="dg-visual">
              <motion.div
                className="dg-orb dg-orb--a"
                animate={{ y: [0, -16, 0], x: [0, 8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="dg-orb dg-orb--b"
                animate={{ y: [0, 12, 0], x: [0, -6, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="dg-orb dg-orb--c"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="dg-numbers">
                <div><strong>1,350+</strong><span>Delegates</span></div>
                <div><strong>20+</strong><span>Countries</span></div>
                <div><strong>2</strong><span>Days</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}