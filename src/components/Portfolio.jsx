import { useState } from 'react';
import { ExternalLink, Image, Globe, Layout, Crown, Dumbbell, Coffee, UtensilsCrossed, GraduationCap, BarChart3 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './Portfolio.css';

const PROJECTS = [
  {
    title: 'World Chess Day Poster',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    icon: <Crown size={48} />,
  },
  {
    title: "College Founder's Day Poster",
    category: 'poster',
    gradient: 'linear-gradient(135deg, #3b82f6, #10b981)',
    icon: <GraduationCap size={48} />,
  },
  {
    title: 'Freshers Day Poster',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
    icon: <Image size={48} />,
  },
  {
    title: 'AI Event Poster',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    icon: <BarChart3 size={48} />,
  },
  {
    title: 'Restaurant Promotion Poster',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    icon: <UtensilsCrossed size={48} />,
  },
  {
    title: 'Gym Advertisement',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #ef4444, #8b5cf6)',
    icon: <Dumbbell size={48} />,
  },
  {
    title: 'Coffee Shop Promotion',
    category: 'poster',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    icon: <Coffee size={48} />,
  },
  {
    title: 'Business Landing Page',
    category: 'web',
    gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    icon: <Globe size={48} />,
  },
  {
    title: 'Attendance Management Website',
    category: 'web',
    gradient: 'linear-gradient(135deg, #0284c7, #2563eb)',
    icon: <Globe size={48} />,
  },
  {
    title: 'Student Dashboard UI',
    category: 'ui',
    gradient: 'linear-gradient(135deg, #6366f1, #a855f7)',
    icon: <Layout size={48} />,
  },
];

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Posters', value: 'poster' },
  { label: 'Web', value: 'web' },
  { label: 'UI', value: 'ui' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  const categoryLabel = {
    poster: 'Poster Design',
    web: 'Web Development',
    ui: 'UI Design',
  };

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">My Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              A showcase of my recent design and development projects
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="portfolio-filters">
            {FILTERS.map(f => (
              <button
                key={f.value}
                className={`portfolio-filter-btn ${filter === f.value ? 'active' : ''}`}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="portfolio-grid">
          {filtered.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 80}>
              <div className="portfolio-card">
                <div className="portfolio-card-image">
                  <div
                    className="portfolio-card-gradient"
                    style={{ background: project.gradient }}
                  >
                    {project.icon}
                  </div>
                  <div className="portfolio-card-overlay">
                    <button className="btn btn-primary">
                      <ExternalLink size={16} />
                      View Project
                    </button>
                  </div>
                </div>
                <div className="portfolio-card-info">
                  <div className="portfolio-card-category">
                    {categoryLabel[project.category]}
                  </div>
                  <h3 className="portfolio-card-title">{project.title}</h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
