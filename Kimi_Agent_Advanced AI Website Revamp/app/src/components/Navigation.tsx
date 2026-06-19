import { useEffect, useState } from 'react';
import { Link, useLocation } from '../shims/react-router-dom';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 90);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', href: '/', sectionId: 'hero' },
    { label: 'Services', href: '/', sectionId: 'services' },
    { label: 'Projects', href: '/projects', sectionId: 'projects' },
    { label: 'Experience', href: '/experience' },
    { label: 'Contact', href: '/contact', sectionId: 'contact' },
  ];

  return (
    <nav
      className="fixed left-0 top-0 z-50 w-full transition-all duration-400"
      style={{
        height: '5rem',
        backgroundColor: scrolled ? 'rgba(16, 24, 43, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="mx-auto flex h-full max-w-[90rem] items-center justify-between px-6 lg:px-10">
        <div className="flex flex-col">
          <Link to="/" className="font-space text-base font-medium uppercase tracking-[0.12em] text-white">
            Tirtharaj Patil
          </Link>
          <span className="text-mono" style={{ color: '#888888', fontSize: '0.72rem' }}>
            Mechanical Design Freelancer
          </span>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) =>
            isHome && link.sectionId ? (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.sectionId)}
                className="cursor-pointer border-none bg-transparent text-label uppercase text-white/70 transition-opacity duration-300 hover:text-white"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-label uppercase text-white/70 transition-opacity duration-300 hover:text-white"
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="https://www.linkedin.com/in/nexus-engg-automation"
            target="_blank"
            rel="noreferrer"
            className="rounded px-5 py-2.5 font-space text-base font-normal text-white"
            style={{ backgroundColor: '#2a3244' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4a5163')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2a3244')}
          >
            Nexus LinkedIn
          </a>
        </div>

        <button
          className="flex cursor-pointer flex-col gap-1.5 border-none bg-transparent p-2 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block h-px w-6 bg-white transition-transform duration-300"
            style={{ transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none' }}
          />
          <span
            className="block h-px w-6 bg-white transition-opacity duration-300"
            style={{ opacity: mobileOpen ? 0 : 1 }}
          />
          <span
            className="block h-px w-6 bg-white transition-transform duration-300"
            style={{ transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none' }}
          />
        </button>
      </div>

      {mobileOpen && (
        <div
          className="absolute left-0 top-full flex w-full flex-col gap-4 px-6 py-6 md:hidden"
          style={{ backgroundColor: 'rgba(16, 24, 43, 0.96)', backdropFilter: 'blur(12px)' }}
        >
          {navLinks.map((link) =>
            isHome && link.sectionId ? (
              <button
                key={link.label}
                onClick={() => {
                  scrollToSection(link.sectionId);
                  setMobileOpen(false);
                }}
                className="cursor-pointer border-none bg-transparent text-left text-label uppercase text-white/70 transition-opacity duration-300 hover:text-white"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-label uppercase text-white/70 transition-opacity duration-300 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="https://www.linkedin.com/in/nexus-engg-automation"
            target="_blank"
            rel="noreferrer"
            className="mt-2 rounded px-5 py-2.5 text-center font-space text-base font-normal text-white"
            style={{ backgroundColor: '#2a3244' }}
            onClick={() => setMobileOpen(false)}
          >
            Nexus LinkedIn
          </a>
        </div>
      )}
    </nav>
  );
}
