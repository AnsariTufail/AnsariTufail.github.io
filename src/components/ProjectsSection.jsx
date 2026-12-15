import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cpu, LayoutDashboard, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/resumeData';
import { ProjectModal } from './ProjectModal';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Projects (7)' },
  { id: 'admin', label: 'Super Admin & Portals' },
  { id: 'security', label: 'Cybersecurity & CMS' },
  { id: 'iot', label: 'IoT & Telemetry' },
  { id: 'interactive', label: 'Interactive Web' },
];

function CategoryIcon({ category }) {
  switch (category) {
    case 'admin':
      return <LayoutDashboard size={17} />;
    case 'security':
      return <ShieldCheck size={17} />;
    case 'iot':
      return <Cpu size={17} />;
    case 'interactive':
      return <Sparkles size={17} />;
    default:
      return null;
  }
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow">04 · Featured Work</div>
          <h2 className="section-title">Enterprise Dashboards &amp; Web Applications</h2>
          <p className="section-subtitle">
            Frontend-driven React.js, TypeScript, and interactive web applications spanning Super Admin portals, cybersecurity CMS interfaces, IoT telemetry, and GSAP experiences.
          </p>
        </motion.div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by domain">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === tab.id}
              className={`filter-tab ${activeCategory === tab.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(tab.id)}
            >
              {activeCategory === tab.id && (
                <motion.span
                  layoutId="projectTabPill"
                  className="filter-tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
              >
                <div className={`project-accent-strip accent-${project.accent}`} />

                <div className="project-banner">
                  <div className="project-banner-top">
                    <span className="project-cat" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <CategoryIcon category={project.category} />
                      <span>{project.categoryLabel}</span>
                    </span>
                    <span className="project-metric">{project.highlightMetric}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <div className="project-body">
                  <p className="project-summary">{project.summary}</p>

                  <div className="pill-wrap project-stack">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech} className="pill pill-mono">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="pill pill-mono">+{project.stack.length - 5} more</span>
                    )}
                  </div>

                  <div className="project-footer">
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {project.bullets.length} key deliverables
                    </span>
                    <motion.button
                      type="button"
                      className="text-link-btn"
                      onClick={() => setSelectedProject(project)}
                      whileHover={{ x: 3 }}
                    >
                      <span>Architecture &amp; Details</span>
                      <ArrowUpRight size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
