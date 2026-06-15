import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Check, RefreshCw, Shield } from 'lucide-react'
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import confetti from 'canvas-confetti'
import './Touch.css'

const COUNTRIES = [
  'India','United States','United Kingdom','United Arab Emirates','Singapore','Australia',
  'Canada','Germany','France','Brazil','Nigeria','South Africa','Japan','Other'
]

const SPONSOR_TIERS = ['Title Sponsor', 'Platinum', 'Gold', 'Silver']

const newCaptcha = () => {
  const a = Math.floor(Math.random() * 9) + 2
  const b = Math.floor(Math.random() * 9) + 1
  return { a, b, answer: a + b }
}

const isValidEmail = (e) => /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(e)

export default function Touch() {
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '', org: '', country: '', sponsor: '', captcha: '',
  })
  const [errors, setErrors] = useState({})
  
  // FIXED: Pass the function directly into useState so it runs safely on initialization
  const [captcha, setCaptcha] = useState(newCaptcha)
  
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // FIXED: Removed the useEffect mount handler entirely to prevent cascading renders

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) e.fullName = 'Enter your full name'
    if (!form.phone || !isValidPhoneNumber(form.phone)) e.phone = 'Enter a valid phone number for your country'
    if (!isValidEmail(form.email)) e.email = 'Enter a valid work email'
    if (!form.org.trim()) e.org = 'Organisation is required'
    if (!form.country) e.country = 'Select your country'
    if (!form.sponsor) e.sponsor = 'Select an interest level'
    if (Number(form.captcha) !== captcha.answer) e.captcha = 'Captcha answer is incorrect'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#7000FF', '#B14EFF', '#00F0FF', '#FF007A'],
      })
      setForm({ fullName: '', phone: '', email: '', org: '', country: '', sponsor: '', captcha: '' })
      setCaptcha(newCaptcha())
      setTimeout(() => setSent(false), 6000)
    }, 800)
  }

  return (
    <section id="touch" className="tc-section" data-testid="contact-section">
      <div className="container-x tc-row">
        {/* Info column */}
        <motion.div
          className="tc-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="tc-eyebrow">— GET IN TOUCH</span>
          <h2 className="tc-title">Let&apos;s build the<br/><span className="neon-text">next chapter</span> together.</h2>
          <p className="tc-sub">Speak with our team about sponsorships, partnerships, speaking opportunities or media collaborations.</p>

          <div className="tc-info-list">
            <a className="tc-info-row" href="mailto:hello@deveduverse.com">
              <Mail size={18}/> <div><strong>Email</strong><span>hello@deveduverse.com</span></div>
            </a>
            <a className="tc-info-row" href="tel:+919876543210">
              <Phone size={18}/> <div><strong>Phone</strong><span>+91 98765 43210</span></div>
            </a>
            <div className="tc-info-row">
              <MapPin size={18}/> <div><strong>HQ</strong><span>Bengaluru, India</span></div>
            </div>
          </div>
        </motion.div>

        {/* Form column */}
        <motion.form
          className="tc-form"
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          data-testid="contact-form"
        >
          <div className="tc-grid">
            <Field label="Full Name" error={errors.fullName}>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                placeholder="Jane Doe"
                data-testid="form-fullname"
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="jane@university.edu"
                data-testid="form-email"
              />
            </Field>

            <Field label="Phone" error={errors.phone} full>
              <PhoneInput
                international
                defaultCountry="IN"
                value={form.phone}
                onChange={(v) => update('phone', v || '')}
                data-testid="form-phone"
              />
            </Field>

            <Field label="Organisation" error={errors.org}>
              <input
                type="text"
                value={form.org}
                onChange={(e) => update('org', e.target.value)}
                placeholder="Acme University"
                data-testid="form-org"
              />
            </Field>

            <Field label="Country" error={errors.country}>
              <select value={form.country} onChange={(e) => update('country', e.target.value)} data-testid="form-country">
                <option value="">Select country</option>
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <Field label="Sponsor Interest" error={errors.sponsor} full>
              <select value={form.sponsor} onChange={(e) => update('sponsor', e.target.value)} data-testid="form-sponsor">
                <option value="">Select interest level</option>
                {SPONSOR_TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
                <option value="Just attending">Just attending</option>
                <option value="Speaking">Speaking opportunity</option>
              </select>
            </Field>

            {/* Captcha */}
            <div className="tc-field tc-field--full">
              <label>
                <Shield size={14} /> Verify you&apos;re human
              </label>
              <div className="tc-captcha">
                <div className="tc-captcha-q" data-testid="captcha-question">
                  <span>{captcha.a}</span>
                  <span className="tc-captcha-op">+</span>
                  <span>{captcha.b}</span>
                  <span className="tc-captcha-eq">=</span>
                </div>
                <input
                  type="number"
                  value={form.captcha}
                  onChange={(e) => update('captcha', e.target.value)}
                  placeholder="?"
                  className="tc-captcha-input"
                  data-testid="form-captcha"
                />
                <button type="button" className="tc-captcha-refresh" onClick={() => { setCaptcha(newCaptcha()); update('captcha','') }} aria-label="Refresh captcha">
                  <RefreshCw size={16} />
                </button>
              </div>
              {errors.captcha && <span className="tc-err">{errors.captcha}</span>}
            </div>
          </div>

          <button type="submit" className="tc-submit pulse-glow" disabled={submitting} data-testid="form-submit">
            {sent ? (<><Check size={18}/> Sent — we&apos;ll be in touch</>) : submitting ? 'Sending…' : (<>Submit <Send size={16}/></>)}
          </button>
          <p className="tc-note">By submitting, you agree to be contacted about Eduverse Summit 2026. We never sell your data.</p>
        </motion.form>
      </div>
    </section>
  )
}

function Field({ label, error, full, children }) {
  return (
    <div className={`tc-field ${full ? 'tc-field--full' : ''}`}>
      <label>{label}</label>
      {children}
      {error && <span className="tc-err">{error}</span>}
    </div>
  )
}