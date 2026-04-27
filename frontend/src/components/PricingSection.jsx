import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const pricingData = [
  {
    id: 1,
    title: 'Signature Facial',
    price: '$120',
    duration: '60 min',
    description: 'Deep cleanse, exfoliation, and hydration tailored to your skin type.',
    tag: 'Most Popular',
    icon: 'Sparkles',
  },
  {
    id: 2,
    title: 'Swedish Massage',
    price: '$95',
    duration: '50 min',
    description: 'Full-body relaxation massage with premium botanical oils.',
    tag: null,
    icon: 'Wind',
  },
  {
    id: 3,
    title: 'Luxury Manicure',
    price: '$65',
    duration: '45 min',
    description: 'Cuticle care, shaping, and gel polish with a paraffin wax finish.',
    tag: null,
    icon: 'Star',
  },
  {
    id: 4,
    title: 'Gold Peel Mask',
    price: '$155',
    duration: '75 min',
    description: '24K gold leaf mask for ultimate luminosity and anti-aging radiance.',
    tag: 'Premium',
    icon: 'Gem',
  },
  {
    id: 5,
    title: 'Scalp Ritual',
    price: '$80',
    duration: '40 min',
    description: 'Revitalizing scalp massage with nourishing serum infusion.',
    tag: null,
    icon: 'Leaf',
  },
  {
    id: 6,
    title: 'Hot Stone Therapy',
    price: '$130',
    duration: '90 min',
    description: 'Volcanic basalt stones combined with deep-tissue massage techniques.',
    tag: 'Signature',
    icon: 'Flame',
  },
];

function PricingCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const IconComponent = Icons?.[item.icon] || Icons.HelpCircle;

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex-shrink-0 w-72 md:w-80 snap-start rounded-[20px] p-8 flex flex-col gap-5 cursor-pointer group"
      style={{}}
    >
      <div
        className={`absolute inset-0 rounded-[20px] transition-all duration-500 ${
          hovered
            ? 'bg-white/10 shadow-[0_0_40px_8px_rgba(255,215,0,0.18),inset_0_1px_0_rgba(255,255,255,0.25)]'
            : 'bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_32px_rgba(0,0,0,0.35)]'
        } backdrop-blur-md border border-white/10`}
      />

      {item.tag && (
        <div className="absolute -top-3 left-6 z-10">
          <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 text-[#15131C] text-[10px] font-bold font-jakarta uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
            {item.tag}
          </span>
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-5 h-full">
        <div
          className={`w-11 h-11 rounded-[12px] flex items-center justify-center transition-all duration-500 ${
            hovered
              ? 'bg-yellow-400/20 shadow-[0_0_16px_rgba(255,215,0,0.35)]'
              : 'bg-white/10'
          }`}
        >
          <IconComponent
            size={20}
            className={`transition-colors duration-300 ${
              hovered ? 'text-yellow-400' : 'text-white/70'
            }`}
          />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-white font-jakarta font-semibold text-lg leading-tight tracking-tight">
            {item.title}
          </h3>
          <div className="flex items-center gap-2">
            <Icons.Clock size={12} className="text-white/40" />
            <span className="text-white/40 font-jakarta text-xs tracking-wide">
              {item.duration}
            </span>
          </div>
        </div>

        <div
          className={`font-jakarta font-bold text-4xl leading-none tracking-tight transition-all duration-300 ${
            hovered
              ? 'text-yellow-300 drop-shadow-[0_0_12px_rgba(255,215,0,0.6)]'
              : 'text-yellow-400'
          }`}
        >
          {item.price}
        </div>

        <p className="text-white/50 font-jakarta text-sm leading-relaxed flex-grow">
          {item.description}
        </p>

        <button
          className={`mt-auto w-full py-3 px-6 rounded-[12px] font-jakarta text-sm font-semibold tracking-wide transition-all duration-400 ${
            hovered
              ? 'bg-yellow-400 text-[#15131C] shadow-[0_4px_20px_rgba(255,215,0,0.4)]'
              : 'bg-white/10 text-white/80 border border-white/15 hover:bg-white/15'
          }`}
        >
          Book Now
        </button>
      </div>
    </motion.div>
  );
}

function PricingSection({ pricing }) {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const data = pricing && pricing.length > 0 ? pricing : pricingData;

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#15131C] via-[#1a1726] to-[#15131C] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-yellow-400/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-yellow-400/60" />
            <span className="text-yellow-400 font-jakarta text-xs font-semibold uppercase tracking-[0.2em]">
              Treatment Menu
            </span>
            <div className="h-px w-8 bg-yellow-400/60" />
          </div>

          <h2 className="text-white font-jakarta font-bold text-4xl md:text-5xl tracking-tight leading-tight mb-4">
            Our Pricing
          </h2>
          <p className="text-white/45 font-jakarta text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Transparent, all-inclusive pricing for every ritual. No hidden fees — just pure luxury.
          </p>
        </motion.div>

        <div className="relative">
          <button
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/70 hover:bg-yellow-400/20 hover:text-yellow-400 hover:border-yellow-400/30 transition-all duration-300 shadow-lg hidden md:flex"
          >
            <Icons.ChevronLeft size={18} />
          </button>

          <button
            onClick={scrollRight}
            aria-label="Scroll right"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/70 hover:bg-yellow-400/20 hover:text-yellow-400 hover:border-yellow-400/30 transition-all duration-300 shadow-lg hidden md:flex"
          >
            <Icons.ChevronRight size={18} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 px-1 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {data.map((item, index) => (
              <PricingCard key={item.id || index} item={item} index={index} />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          <div className="flex items-center gap-2 text-white/40 font-jakarta text-sm">
            <Icons.ShieldCheck size={15} className="text-yellow-400/70" />
            <span>All treatments include complimentary consultation</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2 text-white/40 font-jakarta text-sm">
            <Icons.RefreshCw size={15} className="text-yellow-400/70" />
            <span>Free rebooking up to 24 hours prior</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PricingSection;
