import { motion } from 'framer-motion'
import { MapPin, ArrowUpRight } from 'lucide-react'
import './PastEvents.css'

// Direct configuration fallback to decouple from missing config.js module
const PAST_EVENTS = [
  { id: "v1", title: "Eduverse Europe", location: "London, UK", year: "2024", color: "#00F0FF", url: "#" },
  { id: "v2", title: "Eduverse North America", location: "New York, USA", year: "2024", color: "#B14EFF", url: "#" },
  { id: "v3", title: "Eduverse APAC", location: "Singapore", year: "2025", color: "#7000FF", url: "#" },
  { id: "v4", title: "Eduverse MEA", location: "Dubai, UAE", year: "2025", color: "#FF007A", url: "#" }
]

export default function PastEvents() {
  return (
    <section id="past-events" className="pe-section" data-testid="past-events-section">
      <div className="container-x">
        <div className="pe-head">
          <span className="pe-eyebrow">— OUR JOURNEY</span>
          <h2 className="pe-title">Stepping stones across <span className="neon-text">four continents</span>.</h2>
          <p className="pe-sub">Every prior edition added a new chapter. Here are the journeys that led us here.</p>
        </div>

        <div className="pe-path">
          {/* Glowing SVG track */}
          <svg className="pe-track" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="peTrack" x1="0" x2="1">
                <stop offset="0%" stopColor="#00F0FF" />
                <stop offset="40%" stopColor="#B14EFF" />
                <stop offset="70%" stopColor="#7000FF" />
                <stop offset="100%" stopColor="#FF007A" />
              </linearGradient>
            </defs>
            <path
              d="M 40 130 Q 250 30 450 130 T 850 130 T 1160 100"
              stroke="url(#peTrack)" strokeWidth="3" fill="none"
              strokeLinecap="round" strokeDasharray="6 14"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-200" dur="6s" repeatCount="indefinite" />
            </path>
          </svg>

          <div className="pe-grid">
            {PAST_EVENTS.map((p, i) => (
              <motion.a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className={`pe-card pe-card--${i % 2 === 0 ? 'up' : 'down'}`}
                style={{ '--accent': p.color }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -8 }}
                data-testid={`past-event-${p.id}`}
              >
                <div className="pe-card-step">{String(i + 1).padStart(2, '0')}</div>
                <div className="pe-card-icon"><MapPin size={20} /></div>
                <div className="pe-card-body">
                  <div className="pe-card-loc">{p.location}</div>
                  <div className="pe-card-title">{p.title}</div>
                  <div className="pe-card-year">{p.year}</div>
                </div>
                <ArrowUpRight size={18} className="pe-card-arr" />
                <div className="pe-card-glow" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}