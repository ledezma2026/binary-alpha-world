import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function Footer({ footer_links }) {
  const links = footer_links || [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '#services' },
    { label: 'About Us', route: '#about' },
    { label: 'Gallery', route: '#gallery' },
    { label: 'Pricing', route: '#pricing' },
    { label: 'Contact', route: '#contact' },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, route) => {
    if (route.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(route);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative w-full">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-[#15131C]/90 to-[#15131C]/70" />
      </div>

      <div
        className="relative z-10 border-t"
        style={{}}
      >
        <div
          className="w-full"
          style={{ borderTop: '0.5px solid rgba(255,215,0,0.35)' }}
        >
          <div
            className="backdrop-blur-xl bg-white/5 shadow-2xl"
            style={{ boxShadow: '0 -8px 40px rgba(0,0,0,0.45), 0 2px 0 rgba(255,215,0,0.08)' }}
          >
            <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-8 md:py-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-4">

                <motion.a
                  href="/"
                  className="flex items-center gap-2 shrink-0 group"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  aria-label="Salon home"
                >
                  <span className="font-jakarta text-xl font-bold tracking-tight text-white">
                    salon
                  </span>
                  <span
                    className="font-jakarta text-xl font-bold tracking-tight"
                    style={{ color: '#FFD700' }}
                  >
                    booking
                  </span>
                  <span
                    className="font-jakarta text-xs font-semibold tracking-[0.3em] uppercase mt-0.5 ml-0.5"
                    style={{ color: 'rgba(255,215,0,0.55)' }}
                  >
                    studio
                  </span>
                </motion.a>

                <nav
                  className="flex flex-wrap items-center gap-x-5 gap-y-2"
                  aria-label="Footer navigation"
                >
                  {links.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.route}
                      onClick={(e) => handleNavClick(e, link.route)}
                      className="font-jakarta text-xs font-medium tracking-wide text-white/60 hover:text-white transition-colors duration-300 relative group"
                      whileHover={{ y: -1 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                      {link.label}
                      <span
                        className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-px transition-all duration-300"
                        style={{ backgroundColor: '#FFD700' }}
                      />
                    </motion.a>
                  ))}
                </nav>

                <div className="flex flex-col gap-1.5 text-right">
                  <a
                    href="tel:+12125550199"
                    className="font-jakarta text-xs text-white/55 hover:text-white/90 transition-colors duration-200 flex items-center justify-end gap-1.5"
                    aria-label="Call us"
                  >
                    <Icons.Phone className="w-3 h-3" style={{ color: '#FFD700' }} />
                    +1 (212) 555-0199
                  </a>
                  <a
                    href="mailto:hello@salonbooking.studio"
                    className="font-jakarta text-xs text-white/55 hover:text-white/90 transition-colors duration-200 flex items-center justify-end gap-1.5"
                    aria-label="Email us"
                  >
                    <Icons.Mail className="w-3 h-3" style={{ color: '#FFD700' }} />
                    hello@salonbooking.studio
                  </a>
                  <span className="font-jakarta text-xs text-white/35 flex items-center justify-end gap-1.5">
                    <Icons.MapPin className="w-3 h-3" style={{ color: 'rgba(255,215,0,0.4)' }} />
                    Fifth Avenue, New York
                  </span>
                </div>
              </div>

              <div
                className="mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
              >
                <p className="font-jakarta text-xs text-white/30 tracking-wide">
                  &copy; {new Date().getFullYear()}{' '}
                  <span style={{ color: 'rgba(255,215,0,0.5)' }}>Salon Booking Studio</span>.
                  {' '}All rights reserved.
                </p>

                <div className="flex items-center gap-3">
                  <span className="font-jakarta text-xs text-white/25 tracking-widest uppercase hidden sm:block">
                    Crafted with care
                  </span>

                  <motion.button
                    onClick={handleScrollToTop}
                    className="flex items-center gap-2 font-jakarta text-xs font-semibold tracking-wide px-4 py-2 rounded-full border transition-all duration-300 group"
                    style={{
                      borderColor: 'rgba(255,215,0,0.35)',
                      color: 'rgba(255,215,0,0.75)',
                      backgroundColor: 'rgba(255,215,0,0.05)',
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    aria-label="Back to top"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,215,0,0.15)';
                      e.currentTarget.style.borderColor = 'rgba(255,215,0,0.7)';
                      e.currentTarget.style.color = '#FFD700';
                      e.currentTarget.style.boxShadow = '0 0 18px rgba(255,215,0,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255,215,0,0.05)';
                      e.currentTarget.style.borderColor = 'rgba(255,215,0,0.35)';
                      e.currentTarget.style.color = 'rgba(255,215,0,0.75)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <Icons.ArrowUp className="w-3.5 h-3.5" />
                    Back to top
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
