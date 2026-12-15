import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MARQUEE_STACK, PROFILE, RESUME_PDF_FILENAME, RESUME_PDF_URL } from '../data/resumeData';

const ROTATING_ROLES = [
  'React.js & TypeScript Frontend Engineer',
  'Super Admin & Telemetry UI Architect',
  'Interactive Web & GSAP Animation Builder',
  'WordPress & ACF Frontend Specialist',
];

const HERO_PANELS = [
  { id: 'stack', label: 'Stack' },
  { id: 'arch', label: 'UI Craft' },
];

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [sideTab, setSideTab] = useState('stack');

  useEffect(() => {
    const target = ROTATING_ROLES[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = target.slice(0, displayedRole.length + 1);
          setDisplayedRole(next);
          if (next === target) {
            setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          const next = target.slice(0, Math.max(0, displayedRole.length - 1));
          setDisplayedRole(next);
          if (next.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
          }
        }
      },
      isDeleting ? 32 : 56
    );

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-bento">
          <motion.div
            className="hero-main-card"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="availability-pill">
              <span className="pulse-dot" />
              <span>Available for Frontend Developer Roles · Mumbai</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
            </h1>

            <p className="hero-role" aria-live="polite">
              <span>{displayedRole || PROFILE.title}</span>
              <span className="typing-cursor" aria-hidden="true">|</span>
            </p>

            <p className="hero-summary">{PROFILE.summary}</p>

            <div className="hero-cta-row">
              <motion.a
                href="#projects"
                className="btn btn-primary btn-shine"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Explore Projects</span>
                <ArrowRight size={17} />
              </motion.a>

              <motion.a
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                className="btn btn-secondary"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={17} />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                href="#contact"
                className="btn btn-secondary"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail size={17} />
                <span>Contact Me</span>
              </motion.a>

              <motion.button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </motion.button>
            </div>

            <div className="hero-meta-row">
              <a href={PROFILE.phoneHref} className="hero-meta-item">
                <Phone size={15} />
                <span>+91 {PROFILE.phone}</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hero-meta-item">
                <Mail size={15} />
                <span>{PROFILE.email}</span>
              </a>
              <span className="hero-meta-item">
                <MapPin size={15} />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          <motion.aside
            className="hero-side-card"
            aria-label="Frontend architecture overview"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-card-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="hero-tab-strip" role="tablist" aria-label="Profile preview tabs">
                {HERO_PANELS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={sideTab === tab.id}
                    className={`hero-mini-tab ${sideTab === tab.id ? 'active' : ''}`}
                    onClick={() => setSideTab(tab.id)}
                  >
                    {sideTab === tab.id && (
                      <motion.span
                        layoutId="heroMiniTab"
                        className="hero-mini-tab-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      />
                    )}
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-card-body">
              <AnimatePresence mode="wait">
                {sideTab === 'stack' ? (
                  <motion.pre
                    key="stack"
                    className="code-block"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <code>
                      <span className="code-type">const</span> tufail = {'{\n'}
                      {'  '}
                      <span className="code-key">role</span>:{' '}
                      <span className="code-str">&quot;Frontend Developer&quot;</span>,{'\n'}
                      {'  '}
                      <span className="code-key">core</span>: [
                      <span className="code-str">&quot;React 18/19&quot;</span>,{' '}
                      <span className="code-str">&quot;JS / TS&quot;</span>,{' '}
                      <span className="code-str">&quot;Next.js&quot;</span>],{'\n'}
                      {'  '}
                      <span className="code-key">state</span>: [
                      <span className="code-str">&quot;Redux Toolkit&quot;</span>,{' '}
                      <span className="code-str">&quot;RTK Query&quot;</span>],{'\n'}
                      {'  '}
                      <span className="code-key">uiSystems</span>: [
                      <span className="code-str">&quot;Radix UI&quot;</span>,{' '}
                      <span className="code-str">&quot;Chakra&quot;</span>,{' '}
                      <span className="code-str">&quot;MUI&quot;</span>],{'\n'}
                      {'  '}
                      <span className="code-key">motion</span>:{' '}
                      <span className="code-str">&quot;Framer Motion · GSAP&quot;</span>
                      {'\n}'};
                    </code>
                  </motion.pre>
                ) : (
                  <motion.pre
                    key="arch"
                    className="code-block"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <code>
                      <span className="code-type">const</span> uiCraft = {'{\n'}
                      {'  '}
                      <span className="code-key">dashboards</span>:{' '}
                      <span className="code-str">&quot;RBAC · 20-70+ Modules&quot;</span>,{'\n'}
                      {'  '}
                      <span className="code-key">dataViz</span>: [
                      <span className="code-str">&quot;Highcharts&quot;</span>,{' '}
                      <span className="code-str">&quot;Recharts&quot;</span>,{' '}
                      <span className="code-str">&quot;D3&quot;</span>],{'\n'}
                      {'  '}
                      <span className="code-key">i18n</span>:{' '}
                      <span className="code-str">&quot;English / Arabic RTL&quot;</span>,{'\n'}
                      {'  '}
                      <span className="code-key">wordpress</span>:{' '}
                      <span className="code-str">&quot;33+ Live ACF Sites&quot;</span>
                      {'\n}'};
                    </code>
                  </motion.pre>
                )}
              </AnimatePresence>

              <div className="mini-metrics">
                <div className="mini-metric">
                  <div className="mini-metric-val">RBAC &amp; Flows</div>
                  <div className="mini-metric-lbl">Protected Routes &amp; Auth UI</div>
                </div>
                <div className="mini-metric">
                  <div className="mini-metric-val">Real-Time UI</div>
                  <div className="mini-metric-lbl">Socket.IO, Charts &amp; Gauges</div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        <div className="stats-strip">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.07 }}
              whileHover={{ y: -4 }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="marquee-wrap" aria-label="Core frontend technologies">
        <div className="marquee-track">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
            <span key={`${tech}-${idx}`} className="marquee-item">
              <span className="marquee-dot" aria-hidden="true" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
