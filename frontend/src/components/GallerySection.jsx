import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const CAPTIONS = [
  'Precision Cut & Style',
  'Balayage Transformation',
  'Bridal Glam Look',
  'Keratin Treatment',
  'Editorial Color',
  'Signature Blowout',
  'Ombre Highlights',
  'Classic Updo',
  'Root Touch-Up',
  'Beach Wave Texture',
  'Bold Color Shift',
  'Luxury Hair Spa',
];

const IMAGE_KEYWORDS = [
  'hair salon styling luxury',
  'hair color balayage beauty',
  'bridal hair makeup elegant',
  'keratin hair treatment smooth',
  'editorial hair color vibrant',
  'blowout hairstyle glossy',
  'ombre highlights warm tones',
  'updo hairstyle formal',
  'root touch up natural',
  'beach waves textured hair',
  'bold hair color transformation',
  'luxury hair spa treatment',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function GallerySection({ images }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(null);

  const resolvedImages = Array.isArray(images) && images.length > 0 ? images : [];

  const fallbackImages = CAPTIONS.map((caption, i) => ({
    id: i + 1,
    src: `https://images.pexels.com/photos/5908707/pexels-photo-5908707.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940}`,
    caption,
    alt: caption,
  }));

  const galleryItems = resolvedImages.length > 0 ? resolvedImages : fallbackImages;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePrev = useCallback(() => {
    setCarouselIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  }, [galleryItems.length]);

  const handleNext = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % galleryItems.length);
  }, [galleryItems.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.currentTarget.dataset.x || e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -40) handleNext();
    if (delta > 40) handlePrev();
    touchStartX.current = null;
  };

  const ChevronLeft = Icons?.ChevronLeft || Icons.HelpCircle;
  const ChevronRight = Icons?.ChevronRight || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  const ZoomIn = Icons?.ZoomIn || Icons.HelpCircle;

  return (
    <section
      id="gallery"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-[#0e0c14]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#15131C] via-[#0e0c14] to-[#1a1625] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#FFD700]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#FFD700]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={headingVariants}
        >
          <span className="inline-block text-xs font-jakarta font-semibold tracking-[0.25em] text-[#FFD700] uppercase mb-4 px-4 py-1.5 rounded-full border border-[#FFD700]/30 bg-[#FFD700]/5">
            Our Portfolio
          </span>
          <h2 className="font-jakarta font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mt-4 mb-5">
            Artistry in Every{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
              Detail
            </span>
          </h2>
          <p className="font-jakarta text-white/50 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Real transformations. Real clients. A glimpse into the craft we bring to every chair.
          </p>
        </motion.div>

        {isMobile ? (
          <div className="relative w-full">
            <div
              className="relative overflow-hidden rounded-[20px] w-full aspect-[4/3]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={carouselIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={galleryItems[carouselIndex]?.src || `https://images.pexels.com/photos/29189919/pexels-photo-29189919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`}
                    alt={galleryItems[carouselIndex]?.alt || 'Gallery'}
                    className="w-full h-full object-cover rounded-[20px]"
                    onError={(e) => {
                      e.currentTarget.src = 'https://placehold.co/600x450/15131C/FFD700?text=Gallery';
                    }}
                  />
                  <div className="absolute inset-0 rounded-[20px] bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 backdrop-blur-sm bg-black/20 rounded-b-[20px]">
                    <span className="font-jakarta text-xs font-semibold tracking-widest text-[#FFD700] uppercase">
                      {galleryItems[carouselIndex]?.caption || 'Hair Style'}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between mt-5 px-1">
              <button
                onClick={handlePrev}
                aria-label="Previous image"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFD700]/20 hover:border-[#FFD700]/50 transition-all duration-200 backdrop-blur-sm"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {galleryItems.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCarouselIndex(idx)}
                    aria-label={`Go to image ${idx + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      idx === carouselIndex
                        ? 'w-6 h-2 bg-[#FFD700]'
                        : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handleNext}
                aria-label="Next image"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-[#FFD700]/20 hover:border-[#FFD700]/50 transition-all duration-200 backdrop-blur-sm"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={containerVariants}
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl cursor-pointer"
                style={{ aspectRatio: index % 5 === 0 ? '3/4' : '4/3' }}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                aria-label={`View ${item.caption || 'gallery image'}`}
              >
                <img
                  src={item.src || `https://images.pexels.com/photos/29189919/pexels-photo-29189919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`}
                  alt={item.alt || item.caption || 'Gallery'}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-75"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/400x350/15131C/FFD700?text=Gallery';
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-400 rounded-xl" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/60 backdrop-blur-md">
                    <ZoomIn size={20} className="text-[#FFD700]" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 backdrop-blur-sm bg-black/30 rounded-b-xl translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out">
                  <span className="font-jakarta text-[10px] md:text-xs font-semibold tracking-widest text-[#FFD700] uppercase leading-tight block">
                    {item.caption || 'Hair Style'}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            aria-modal="true"
            role="dialog"
            aria-label="Gallery lightbox"
          >
            <div className="absolute inset-0 bg-black/85 backdrop-blur-xl" />

            <motion.div
              className="relative z-10 max-w-4xl w-full"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-[20px] overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
                <img
                  src={galleryItems[activeIndex]?.src || `https://images.pexels.com/photos/29189919/pexels-photo-29189919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`}
                  alt={galleryItems[activeIndex]?.alt || 'Gallery'}
                  className="w-full max-h-[70vh] object-contain"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/900x600/15131C/FFD700?text=Gallery';
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 backdrop-blur-md bg-black/40 border-t border-white/10">
                  <span className="font-jakarta text-xs font-bold tracking-[0.2em] text-[#FFD700] uppercase">
                    {galleryItems[activeIndex]?.caption || 'Hair Style'}
                  </span>
                  <p className="font-jakarta text-white/40 text-xs mt-1">
                    {activeIndex + 1} / {galleryItems.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-5 px-1">
                <button
                  onClick={() => setActiveIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)}
                  aria-label="Previous image"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-jakarta font-medium hover:bg-[#FFD700]/20 hover:border-[#FFD700]/50 transition-all duration-200 backdrop-blur-sm"
                >
                  <ChevronLeft size={16} />
                  Prev
                </button>
                <button
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-red-500/20 hover:border-red-400/50 transition-all duration-200 backdrop-blur-sm"
                >
                  <XIcon size={18} />
                </button>
                <button
                  onClick={() => setActiveIndex((prev) => (prev + 1) % galleryItems.length)}
                  aria-label="Next image"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-jakarta font-medium hover:bg-[#FFD700]/20 hover:border-[#FFD700]/50 transition-all duration-200 backdrop-blur-sm"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GallerySection;
