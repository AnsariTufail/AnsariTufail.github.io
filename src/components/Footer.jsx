import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          © {new Date().getFullYear()} <strong>{PROFILE.name}</strong> · {PROFILE.location}
        </div>
        <a href="#top" className="btn btn-secondary btn-sm">
          <span>Back to Top</span>
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
