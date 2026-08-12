import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Terminal } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onCommandPalette: () => void;
}

export default function Navbar({ onCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onCommandPalette]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled ? 'rgba(8, 8, 15, 0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
          transition: 'background 0.3s ease, border-color 0.3s ease, padding 0.3s ease',
          padding: scrolled ? '0.75rem 0' : '1.25rem 0',
        }}
      >
        <div
          className="section-container flex items-center justify-between"
          style={{ maxWidth: 'var(--container-max)' }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-1.5 font-display font-semibold text-sm tracking-wider"
            style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
          >
            <span style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>H</span>
            <span>S</span>
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              .dev
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg text-sm transition-all duration-200"
                  style={{
                    color: isActive ? 'var(--accent-bright)' : 'var(--text-secondary)',
                    background: isActive ? 'var(--accent-muted)' : 'transparent',
                    fontWeight: 400,
                    textDecoration: 'none',
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href.slice(1));
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={onCommandPalette}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-all duration-200"
              style={{
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
                fontFamily: 'JetBrains Mono, monospace',
                background: 'transparent',
              }}
              title="Command Palette (Ctrl+K)"
              aria-label="Open command palette"
            >
              <Terminal size={11} />
              <span>⌘K</span>
            </button>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: 'var(--accent-muted)',
                color: 'var(--accent-bright)',
                border: '1px solid var(--accent-border)',
                textDecoration: 'none',
              }}
              aria-label="Download Resume"
            >
              <Download size={13} />
              Resume
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-md"
            style={{ color: 'var(--text-secondary)', background: 'transparent', border: 'none', cursor: 'pointer' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 z-40 md:hidden"
            style={{
              top: '56px',
              background: 'rgba(8, 8, 15, 0.98)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
            }}
          >
            <div className="section-container py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="py-3 px-3 rounded-lg text-sm transition-colors duration-200"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => scrollTo(link.href.slice(1)), 150);
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', marginTop: '0.5rem', paddingTop: '0.75rem' }}>
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg text-sm font-medium"
                  style={{
                    background: 'var(--accent-muted)',
                    color: 'var(--accent-bright)',
                    border: '1px solid var(--accent-border)',
                    textDecoration: 'none',
                  }}
                >
                  <Download size={13} />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
