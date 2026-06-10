import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  const education = [
    {
      degree: 'Bachelors in Computer Science',
      institution: 'National University of Computer and Emerging Sciences (FAST-NUCES)',
      location: 'Lahore, Pakistan',
      period: '2022 – 2026',
      highlights: [
        'Data Structures & Algorithms',
        'Software Engineering',
        'Advance Database Systems',
        'Artificial Intelligence',
      ],
    },
  ];

  return (
    <section id="education" ref={sectionRef} className="pt-20 pb-20 scroll-mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sage-900/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          
          <h2 className={`section-title mt-4 transition-all duration-500 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Academic <span className="gradient-text">Background</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((item, index) => (
            <div
              key={item.degree}
              className={`glass rounded-xl p-8 transition-all duration-700 hover:scale-[1.01] hover:border-seashell-500/30 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(index + 2) * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-1">{item.degree}</h3>
                  <p className="text-seashell-400 font-mono text-sm mb-2">{item.institution}</p>
                  <p className="text-gray-400 text-sm mb-5">{item.location}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 font-mono text-xs">
                    {item.period}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-gray-500 font-mono text-xs mb-3 tracking-wider uppercase">Key Courses</p>
                <div className="flex flex-wrap gap-4">
                  {item.highlights.map((h) => (
                    <span key={h} className="flex items-center gap-2 text-gray-300 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-sage-500 shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-500 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        </div>
      </div>
    </section>
  );
}