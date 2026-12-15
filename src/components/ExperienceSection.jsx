import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/resumeData';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow">03 · Career Journey</div>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Progression from WordPress UI engineering and custom ACF architectures to enterprise React.js &amp; TypeScript frontend applications.
          </p>
        </motion.div>

        <div className="timeline">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.role}-${exp.period}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <motion.div
                className="surface-card"
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <div className="exp-top">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      <Briefcase
                        size={14}
                        style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }}
                      />
                      {exp.company}
                    </div>
                  </div>
                  <span className={`exp-period ${exp.current ? 'current' : ''}`}>{exp.period}</span>
                </div>

                <ul className="bullet-list">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
