import { motion } from 'framer-motion'
import { Users, Handshake, Building2, Award } from 'lucide-react'
import './Partners.css'

// Hardcoded asset fallback replacing the missing config file dependency
const ASSETS = {
  partners: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop" // Corporate executive workshop / partnership context visual
}

const TIERS = [
  { tier: 'Title Sponsor', desc: 'Headline partnership with primary brand placement.', Icon: Award },
  { tier: 'Platinum',      desc: 'Premium stage time and curated networking suites.', Icon: Building2 },
  { tier: 'Gold',          desc: 'Co-branded sessions and exhibition presence.',     Icon: Handshake },
  { tier: 'Silver',        desc: 'Exhibitor zones and delegate engagement passes.',  Icon: Users },
]

export default function Partners() {
  return (
    <section id="partners" className="pn-section" data-testid="partners-section">
      <div className="container-x">
        <div className="pn-head">
          <span className="pn-eyebrow">— PARTNERS</span>
          <h2 className="pn-title">Stand alongside <span className="neon-text">global ed-tech leaders</span>.</h2>
          <p className="pn-sub">Partner tiers crafted to put your organisation in front of the most strategic audience in education.</p>
        </div>

        <div className="pn-row">
          <motion.div
            className="pn-visual"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.img
              src={ASSETS.partners}
              alt="Partner delegates discussion"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="pn-visual-glow" />
            <motion.div
              className="pn-orbit"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>

          <div className="pn-tiers">
            {TIERS.map((t, i) => (
              <motion.div
                key={t.tier}
                className="pn-tier"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ x: 6 }}
                data-testid={`tier-${t.tier.toLowerCase().replace(/\s/g,'-')}`}
              >
                <div className="pn-tier-icon"><t.Icon size={20} /></div>
                <div>
                  <div className="pn-tier-name">{t.tier}</div>
                  <div className="pn-tier-desc">{t.desc}</div>
                </div>
              </motion.div>
            ))}

            <a href="#touch" className="pn-cta pulse-glow" data-testid="partners-register">
              Register Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}