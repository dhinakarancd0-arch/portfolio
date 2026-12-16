import { useInView } from 'react-intersection-observer';

export default function ScrollReveal({ 
  children, 
  variant = 'up', 
  delay = 0, 
  threshold = 0.15,
  className = '' 
}) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
  });

  const variantClass = {
    up: 'reveal',
    left: 'reveal-left',
    right: 'reveal-right',
    scale: 'reveal-scale',
  }[variant] || 'reveal';

  return (
    <div
      ref={ref}
      className={`${variantClass} ${inView ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
