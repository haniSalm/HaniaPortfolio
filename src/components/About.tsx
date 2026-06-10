import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="pt-20 pb-20 scroll-mt-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sage-900/10 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-seashell-500/20 to-sage-500/20 rounded-2xl" />
                <div className="relative aspect-square rounded-2xl overflow-hidden glass">
                  <img
                    src="https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Coding workspace"
                    className="w-full h-full object-cover opacity-60"
                  />
                </div>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {/* <span className="text-seashell-400 font-mono text-sm tracking-wider">&lt;about&gt;</span> */}

              <h2 className="section-title mt-4">
                About <span className="gradient-text">Me</span>
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm an aspiring Full-Stack Developer passionate about web and app development. Through academic projects and personal work, I've gained experience in building responsive websites and full-stack applications using modern technologies. I enjoy solving problems, learning new tools, and turning ideas into practical solutions.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="glass rounded-lg p-4">
                <div className="text-3xl font-bold gradient-text">6+</div>
               <div className="text-gray-400 text-sm">Months Experience</div>
             </div>
                <div className="glass rounded-lg p-4">
                  <div className="text-3xl font-bold gradient-text">10+</div>
                  <div className="text-gray-400 text-sm">Projects Completed</div>
                </div>
              </div>

              {/* <span className="text-sage-400 font-mono text-sm tracking-wider mt-6 block">
                &lt;/about&gt;
              </span> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
