import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import navigation from '../../data/navigation';
import social from '../../data/social';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-paper/90 backdrop-blur-sm border-b border-ink-900' : 'bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 md:h-14">
          <a href="#home" className="text-xs font-mono tracking-[0.2em] uppercase text-ink-400 hover:text-ink-200 transition-colors">
            Soledayo Fadakinte
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3 py-1.5 text-xs font-mono tracking-wider uppercase text-ink-600 hover:text-ink-300 transition-colors focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs !py-2 !px-4">
              Connect
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-3 text-ink-500 hover:text-ink-200 hover:bg-ink-900/50 transition-colors focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-paper/95 backdrop-blur-sm border-b border-ink-900">
          <div className="px-6 py-4 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-3 text-xs font-mono tracking-wider uppercase text-ink-500 hover:text-ink-200 hover:bg-ink-900/30 transition-colors min-h-[44px] flex items-center"
              >
                {item.name}
              </a>
            ))}
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs text-center mt-3 block"
              onClick={() => setMobileOpen(false)}
            >
              Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
