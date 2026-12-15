import { motion } from 'framer-motion';
import { Check, Copy, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { PROFILE } from '../data/resumeData';
import {
  isValidEmail,
  sanitizeMessage,
  sanitizeSingleLine,
} from '../utils/security';

const COOLDOWN_MS = 15000;
const MIN_HUMAN_INTERACTION_MS = 1500;

const DEFAULT_CLOUDFLARE_WORKER_URL =
  'https://tufail-portfolio-contact.tufailansari79.workers.dev/api/contact';

function resolveContactApiUrl() {
  const configured = (import.meta.env.VITE_CONTACT_API_URL || '').trim();
  if (!configured) {
    if (
      typeof window !== 'undefined' &&
      (window.location.hostname.endsWith('.github.io') ||
        window.location.hostname.endsWith('.pages.dev'))
    ) {
      return DEFAULT_CLOUDFLARE_WORKER_URL;
    }
    return '/api/contact';
  }
  if (configured.startsWith('/')) return configured;

  try {
    const parsed = new URL(configured);
    if (
      parsed.protocol === 'https:' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === 'localhost'
    ) {
      return parsed.toString();
    }
  } catch {
    // Fallback to same-origin endpoint if configured URL is invalid
  }

  return '/api/contact';
}

const CONTACT_API_URL = resolveContactApiUrl();

export function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mountedAtRef = useRef(Date.now());
  const lastSubmitAtRef = useRef(0);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setErrorMsg('');
    setStatusMsg('');
    setSubmitted(false);

    // Block automated bots filling hidden honeypot or submitting instantaneously
    if (honeypot.trim().length > 0) {
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < MIN_HUMAN_INTERACTION_MS) {
      setErrorMsg('Please review your details before submitting.');
      return;
    }

    const elapsedSinceLast = now - lastSubmitAtRef.current;
    if (lastSubmitAtRef.current > 0 && elapsedSinceLast < COOLDOWN_MS) {
      const waitSeconds = Math.ceil((COOLDOWN_MS - elapsedSinceLast) / 1000);
      setErrorMsg(`Please wait ${waitSeconds}s before sending another inquiry.`);
      return;
    }

    const cleanName = sanitizeSingleLine(name, 80);
    const cleanEmail = sanitizeSingleLine(senderEmail, 254);
    const cleanSubject = sanitizeSingleLine(subject, 120);
    const cleanMessage = sanitizeMessage(message, 1500);

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (cleanSubject.length < 3) {
      setErrorMsg('Please enter a clear subject (at least 3 characters).');
      return;
    }

    if (cleanMessage.length < 10) {
      setErrorMsg('Please enter a brief message (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          companyWebsite: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.error ||
            `Unable to send inquiry right now. Please email ${PROFILE.email} directly.`
        );
        return;
      }

      lastSubmitAtRef.current = Date.now();
      setName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
      setStatusMsg(data.message || 'Your inquiry has been sent successfully!');
      setSubmitted(true);
    } catch {
      setErrorMsg(
        `Network error while sending inquiry. Please try again or email ${PROFILE.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow">06 · Get In Touch</div>
          <h2 className="section-title">Let&apos;s Build Something Impactful</h2>
          <p className="section-subtitle">
            Looking for a Frontend Developer (React.js, TypeScript &amp; WordPress UI)? Reach out directly via email, phone, or the inquiry form below.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-cards">
            <motion.div
              className="contact-item"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${PROFILE.email}`} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                title="Copy email"
              >
                {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </motion.div>

            <motion.div
              className="contact-item"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <a href={PROFILE.phoneHref} className="contact-value">
                    +91 {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </motion.div>

            <motion.div
              className="contact-item"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <div className="contact-item-left">
                <div className="contact-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{PROFILE.location}</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.form
            className="surface-card"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
          >
            {/* Anti-bot honeypot field */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="contact-company-site">Company Website</label>
              <input
                id="contact-company-site"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>

              <div className="form-field full">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Frontend Developer Role / React.js Project"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-field full">
                <label htmlFor="contact-message">Project or Role Details</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={1500}
                  placeholder="Share your requirements, timeline, or role details..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <motion.button
                type="submit"
                className="btn btn-primary btn-shine"
                style={{ width: '100%' }}
                disabled={isSubmitting}
                whileHover={isSubmitting ? undefined : { scale: 1.01 }}
                whileTap={isSubmitting ? undefined : { scale: 0.98 }}
              >
                {isSubmitting ? (
                  <Loader2 size={16} className="spin" />
                ) : (
                  <Send size={16} />
                )}
                <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
              </motion.button>
            </div>

            {errorMsg && (
              <div className="form-error" role="alert">
                {errorMsg}
              </div>
            )}

            {submitted && (
              <div className="form-status" role="status">
                {statusMsg || `Your inquiry has been sent to ${PROFILE.email}.`}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
