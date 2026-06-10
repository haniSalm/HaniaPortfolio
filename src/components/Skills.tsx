import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  const skills = [
    {
      category: 'Frontend',
      techs: ['React', 'JavaScript', 'Flutter', 'HTML', 'CSS'],
    },
    {
      category: 'Backend',
      techs: ['Python', 'Django', 'REST APIs', 'Java', 'SpringBoot'],
    },
    {
      category: 'Tools',
      techs: ['Git', 'Firebase', 'Postman', 'Figma','Github'],
    },
    {
      category: 'Other',
      techs: ['Agile', 'Testing', 'Performance', 'Accessibility', 'API Integration'],
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="pt-20 pb-20 scroll-mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-seashell-900/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
        

          <h2 className={`section-title mt-4 transition-all duration-500 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.category}
              className={`glass rounded-xl p-6 transition-all duration-700 hover:scale-105 hover:border-seashell-500/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <h3 className="text-xl font-semibold mb-4 text-seashell-400">{skill.category}</h3>
              <ul className="space-y-3">
                {skill.techs.map((tech) => (
                  <li key={tech} className="flex items-center gap-2 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-sage-500" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-500 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        </div>
      </div>
    </section>
  );
}
