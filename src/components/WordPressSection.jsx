import { motion } from 'framer-motion';
import { ExternalLink, Globe, Sparkles } from 'lucide-react';
import { WORDPRESS_SITES } from '../data/resumeData';
import { getSafeExternalUrl } from '../utils/security';

export function WordPressSection() {
  return (
    <section id="wordpress" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow">05 · Selected WordPress Launches</div>
          <h2 className="section-title">33+ Custom WordPress Websites Delivered</h2>
          <p className="section-subtitle">
            Responsive, CMS-managed client websites built with Advanced Custom Fields (ACF), custom themes, Elementor, Oxygen, WPBakery, and WooCommerce across global industries.
          </p>
        </motion.div>

        <motion.div
          className="wp-featured-banner"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <div className="project-cat" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Sparkles size={15} />
              <span>Featured Dynamic ACF Architecture</span>
            </div>
            <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
              Ram Charan (DRC) — ram-charan.com
            </h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 680 }}>
              Built as a dynamic WordPress project using Advanced Custom Fields (ACF) with reusable CMS sections for profile, books, leadership library, insights, articles, videos, testimonials, and media features.
            </p>
          </div>
          <motion.a
            href={getSafeExternalUrl('https://ram-charan.com')}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn btn-primary btn-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Visit Live Site</span>
            <ExternalLink size={15} />
          </motion.a>
        </motion.div>

        <div className="wp-grid">
          {WORDPRESS_SITES.map((site, idx) => {
            const safeUrl = getSafeExternalUrl(site.url);
            return (
              <motion.a
                key={site.domain}
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="wp-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (idx % 5) * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div className="wp-domain-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <Globe size={16} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {site.domain}
                    </span>
                  </span>
                  <ExternalLink size={15} />
                </div>
                <div className="wp-sector">{site.sector}</div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
