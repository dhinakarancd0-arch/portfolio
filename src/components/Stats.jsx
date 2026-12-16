import { useState, useEffect } from 'react';
import { Briefcase, Users, Clock, TrendingUp } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import ScrollReveal from './ScrollReveal';
import './Stats.css';

const STATS = [
  { icon: <Briefcase size={22} />, value: 15, suffix: '+', label: 'Projects Completed', iconClass: 'stat-icon-1' },
  { icon: <Users size={22} />, value: 5, suffix: '+', label: 'Happy Clients', iconClass: 'stat-icon-2' },
  { icon: <Clock size={22} />, value: 300, suffix: '+', label: 'Design Hours', iconClass: 'stat-icon-3' },
  { icon: <TrendingUp size={22} />, value: 2, suffix: '+ Years', label: 'Learning Journey', iconClass: 'stat-icon-4' },
];

function CountUp({ end, suffix, animate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, animate]);

  return <div className="stat-number">{count}{suffix}</div>;
}

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="stats section" ref={ref}>
      <div className="container">
        <ScrollReveal>
          <div className="stats-inner">
            <div className="stats-grid">
              {STATS.map((stat, index) => (
                <div className="stat-item" key={index}>
                  <div className={`stat-icon ${stat.iconClass}`}>
                    {stat.icon}
                  </div>
                  <CountUp end={stat.value} suffix={stat.suffix} animate={inView} />
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
