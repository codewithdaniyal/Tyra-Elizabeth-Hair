import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-cream shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Scissors className="w-5 h-5 text-copper group-hover:rotate-12 transition-transform" />
              <span
                className="text-xl italic text-copper"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Tyra Elizabeth Hair
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-copper ${
                    location.pathname === link.path
                      ? 'text-copper'
                      : isScrolled
                      ? 'text-espresso'
                      : 'text-cream'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/book"
                className="px-6 py-2.5 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-lg"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-espresso hover:bg-cream-dark' : 'text-cream hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-40 w-full max-w-sm bg-cream shadow-2xl md:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-6 pb-6">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                      location.pathname === link.path
                        ? 'bg-copper text-white'
                        : 'text-espresso hover:bg-cream-dark'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/book"
                  className="mt-4 px-6 py-4 bg-copper text-white rounded-lg font-medium text-center hover:bg-opacity-90 transition-all"
                >
                  Book Appointment
                </Link>
              </div>

              <div className="mt-auto pt-8 border-t border-taupe/20">
                <p className="text-sm text-taupe">
                  200 Hall Street, Offerton
                  <br />
                  Stockport, SK1 4JG
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-espresso/50 z-30 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
