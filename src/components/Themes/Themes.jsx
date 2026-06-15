import { motion } from 'framer-motion'
import { Globe, Cpu, Award, Users, GraduationCap, Star } from 'lucide-react'
import './Themes.css'

// Configuration data layer mapping out the 5 core conversations
const THEMES = [
  { title: "Transnational Learning", body: "Building borderless education frameworks, dual-degree systems, and global campus networks.", glyph: "Globe", accent: "#00F0FF" },
  { title: "Generative AI & Tech", body: "Implementing smart AI agents, automated evaluations, and intelligent tutoring systems safely.", glyph: "Cpu", accent: "#B14EFF" },
  { title: "Policy & Inclusivity", body: "Reforming strict accreditation models while lowering barriers to premium academic paths.", glyph: "Award", accent: "#7000FF" },
  { title: "Leadership Networks", body: "Connecting global deans, startup founders, and government venture teams.", glyph: "Users", accent: "#FF007A" },
  { title: "Future of Curriculum", body: "Transitioning traditional systems toward skill-mapped micro-credentials.", glyph: "GraduationCap", accent: "#FFBD2E" }
]

// Safe direct mapping of icon strings to Lucide elements
const iconMap = {
  Globe,
  Cpu,
  Award,
  Users,
  GraduationCap
}

const DOUBLED = [...THEMES, ...THEMES] // Generates a dual-array sequence for endless loop rendering

export default function Theme() {
  return (
    <section id="theme" className="th-section" data-testid="themes-section">
      <div className="container-x th-head">
        <span className="th-eyebrow">— SUMMIT THEMES</span>
        <h2 className="th-title">Five conversations that will define <span className="neon-text">the next decade</span>.</h2>
      </div>

      <div className="th-marquee-wrap">
        <motion.div
          className="th-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        >
          {DOUBLED.map((th, i) => {
            const Icon = iconMap[th.glyph] || Star
            return (
              <article
                key={i}
                className="th-card"
                style={{ '--accent': th.accent, '--offset': `${(i % 5) * 12 - 24}px` }}
                data-testid={`theme-card-${i}`}
              >
                <div className="th-card-icon"><Icon size={22} /></div>
                <h3 className="th-card-title">{th.title}</h3>
                <p className="th-card-body">{th.body}</p>
                <div className="th-card-line" />
                <div className="th-card-orb" />
              </article>
            )
          })}
        </motion.div>
        
        {/* Shadow masking filters */}
        <div className="th-fade th-fade--l" />
        <div className="th-fade th-fade--r" />
      </div>
    </section>
  )
}