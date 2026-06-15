import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/tournament', label: 'Tournament' },
  { path: '/journey', label: 'Journey' },
  { path: '/community', label: 'Community' },
  { path: '/kit', label: 'Kit & Gear' },
  { path: '/schedule', label: 'Schedule' },
  { path: '/venue', label: 'Venue' },
  { path: '/faq', label: 'FAQ' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-dark shadow-2xl shadow-black/20' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 px-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-bright flex items-center justify-center shadow-lg shadow-gold/30">
                  <span className="text-navy font-black text-xl">A</span>
                </div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-gold/30 to-gold-bright/30 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <div className="font-display font-black text-white text-sm leading-none">ADNOC</div>
                <div className="font-display font-semibold text-gold text-xs leading-none">Sports Tournament 2026</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'text-gold bg-gold/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/schedule"
                className="hidden md:block btn-primary text-sm py-2 px-5"
              >
                View Schedule
              </Link>
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg glass"
                aria-label="Toggle menu"
              >
                <motion.span
                  className={`w-5 h-0.5 bg-white rounded block transition-all ${isMobileOpen ? 'rotate-45 translate-y-2' : ''}`}
                  animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 8 : 0 }}
                />
                <motion.span
                  className="w-5 h-0.5 bg-white rounded block"
                  animate={{ opacity: isMobileOpen ? 0 : 1 }}
                />
                <motion.span
                  className={`w-5 h-0.5 bg-white rounded block`}
                  animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -8 : 0 }}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-0.5 bg-gradient-to-r from-gold via-teal-brand to-gold opacity-60" />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-navy/95 backdrop-blur-xl" onClick={() => setIsMobileOpen(false)} />
            <motion.div
              className="absolute top-20 left-4 right-4 glass-dark rounded-2xl p-6"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl mb-1 transition-all ${
                      location.pathname === item.path
                        ? 'text-gold bg-gold/10'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-white/10">
                <Link to="/schedule" className="btn-primary w-full text-center block">
                  View Schedule
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
