import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.4, duration: 0.8, ease: 'easeOut' },
  },
};

export default function HeroSection({
  headline = 'Redefine tu Belleza',
  subheadline = 'Tratamientos de lujo para la mujer moderna',
  cta_text = 'Reservar Cita',
  cta_link = '#booking',
  image = 'https://images.pexels.com/photos/33412989/pexels-photo-33412989.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
}) {
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const SparklesIcon = Icons?.Sparkles || Icons.Star;

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#15131C] via-[#1e1a2e] to-[#0d0b14] z-0" />

      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[#FFD700] blur-[180px] opacity-20" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#c8a96e] blur-[160px] opacity-25" />
        <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full bg-[#FFD700] blur-[120px] opacity-10" />
      </div>

      <div className="absolute inset-0 z-0 opacity-5"
        style={{}}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFD700" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24 py-24 md:py-32">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 lg:gap-24">

          <div className="flex-1 flex flex-col items-start space-y-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFD700]/30 bg-[#FFD700]/10 backdrop-blur-md"
            >
              <SparklesIcon className="w-4 h-4 text-[#FFD700]" />
              <span className="font-jakarta text-xs font-semibold tracking-[0.2em] uppercase text-[#FFD700]">Estudio de Belleza Premium</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-jakarta text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight"
            >
              {headline.split(' ').map((word, i) => (
                <span key={i} className={i === headline.split(' ').length - 1 ? 'text-[#FFD700]' : ''}>
                  {word}{' '}
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="font-jakarta text-lg md:text-xl font-semibold text-[#FFD700] tracking-wide max-w-md"
            >
              {subheadline}
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="font-jakarta text-base text-white/60 leading-relaxed max-w-sm"
            >
              Entra en un mundo de elegancia refinada. Nuestros expertos combinan técnicas modernas con rituales atemporales para revelar tu versión más radiante.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2"
            >
              <motion.a
                href={cta_link}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FFD700] text-[#15131C] font-jakarta font-bold text-base tracking-wide overflow-hidden"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <span className="absolute inset-0 rounded-full bg-[#FFD700] blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                <CalendarIcon className="relative z-10 w-5 h-5" />
                <span className="relative z-10">{cta_text}</span>
              </motion.a>

              <motion.a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-jakarta font-medium text-base hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <span>Ver Servicios</span>
                <Icons.ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              className="flex items-center gap-8 pt-4 border-t border-white/10 w-full"
            >
              {[
                { value: '12+', label: 'Años de Experiencia' },
                { value: '3K+', label: 'Clientes Felices' },
                { value: '98%', label: 'Satisfacción' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-jakarta text-2xl font-extrabold text-[#FFD700]">{stat.value}</span>
                  <span className="font-jakarta text-xs text-white/50 tracking-wider uppercase">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="flex-1 flex justify-center items-center w-full"
          >
            <div className="relative w-full max-w-[520px]">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[#FFD700]/30 via-[#c8a96e]/20 to-transparent blur-2xl" />

              <div className="relative rounded-[20px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl">
                <img
                  src={image}
                  alt="Luxury salon interior"
                  className="w-full h-[480px] md:h-[560px] object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/600x560/1e1a2e/FFD700?text=Luxury+Salon';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#15131C]/80 via-transparent to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.6, ease: 'easeOut' }}
                  className="absolute bottom-6 left-6 right-6 p-5 rounded-[16px] bg-white/10 backdrop-blur-md border border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="font-jakarta text-xs text-white/60 uppercase tracking-widest">Próxima Disponible</span>
                      <span className="font-jakarta text-base font-bold text-white">Hoy a las 2:00 PM</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/40">
                      <span className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse" />
                      <span className="font-jakarta text-xs font-semibold text-[#FFD700]">Abierto Ahora</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5, ease: 'easeOut' }}
                className="absolute -right-6 top-12 p-4 rounded-[16px] bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center gap-2"
              >
                <Icons.Star className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" />
                <span className="font-jakarta text-xl font-extrabold text-white">4.9</span>
                <span className="font-jakarta text-[10px] text-white/50 uppercase tracking-wider">Valoración</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8, ease: 'easeOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-jakarta text-xs text-white/30 uppercase tracking-widest">Desliza</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <Icons.ChevronDown className="w-5 h-5 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}