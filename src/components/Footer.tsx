export function Footer() {
  return (
    <footer className="py-8 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} HS. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/haniSalm" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-seashell-400 transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/hania-salman-3878ba265/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-seashell-400 transition-colors">
              LinkedIn
            </a>
            <a href="mailto:haniasalman788@gmail.com" className="text-gray-400 hover:text-seashell-400 transition-colors">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
