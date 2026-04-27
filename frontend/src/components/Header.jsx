import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultNavLinks = [
  { label: 'Servicios', route: '#services' },
  { label: 'Nosotros', route: '#about' },
  { label: 'Galería', route: '#gallery' },
  { label: 'Precios', route: '#pricing' },
  { label: 'Contacto', route: '#contact' },
];

function Header({ nav_links = defaultNavLinks }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = nav_links.map((link) => link.route.replace('#', ''));
      let current = '';
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = `#${id}`;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [nav_links]);

  const handleNavClick = (e, route) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = route.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;
  const SparklesIcon = Icons.Sparkles;

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-xl bg-[#15131C]/70 border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)]'
          : 'backdrop-blur-md bg-[#15131C]/30 border-b border-white/5'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <motion.a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <span className="text-[#FFD700] opacity-90 group-hover:opacity-100 transition-opacity duration-300">
            <SparklesIcon size={20} strokeWidth={2} />
          </span>
          <span className="text-xl md:text-2xl font-bold tracking-tight font-jakarta text-white">
            salon<span className="text-[#FFD700]">.</span>luxe
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {nav_links.map((link, index) => {
            const isActive = activeSection === link.route;
            return (
              <motion.a
                key={link.route}
                href={link.route}
                onClick={(e) => handleNavClick(e, link.route)}
                className={`relative text-sm font-semibold font-jakarta tracking-wide transition-all duration-300 group ${
                  isActive ? 'text-[#FFD700]' : 'text-white/80 hover:text-white'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 + index * 0.07 }}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#FFD700] to-[#FFC200] transition-all duration-300 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-60'
                  }`}
                />
                {isActive && (
                  <span className="absolute inset-0 -mx-2 -my-1 rounded-[8px] bg-[#FFD700]/8 blur-sm" />
                )}
              </motion.a>
            );
          })}

          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-2 px-5 py-2.5 rounded-[20px] bg-gradient-to-r from-[#FFD700] to-[#FFC200] text-[#15131C] text-sm font-bold font-jakarta tracking-wide shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_32px_rgba(255,215,0,0.55)] hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.55 }}
            whileTap={{ scale: 0.97 }}
          >
            Reservar
          </motion.a>
        </nav>

        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-[12px] bg-white/8 border border-white/10 text-white hover:bg-white/15 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFD700]/50"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <XIcon size={18} strokeWidth={2.5} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <MenuIcon size={18} strokeWidth={2.5} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="md:hidden overflow-hidden backdrop-blur-xl bg-[#15131C]/85 border-t border-white/8"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col gap-2">
              {nav_links.map((link, index) => {
                const isActive = activeSection === link.route;
                return (
                  <motion.a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => handleNavClick(e, link.route)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-[14px] font-semibold font-jakarta text-sm tracking-wide transition-all duration-250 ${
                      isActive
                        ? 'bg-[#FFD700]/12 text-[#FFD700] border border-[#FFD700]/25'
                        : 'text-white/80 hover:text-white hover:bg-white/6 border border-transparent'
                    }`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.06 }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] shadow-[0_0_8px_rgba(255,215,0,0.8)]" />
                    )}
                  </motion.a>
                );
              })}

              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-3 px-6 py-4 rounded-[20px] bg-gradient-to-r from-[#FFD700] to-[#FFC200] text-[#15131C] text-sm font-bold font-jakarta tracking-wide text-center shadow-[0_4px_24px_rgba(255,215,0,0.35)] hover:shadow-[0_4px_32px_rgba(255,215,0,0.55)] transition-all duration-300"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut', delay: nav_links.length * 0.06 + 0.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Reservar
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;
