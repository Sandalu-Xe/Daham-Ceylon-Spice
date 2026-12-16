import { navigation } from '../../config/site';
import { useState, useEffect, memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar = memo(({ isDark, toggleTheme }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
        isScrolled || location.pathname !== '/'
          ? 'bg-brand-dark/90 backdrop-blur-md py-3 shadow-lg'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-12 w-auto flex items-center justify-center">
            <img
              src="/assets/images/optimized/logo-192.webp"
              alt="Daham Ceylon Spice Logo"
              className="h-full w-auto object-contain"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-sm sm:text-xl font-bold tracking-tighter text-brand-gold uppercase">
            Daham Ceylon <span className="text-white">Spice</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-5">
          {navigation.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              aria-current={location.pathname === link.href ? 'page' : undefined}
              className={cn(
                'text-xs font-medium uppercase tracking-widest transition-colors',
                location.pathname === link.href
                  ? 'text-brand-gold'
                  : 'text-white/80 hover:text-brand-gold',
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link
            to="/contact"
            className="hidden sm:block px-6 py-2 bg-brand-gold text-brand-dark text-xs font-bold uppercase tracking-widest hover:bg-brand-mustard transition-all transform hover:scale-105 text-center"
          >
            Inquire
          </Link>
          <button
            className="xl:hidden text-white"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-dark border-t border-white/10 p-6 xl:hidden flex flex-col gap-4"
          >
            {navigation.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  'text-lg font-medium transition-colors',
                  location.pathname === link.href
                    ? 'text-brand-gold'
                    : 'text-white/80 hover:text-brand-gold',
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-brand-gold text-brand-dark font-bold uppercase tracking-widest text-center block"
            >
              Inquire Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
});

export default Navbar;
