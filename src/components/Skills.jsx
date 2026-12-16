import { Code, Palette, GitBranch } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import ScrollReveal from './ScrollReveal';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: <Code size={20} />,
    iconClass: 'skills-category-icon-1',
    fillClass: 'skill-bar-fill-1',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 75 },
      { name: 'Responsive Design', level: 92 },
    ],
  },
  {
    title: 'Design',
    icon: <Palette size={20} />,
    iconClass: 'skills-category-icon-2',
    fillClass: 'skill-bar-fill-2',
    skills: [
      { name: 'Canva', level: 95 },
      { name: 'Figma', level: 78 },
      { name: 'Photopea', level: 72 },
    ],
  },
  {
    title: 'Other',
    icon: <GitBranch size={20} />,
    iconClass: 'skills-category-icon-3',
    fillClass: 'skill-bar-fill-3',
    skills: [
      { name: 'Git', level: 80 },
      { name: 'GitHub', level: 85 },
      { name: 'UI/UX Basics', level: 75 },
    ],
  },
];

function SkillBar({ name, level, fillClass, animate }) {
  return (
    <div className="skill-item">
      <div className="skill-info">
        <span className="skill-name">{name}</span>
        <span className="skill-percentage">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className={`skill-bar-fill ${fillClass}`}
          style={{ width: animate ? `${level}%` : '0%' }}
        ></div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">My Expertise</span>
            <h2 className="section-title">Skills & Technologies</h2>
            <p className="section-subtitle">
              Tools and technologies I use to bring ideas to life
            </p>
          </div>
        </ScrollReveal>

        <div className="skills-grid" ref={ref}>
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <ScrollReveal key={category.title} delay={catIndex * 150}>
              <div className="skills-category glass-card">
                <div className="skills-category-header">
                  <div className={`skills-category-icon ${category.iconClass}`}>
                    {category.icon}
                  </div>
                  <h3 className="skills-category-title">{category.title}</h3>
                </div>

                {category.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    fillClass={category.fillClass}
                    animate={inView}
                  />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
