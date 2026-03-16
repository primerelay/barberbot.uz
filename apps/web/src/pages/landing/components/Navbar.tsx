import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useThemeStore } from '../../../store/themeStore';
import { Sun, Moon, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#features', label: 'Imkoniyatlar' },
  { href: '#how-it-works', label: 'Qanday ishlaydi' },
  { href: '#preview', label: "Ko'rish" },
  { href: '#pricing', label: 'Narxlar' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useThemeStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/90 backdrop-blur-md shadow-sm border-b border-surface-lighter'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="text-2xl font-bold text-accent">
            barberbot<span className="text-primary">.uz</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-muted hover:bg-surface-lighter transition-colors"
              aria-label="Mavzuni almashtirish"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link
              to="/private/admin/login"
              className="hidden sm:inline-flex items-center px-5 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors"
            >
              Kirish
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-muted hover:bg-surface-lighter rounded-lg transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-md border-t border-surface-lighter">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-muted hover:text-primary hover:bg-surface-lighter rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/private/admin/login"
              className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
            >
              Kirish
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
