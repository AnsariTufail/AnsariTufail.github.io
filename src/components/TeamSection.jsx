import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Layers, Users } from 'lucide-react';
import { TEAM_COLLABORATORS } from '../data/resumeData';
import { getSafeExternalUrl } from '../utils/security';

export function TeamSection() {
  return (
    <section id="team" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow">06 · Collaborative Engineering</div>
          <h2 className="section-title">Engineering Team I Build With</h2>
          <p className="section-subtitle">
            When delivering full-cycle client platforms, I collaborate alongside dedicated Laravel backend engineers and QA automation specialists so UI, APIs, database architecture, and testing ship together cleanly.
          </p>
        </motion.div>

        <motion.div
          className="wp-featured-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div
              className="project-cat"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 6 }}
            >
              <Layers size={15} />
              <span>End-to-End Product Delivery</span>
            </div>
            <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.18rem' }}>
              Frontend UI · Laravel Backend · QA Automation
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 680 }}>
              Need a single React/WordPress specialist or a coordinated squad for a complete web application? We build together across frontend interfaces, REST APIs, and automated quality checks.
            </p>
          </div>
          <motion.a
            href="#contact"
            className="btn btn-primary btn-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Users size={15} />
            <span>Discuss a Team Project</span>
            <ArrowRight size={15} />
          </motion.a>
        </motion.div>

        <div className="team-grid">
          {TEAM_COLLABORATORS.map((member, idx) => {
            const safeUrl = getSafeExternalUrl(member.portfolioUrl);
            return (
              <motion.article
                key={member.id}
                className="project-card team-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className={`project-accent-strip accent-${member.accent}`} />

                <div className="team-card-body">
                  <div className="team-card-header">
                    <span className={`team-avatar accent-${member.accent}`} aria-hidden="true">
                      {member.initials}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <h3 className="team-name">{member.name}</h3>
                      <div className="team-role">{member.role}</div>
                    </div>
                  </div>

                  <div className="project-metric">{member.collaborationFocus}</div>

                  <p className="team-summary">{member.summary}</p>

                  <div className="pill-wrap project-stack">
                    {member.stack.map((tech) => (
                      <span key={tech} className="pill pill-mono">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <motion.a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%' }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>View Portfolio</span>
                      <ExternalLink size={14} />
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
