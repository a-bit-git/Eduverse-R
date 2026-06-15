import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import './JoinUs.css'

// Fallback CTA routing target replacing the missing config.js module link
const DEFAULT_TICKET_URL = "#"

export default function JoinUs() {
  return (
    <section id="join" className="ju-section" data-testid="join-us-section">
      <div className="container-x">
        <div className="ju-card grain">
          <motion.div
            className="ju-shape ju-shape--a"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="ju-shape ju-shape--b"
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          />

          <div className="ju-content">
            <motion.span
              className="ju-eyebrow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Sparkles size={14} /> SECURE YOUR SEAT
            </motion.span>
            <motion.h2
              className="ju-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Be part of the conversation<br/>
              {/* FIXED: Removed the duplicate line block */}
              that&apos;s <span className="neon-text">redefining education</span>.
            </motion.h2>
            <p className="ju-sub">
              Only a finite number of delegate, sponsor and speaker slots will be released.
              Reserve yours before the gates close on 4 February 2026.
            </p>

            <div className="ju-ctas">
              <a href={DEFAULT_TICKET_URL} target="_blank" rel="noreferrer" className="ju-btn ju-btn--primary pulse-glow" data-testid="joinus-book">
                Book Tickets <ArrowRight size={18} />
              </a>
              <a href="#touch" className="ju-btn ju-btn--ghost" data-testid="joinus-talk">
                Talk to our team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}