import { motion } from 'framer-motion'
import { MapPin, Plane, Hotel, Coffee } from 'lucide-react'
import './Spot.css'

// Inline fallback configuration replacing the missing config.js file dependency
const EVENT_LOCATION = "NIMHANS Convention Centre"

const HIGHLIGHTS = [
  { Icon: MapPin, title: 'The Venue',      body: 'Premium convention centre in central Bengaluru.' },
  { Icon: Plane,  title: 'Reach Easily',   body: 'Kempegowda International Airport · 40 min drive.' },
  { Icon: Hotel,  title: 'Stay Curated',   body: 'Partner hotels with delegate rates within 3 km.' },
  { Icon: Coffee, title: 'Local Energy',   body: "India's tech capital — buzzing day and night." } // Fixed unescaped inner quote string
]

export default function Spot() {
  return (
    <section id="spot" className="sp-section" data-testid="spot-section">
      <div className="container-x">
        <div className="sp-head">
          <span className="sp-eyebrow">— THE SPOT</span>
          <h2 className="sp-title">Bengaluru is calling.<br/><span className="neon-text">{EVENT_LOCATION}.</span></h2>
        </div>

        <div className="sp-grid">
          <div className="sp-map">
            {/* Abstract isometric geometry — no photography */}
            <svg viewBox="0 0 400 320" className="sp-svg">
              <defs>
                <linearGradient id="spGlow" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7000FF" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.3" />
                </linearGradient>
                <pattern id="spGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.05)\" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="400" height="320" fill="url(#spGrid)" />
              {/* Iso platforms */}
              <g transform="translate(200 180)">
                <polygon points="0,-60 120,0 0,60 -120,0" fill="url(#spGlow)" opacity="0.25" />
                <polygon points="0,-80 100,-30 0,20 -100,-30" fill="url(#spGlow)" opacity="0.55" />
                <polygon points="0,-110 70,-75 0,-40 -70,-75" fill="#B14EFF" opacity="0.85" />
              </g>
              {/* pin */}
              <g transform="translate(200 70)">
                <circle cx="0" cy="0" r="22" fill="#FF007A" />
                <circle cx="0" cy="0" r="32" fill="none" stroke="#FF007A" strokeOpacity="0.4">
                  <animate attributeName="r" from="22" to="60" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.7" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
            </svg>
            <div className="sp-tag">
              <MapPin size={14} /> Bengaluru, IN
            </div>
            <a
              href="https://maps.google.com"
              target="_blank" rel="noreferrer"
              className="sp-plan"
              data-testid="plan-visit-btn"
            >
              Plan your visit →
            </a>
          </div>

          <div className="sp-cards">
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.title}
                className="sp-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="sp-card-icon"><h.Icon size={18} /></div>
                <div>
                  <div className="sp-card-t">{h.title}</div>
                  <div className="sp-card-b">{h.body}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}