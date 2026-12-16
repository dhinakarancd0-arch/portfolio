import { Code, Palette, Layout, Lightbulb } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './About.css';

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">About Me</span>
            <h2 className="section-title">Passionate Creator & Developer</h2>
            <p className="section-subtitle">
              Turning ideas into stunning digital experiences
            </p>
          </div>
        </ScrollReveal>

        <div className="about-grid">
          <ScrollReveal variant="left">
            <div className="about-visual">
              <div className="about-card">
                <div className="about-card-inner">
                  <div className="about-card-icon">DC</div>
                  <span className="about-card-label">Dhinakaran C</span>
                </div>
                <div className="about-card-decoration"></div>
                <div className="about-card-dots">
                  <span></span><span></span><span></span>
                  <span></span><span></span><span></span>
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right">
            <div className="about-text-content">
              <h2>Building Digital <span className="gradient-text">Experiences</span></h2>
              <p>
                An AI & ML student passionate about frontend development and creative design. 
                I specialize in responsive websites, event posters, social media designs, and 
                modern user interfaces. My goal is to help businesses, colleges, and creators build 
                attractive digital experiences.
              </p>
              <p>
                Every project I take on is crafted with precision, creativity, and a deep understanding of 
                modern design trends to ensure maximum impact and engagement.
              </p>

              <div className="about-highlights">
                <div className="about-highlight-item">
                  <div className="about-highlight-icon"><Code size={18} /></div>
                  <span className="about-highlight-text">Frontend Development</span>
                </div>
                <div className="about-highlight-item">
                  <div className="about-highlight-icon"><Palette size={18} /></div>
                  <span className="about-highlight-text">Graphic Design</span>
                </div>
                <div className="about-highlight-item">
                  <div className="about-highlight-icon"><Layout size={18} /></div>
                  <span className="about-highlight-text">UI/UX Design</span>
                </div>
                <div className="about-highlight-item">
                  <div className="about-highlight-icon"><Lightbulb size={18} /></div>
                  <span className="about-highlight-text">Creative Solutions</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
