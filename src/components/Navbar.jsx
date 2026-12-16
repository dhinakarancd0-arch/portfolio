import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a className="navbar-logo" href="#home" onClick={() => handleClick('#home')}>
          Dhinakaran<span> C</span>
        </a>

        <div className="navbar-links">
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              className={`navbar-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              onClick={() => handleClick(link.href)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          className={`navbar-hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-mobile ${mobileOpen ? 'open' : ''}`}>
          {NAV_LINKS.map(link => (
            <button
              key={link.href}
              className={`navbar-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              onClick={() => handleClick(link.href)}
            >
              {link.label}
            </button>
          ))}
          <button className="btn btn-primary navbar-cta" onClick={() => handleClick('#contact')}>
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
}
