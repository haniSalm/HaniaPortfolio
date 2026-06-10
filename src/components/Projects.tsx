import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

const projects = [
    {
      title: 'AI Course Builder',
      description: 'AI-powered course generator using Django and LLM APIs to auto-generate personalized courses with outlines, lessons, quizzes, and assignments.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600',
      techs: ['Django', 'Python', 'React', 'LLM APIs'],
    },
    {
      title: 'Cricket Decision Review System',
      description: 'Simulated cricket DRS system using computer vision to analyze video input, track ball trajectory, and detect bat-ball contact.',
      image: 'https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=600',
      techs: ['Python', 'OpenCV', 'Computer Vision'],
    },
    {
      title: 'E-Learning Platform',
      description: 'Full-stack e-learning platform with JWT-based authentication, course management, and interactive learning features.',
      image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=600',
      techs: ['React', 'Django', 'JWT', 'MySQL'],
    },
    {
      title: 'Fake News Detection',
      description: 'ML model using NLP techniques for fake news classification with data preprocessing, feature engineering, and multiple classification models.',
      image: 'https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=600',
      techs: ['Python', 'NLP', 'Machine Learning'],
    },
    {
      title: 'Cinema Management System',
      description: 'Web-based cinema management system with scheduling, seat selection, and booking management features.',
      image: 'https://images.pexels.com/photos/7991486/pexels-photo-7991486.jpeg?auto=compress&cs=tinysrgb&w=600',
      techs: ['Django', 'HTML', 'CSS', 'MySQL'],
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="pt-20 pb-20 scroll-mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sage-900/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
        

          <h2 className={`section-title mt-4 transition-all duration-500 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Featured <span className="gradient-text">Work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group glass rounded-2xl overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-seashell-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techs.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-sage-900/30 text-sage-400 text-xs font-mono rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-500 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        </div>
      </div>
    </section>
  );
}
