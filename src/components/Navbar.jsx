import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[9990] transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(var(--navbar-bg, 10,10,10), 0.75)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#hero"
          className="font-display text-xl font-semibold tracking-widest"
          style={{ color: 'var(--color-accent)' }}
        >
          RK<span style={{ color: 'var(--color-text)' }}>.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">
              {l}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            data-cursor="hover"
            className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300"
            style={{ border: '1px solid var(--color-border)' }}
            aria-label="Toggle theme"
          >
            {isDark
              ? <Sun size={15} style={{ color: 'var(--color-accent)' }} />
              : <Moon size={15} style={{ color: 'var(--color-accent)' }} />
            }
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen(o => !o)}
            aria-label="Menu"
          >
            {open
              ? <X size={20} style={{ color: 'var(--color-text)' }} />
              : <Menu size={20} style={{ color: 'var(--color-text)' }} />
            }
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: open ? '320px' : '0',
          background: 'var(--color-surface)',
          borderBottom: open ? '1px solid var(--color-border)' : 'none',
        }}
      >
        <div className="flex flex-col px-6 py-6 gap-5">
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
