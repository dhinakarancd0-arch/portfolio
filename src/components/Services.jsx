import { Image, Globe, Rocket, PenTool, FileText } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import ScrollReveal from './ScrollReveal';
import './Services.css';

const SERVICES = [
  {
    icon: <Image size={24} />,
    title: 'Poster Design',
    description: 'Professional event posters, advertisements, college posters, festival banners.',
    colorClass: 'service-icon-1',
  },
  {
    icon: <InstagramIcon size={24} />,
    title: 'Social Media Design',
    description: 'Instagram posts, stories, Facebook banners, promotional graphics.',
    colorClass: 'service-icon-2',
  },
  {
    icon: <Globe size={24} />,
    title: 'Frontend Development',
    description: 'Responsive websites using HTML, CSS, JavaScript, React.',
    colorClass: 'service-icon-3',
  },
  {
    icon: <Rocket size={24} />,
    title: 'Landing Page Design',
    description: 'Modern landing pages optimized for business and startups.',
    colorClass: 'service-icon-4',
  },
  {
    icon: <PenTool size={24} />,
    title: 'UI Design',
    description: 'Clean and attractive user interfaces.',
    colorClass: 'service-icon-5',
  },
  {
    icon: <FileText size={24} />,
    title: 'Canva Design',
    description: 'Certificates, invitations, banners and presentations.',
    colorClass: 'service-icon-6',
  },
];

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">What I Do</span>
            <h2 className="section-title">Services I Offer</h2>
            <p className="section-subtitle">
              From pixel-perfect designs to responsive websites — I deliver quality work that exceeds expectations.
            </p>
          </div>
        </ScrollReveal>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="service-card glass-card">
                <span className="service-card-number">0{index + 1}</span>
                <div className={`service-icon ${service.colorClass}`}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
