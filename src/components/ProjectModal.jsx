import { AnimatePresence, motion } from 'framer-motion';
import { Layers, X } from 'lucide-react';
import { useEffect } from 'react';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="project-cat" style={{ marginBottom: 6 }}>
                  {project.categoryLabel} · {project.highlightMetric}
                </div>
                <h3 id="modal-project-title" className="project-title" style={{ fontSize: '1.45rem' }}>
                  {project.title}
                </h3>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
              <motion.button
                type="button"
                className="icon-btn"
                onClick={onClose}
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Close project details"
              >
                <X size={18} />
              </motion.button>
            </div>

            <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>{project.summary}</p>

            <h4
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                margin: '18px 0 12px',
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
              }}
            >
              <Layers size={17} style={{ color: 'var(--accent)' }} />
              <span>Key Engineering Deliverables</span>
            </h4>

            <ul className="bullet-list" style={{ marginBottom: 22 }}>
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 10,
                }}
              >
                Technology Stack
              </div>
              <div className="pill-wrap">
                {project.stack.map((tech) => (
                  <span key={tech} className="pill pill-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
