import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import navigation from '../../data/navigation';
import social from '../../data/social';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const ids = navigation.map((item) => item.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);

      const readingLine = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= readingLine) current = id;
      });
      setActive(`#${current}`);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-base ${
        scrolled ? 'border-b border-ink-900 bg-paper/90 backdrop-blur-sm' : 'bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between md:h-14">
          <a
            href="#home"
            className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-400 transition-colors duration-fast hover:text-ink-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600"
          >
            Soledayo Fadakinte
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navigation.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3 py-1.5 font-mono text-2xs uppercase tracking-wider transition-colors duration-fast focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600 ${
                    isActive ? 'text-ink-100' : 'text-ink-600 hover:text-ink-300'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-brass-500 transition-transform duration-base ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-4 !py-2 text-xs"
            >
              Connect
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center p-3 text-ink-500 transition-colors duration-fast hover:bg-paper-100 hover:text-ink-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="h-px w-full bg-ink-900">
        <div
          className="h-px origin-left bg-brass-600 transition-[width] duration-base ease-out"
          style={{ width: `${progress * 100}%` }}
          role="presentation"
        />
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="border-b border-ink-900 bg-paper/95 backdrop-blur-sm md:hidden">
          <nav className="space-y-1 px-6 py-4" aria-label="Mobile">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center px-3 py-3 font-mono text-2xs uppercase tracking-wider text-ink-500 transition-colors duration-fast hover:bg-paper-100 hover:text-ink-200"
              >
                {item.name}
              </a>
            ))}
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 block text-center text-xs"
              onClick={() => setMobileOpen(false)}
            >
              Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
