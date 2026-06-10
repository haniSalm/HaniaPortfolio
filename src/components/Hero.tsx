import { useEffect, useState } from 'react';

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-seashell-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-400" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className={`opacity-0 ${mounted ? 'animate-fade-in' : ''}`}>
            <span className="inline-block px-4 py-2 glass rounded-full text-sm font-mono text-sage-400 mb-8">
              Welcome to my portfolio
            </span>
          </div>

          <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 opacity-0 ${mounted ? 'animate-slide-up animation-delay-200' : ''}`}>
            Hi, I'm <span className="gradient-text">Hania Salman</span>
          </h1>

          <p className={`text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 opacity-0 ${mounted ? 'animate-slide-up animation-delay-400' : ''}`}>
            Full-Stack Software Engineer
          </p>

          <p className={`text-lg text-gray-400 max-w-2xl mx-auto mb-12 opacity-0 ${mounted ? 'animate-slide-up animation-delay-400' : ''}`}>
            I develop scalable web applications using modern frontend and backend technologies to solve real-world problems.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 ${mounted ? 'animate-scale-in animation-delay-600' : ''}`}>
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-secondary">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
