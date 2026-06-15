// Cleaned up imports: Completely removed Linkedin, Twitter, and Youtube from here
import { Globe, Mail, Phone } from 'lucide-react'
import './Footer.css'

const PAST_EVENTS = [
  { id: 'pe1', location: 'Dubai', year: '2024', url: '#' },
  { id: 'pe2', location: 'London', year: '2025', url: '#' },
]

const INITIATIVES = [
  { id: 'in1', title: 'EdTech Sandbox', url: '#' },
  { id: 'in2', title: 'Future Leaders Fellowship', url: '#' },
]

const EVENTBRITE_URL = "#"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="ft" data-testid="site-footer">
      <div className="container-x ft-top">
        <div className="ft-brand">
          <div className="ft-logo">
            <Globe className="spin-slow" size={22} /> 
            <span>EDUVERSE <em>SUMMIT SERIES</em> 2026</span>
          </div>
          <p className="ft-tagline">Where Ideas Inspire Impact. A global confluence of ed-tech leaders shaping the next decade of learning.</p>
          
          <div className="ft-social">
            {/* 1. LINKEDIN INLINE SVG */}
            <a href="#" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect width="4" height="12" x="2" y="9"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>

            {/* 2. TWITTER / X INLINE SVG */}
            <a href="#" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>

            {/* 3. INSTAGRAM INLINE SVG */}
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* 4. YOUTUBE INLINE SVG */}
            <a href="#" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
                <polygon points="10 15 15 12 10 9"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="ft-col">
          <h4>Summit</h4>
          <a href="#about">About</a>
          <a href="#why-attend">Why Attend</a>
          <a href="#theme">Themes</a>
          <a href="#partners">Partners</a>
          <a href="#touch">Contact</a>
        </div>

        <div className="ft-col">
          <h4>Past Events</h4>
          {PAST_EVENTS.map((p) => (
            <a key={p.id} href={p.url} target="_blank" rel="noreferrer">{p.location} {p.year}</a>
          ))}
        </div>

        <div className="ft-col">
          <h4>Initiatives</h4>
          {INITIATIVES.map((i) => (
            <a key={i.id} href={i.url} target="_blank" rel="noreferrer">{i.title}</a>
          ))}
          <a href={EVENTBRITE_URL} target="_blank" rel="noreferrer" className="ft-tickets">Book Tickets →</a>
        </div>

        <div className="ft-col">
          <h4>Reach Us</h4>
          <a href="mailto:hello@deveduverse.com"><Mail size={14}/> hello@deveduverse.com</a>
          <a href="tel:+919876543210"><Phone size={14}/> +91 98765 43210</a>
          <span>Bengaluru, India</span>
        </div>
      </div>

      <div className="ft-massive" aria-hidden>EDUVERSE</div>

      <div className="container-x ft-bottom">
        <span>© {year} Eduverse Summit Series. All rights reserved.</span>
        <span>Crafted in Bengaluru · 4 February 2026</span>
      </div>
    </footer>
  )
}