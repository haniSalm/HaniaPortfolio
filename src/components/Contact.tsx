import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/haniSalm',
      icon: <FaGithub />,
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hania-salman-3878ba265/',
      icon: <FaLinkedin />,
    },
    {
      name: 'Email',
      url: 'mailto:haniasalman788@gmail.com',
      icon: <FaEnvelope />,
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="pt-20 pb-20 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-seashell-900/10 to-transparent" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2
          className={`section-title mt-4 transition-all duration-500 delay-100 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          Let's <span className="gradient-text">Connect</span>
        </h2>

        <p
          className={`text-gray-300 mt-6 mb-12 leading-relaxed transition-all duration-500 delay-200 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Open to Full-Stack Development opportunities. Let's build something
          great together.
        </p>

        <div
          className={`flex justify-center gap-4 transition-all duration-500 delay-300 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 glass rounded-xl text-gray-300 hover:text-seashell-400 hover:border-seashell-500/30 transition-all duration-300 font-medium"
            >
              <span className="text-lg">{link.icon}</span>
              {link.name}
            </a>
          ))}
        </div>

        <p
          className={`text-gray-500 mt-16 transition-all duration-500 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Looking forward to hearing from you.
        </p>
      </div>
    </section>
  );
}