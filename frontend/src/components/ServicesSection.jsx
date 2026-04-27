import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

function ServiceCard({ service }) {
  const IconComponent = Icons?.[service.icon] || Icons.Sparkles;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        boxShadow:
          '0 32px 64px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,215,0,0.18)',
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group relative flex flex-col gap-5 rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-white/5 via-transparent to-yellow-400/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-400/30 bg-yellow-400/10 shadow-lg shadow-yellow-400/10">
        <IconComponent
          size={26}
          className="text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]"
          strokeWidth={1.6}
        />
      </div>

      <div className="relative flex flex-col gap-2">
        <h3 className="font-jakarta text-lg font-semibold leading-snug text-white">
          {service.title}
        </h3>
        <p className="font-jakarta text-sm leading-relaxed text-gray-300/80">
          {service.description}
        </p>
      </div>

      <div className="relative mt-auto pt-2">
        <button
          className="group/btn inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-5 py-2 font-jakarta text-xs font-semibold uppercase tracking-widest text-yellow-400 transition-all duration-300 hover:border-yellow-400/70 hover:bg-yellow-400/20 hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]"
          aria-label={`Ver precios de ${service.title}`}
        >
          Ver Precios
          <Icons.ArrowRight
            size={13}
            className="transition-transform duration-300 group-hover/btn:translate-x-1"
          />
        </button>
      </div>
    </motion.div>
  );
}

function ServicesSection({ services = [] }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 md:py-32"
      aria-label="Nuestros Servicios"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-yellow-400/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-yellow-400/5 blur-[80px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-white/3 blur-[80px]" />
      </div>

      <div className="mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1.5 font-jakarta text-xs font-semibold uppercase tracking-[0.18em] text-yellow-400">
            <Icons.Sparkles size={12} strokeWidth={2} />
            Lo Que Ofrecemos
          </span>
          <h2 className="font-jakarta text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Creado para{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">
              Brillar
            </span>
          </h2>
          <p className="max-w-xl font-jakarta text-base leading-relaxed text-gray-400 md:text-lg">
            Cada tratamiento es un ritual — diseñado con precisión para revelar tu
            versión más luminosa.
          </p>
          <div className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {services.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <Icons.Ghost size={40} className="text-white/20" strokeWidth={1.2} />
            <p className="font-jakarta text-sm text-white/30">
              No hay servicios disponibles en este momento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesSection;
