import { Mail, ArrowUp } from 'lucide-react';
import { LinkedinIcon, GithubIcon, InstagramIcon } from './BrandIcons';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">
            Dhinakaran<span> C</span>
          </div>
          <p className="footer-tagline">
            Frontend Developer | Graphic Designer | AI & ML Student
          </p>

          <div className="footer-socials">
            <a href="#" className="footer-social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={18} />
            </a>
            <a href="#" className="footer-social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <GithubIcon size={18} />
            </a>
            <a href="#" className="footer-social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={18} />
            </a>
            <a href="mailto:dhina5567c@gmail.com.com" className="footer-social-link" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-bottom">
            <span className="footer-copyright">
              © 2026 Dhinakaran C
            </span>
            <button className="footer-back-to-top" onClick={scrollToTop} aria-label="Back to top">
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
