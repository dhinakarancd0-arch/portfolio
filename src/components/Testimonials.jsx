import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    text: "Excellent communication and outstanding poster design.",
    name: 'Arun Kumar',
    role: 'Event Coordinator',
    avatar: 'AK',
    avatarClass: 'testimonial-avatar-1',
    stars: 5,
  },
  {
    text: "Delivered exactly what we needed before deadline.",
    name: 'Priya Sharma',
    role: 'Startup Founder',
    avatar: 'PS',
    avatarClass: 'testimonial-avatar-2',
    stars: 5,
  },
  {
    text: "Highly recommended for modern website development.",
    name: 'Ravi Menon',
    role: 'Business Owner',
    avatar: 'RM',
    avatarClass: 'testimonial-avatar-3',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Clients Say</h2>
            <p className="section-subtitle">
              Feedback from people I've had the pleasure of working with
            </p>
          </div>
        </ScrollReveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="testimonial-card glass-card">
                <div className="testimonial-quote-icon">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-stars">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} size={16} className="testimonial-star" fill="#f59e0b" />
                  ))}
                </div>
                <div className="testimonial-author">
                  <div className={`testimonial-avatar ${testimonial.avatarClass}`}>
                    {testimonial.avatar}
                  </div>
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
