import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Mail, MapPin } from 'lucide-react';
import { LinkedinIcon, GithubIcon, InstagramIcon } from './BrandIcons';
import ScrollReveal from './ScrollReveal';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);

    setFormData({
      name: '',
      email: '',
      message: '',
    });

  } catch (error) {
    console.error(error);
    alert('Failed to send message. Please try again.');
  }
};

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-subtitle">
              Have a project in mind? Let's discuss how I can help bring your vision to life.
            </p>
          </div>
        </ScrollReveal>

        <div className="contact-grid">
          <ScrollReveal variant="left">
            <div className="contact-info">
              <h2>Let's create something <span className="gradient-text">amazing</span></h2>
              <p>
                I'm always excited to take on new projects and collaborate with passionate 
                people. Whether you need a stunning poster, a modern website, or a complete 
                brand identity — I'm here to help.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <Mail size={18} />
                  </div>
                  <div className="contact-detail-text">
                    <span className="contact-detail-label">Email</span>
                    <span className="contact-detail-value">dhina5567c@gmail.com</span>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div className="contact-detail-text">
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">Tamil Nadu, India</span>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a href="https://www.linkedin.com/in/dinakaran-c-8b030a375" className="contact-social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={20} />
                </a>
                <a href="https://www.instagram.com/ft.dhina._" className="contact-social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon size={20} />
                </a>
                <a href="mailto:dhina5567c@gmail.com" className="contact-social-link" aria-label="Email">
                  <Mail size={20} />
                </a>
                <a href="https://github.com/dhinakarancd0-arch" className="contact-social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={20} />
                </a>
              </div>
            </div> 
          </ScrollReveal>

          <ScrollReveal variant="right">
            <div className="contact-form-wrapper glass-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="form-submit">
                  <button type="submit" className="btn btn-primary">
                    <Send size={18} />
                    {submitted ? 'Message Sent!' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
