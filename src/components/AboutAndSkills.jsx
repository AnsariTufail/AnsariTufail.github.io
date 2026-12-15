import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, Code2, GraduationCap, Languages } from 'lucide-react';
import { useState } from 'react';
import { EDUCATION, PROFILE, SKILL_CATEGORIES } from '../data/resumeData';

const CORE_STRENGTHS = [
  'Reusable Component Architecture',
  'Redux Toolkit & RTK Query APIs',
  'RBAC, JWT & Auth Flow UI',
  'Responsive UI & Theme Systems',
  'Data Visualization & Telemetry',
  'Dynamic WordPress & ACF CMS',
];

export function AboutAndSkills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="section-eyebrow">01 · About &amp; Credentials</div>
            <h2 className="section-title">Crafting Scalable Frontend Interfaces &amp; Interactive Experiences</h2>
            <p className="section-subtitle">
              Combining precision React.js &amp; TypeScript component architecture with dynamic WordPress &amp; ACF frontend engineering.
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div
              className="surface-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
            >
              <h3 className="card-heading">
                <Code2 size={20} />
                <span>Frontend Profile</span>
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{PROFILE.summary}</p>

              <div className="strength-list">
                {CORE_STRENGTHS.map((strength) => (
                  <motion.div
                    key={strength}
                    className="strength-item"
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  >
                    <CheckCircle2 size={16} />
                    <span>{strength}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="surface-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <h3 className="card-heading">
                <GraduationCap size={20} />
                <span>Education &amp; Certification</span>
              </h3>

              <div className="edu-list">
                {EDUCATION.map((item) => (
                  <div key={item.title} className="edu-item">
                    <div>
                      <div className="edu-title">
                        {item.type === 'certification' && (
                          <Award
                            size={15}
                            style={{ display: 'inline', marginRight: 6, color: 'var(--accent)', verticalAlign: 'text-bottom' }}
                          />
                        )}
                        {item.title}
                      </div>
                      <div className="edu-inst">{item.institution}</div>
                    </div>
                    <span className="year-badge">{item.year}</span>
                  </div>
                ))}
              </div>

              <div className="languages-row">
                <Languages size={17} style={{ color: 'var(--accent)' }} />
                <span className="lang-label">Languages:</span>
                {PROFILE.languages.map((lang) => (
                  <span key={lang} className="pill">
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="section-eyebrow">02 · Technical Stack</div>
            <h2 className="section-title">Frontend Tools, Frameworks &amp; Platforms</h2>
            <p className="section-subtitle">
              Production-tested technologies across UI frameworks, state management, interactive animations, API integration, and CMS ecosystems.
            </p>
          </motion.div>

          <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              {selectedCategory === 'all' && (
                <motion.span
                  layoutId="skillsTabPill"
                  className="filter-tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              All Skills
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {selectedCategory === cat.id && (
                  <motion.span
                    layoutId="skillsTabPill"
                    className="filter-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div layout className="skills-grid">
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category) => (
                <motion.div
                  layout
                  key={category.id}
                  className="skill-card"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -8 }}
                  transition={{ duration: 0.28 }}
                  whileHover={{ y: -4 }}
                >
                  <h3 className="skill-card-title">{category.label}</h3>
                  <div className="pill-wrap">
                    {category.items.map((skill) => (
                      <span key={skill} className="pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
