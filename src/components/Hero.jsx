import { Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Animated Background */}
      <div className="hero-bg"></div>
      <div className="hero-grid"></div>

      {/* Floating Shapes */}
      <div className="hero-shape hero-shape-1"></div>
      <div className="hero-shape hero-shape-2"></div>
      <div className="hero-shape hero-shape-3"></div>

      {/* Geometric Elements */}
      <div className="hero-geo hero-geo-1"></div>
      <div className="hero-geo hero-geo-2"></div>
      <div className="hero-geo hero-geo-3"></div>
      <div className="hero-geo hero-geo-4"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Available for Freelance Work
        </div>

        <h1 className="hero-title">
          Hi, I'm <span className="hero-title-highlight">Dhinakaran.</span>
        </h1>

        <p className="hero-description">
          I create modern websites, professional posters, social media graphics, 
          and creative digital experiences that help brands stand out.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
            <Sparkles size={18} />
            Hire Me
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('portfolio')}>
            View My Work
          </button>
        </div>
      </div>

      <div className="hero-scroll-indicator" onClick={() => scrollTo('about')}>
        <span>Scroll Down</span>
        <div className="hero-scroll-line"></div>
      </div>
    </section>
  );
}
