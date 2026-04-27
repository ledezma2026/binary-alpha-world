import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const CARDS_PER_VIEW_DESKTOP = 2;
const CARDS_PER_VIEW_MOBILE = 1;

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

function StarRow() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icons.Star
          key={i}
          size={14}
          className="fill-[#FFD700] text-[#FFD700]"
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <div
      className="
        flex flex-col gap-5
        bg-white/10
        backdrop-blur-md
        border border-white/20
        rounded-[28px]
        p-8
        shadow-[0_8px_40px_0_rgba(0,0,0,0.45)]
        min-w-0
        flex-1
        transition-all duration-300
        hover:bg-white/[0.14]
        hover:shadow-[0_12px_48px_0_rgba(255,215,0,0.12)]
        hover:border-[#FFD700]/30
      "
    >
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.35)]"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/150x150/1e1b2e/FFD700?text=User';
            }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-white font-semibold text-base font-jakarta leading-tight">
            {testimonial.name}
          </span>
          <span className="text-white/50 text-xs font-jakarta tracking-wide">
            {testimonial.role}
          </span>
        </div>
      </div>
      <StarRow />
      <p className="text-white/70 text-sm font-jakarta italic leading-relaxed">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
    </div>
  );
}

function TestimonialsSection({ testimonials }) {
  const [isMobile, setIsMobile] = useState(false);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const cardsPerView = isMobile ? CARDS_PER_VIEW_MOBILE : CARDS_PER_VIEW_DESKTOP;
  const totalPages = Math.ceil((testimonials?.length ?? 0) / cardsPerView);

  const paginate = useCallback(
    (newDirection) => {
      setDirection(newDirection);
      setPage((prev) => {
        const next = prev + newDirection;
        if (next < 0) return totalPages - 1;
        if (next >= totalPages) return 0;
        return next;
      });
    },
    [totalPages]
  );

  useEffect(() => {
    if (totalPages <= 1) return;
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [paginate, totalPages]);

  const visibleCards = (testimonials ?? []).slice(
    page * cardsPerView,
    page * cardsPerView + cardsPerView
  );

  return (
    <section
      id="testimonials"
      className="
        relative w-full
        bg-[#15131C]
        overflow-hidden
        py-20 md:py-28
        px-4
      "
    >
      <div
        className="
          absolute inset-0 pointer-events-none
          bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,215,0,0.07)_0%,transparent_70%)]
        "
      />
      <div
        className="
          absolute top-0 left-1/2 -translate-x-1/2
          w-[600px] h-[1px]
          bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent
        "
      />

      <div className="max-w-screen-xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            className="
              text-[#FFD700] text-xs font-jakarta font-semibold
              uppercase tracking-[0.22em]
              px-4 py-1.5
              rounded-full
              border border-[#FFD700]/25
              bg-[#FFD700]/8
            "
          >
            Client Stories
          </span>
          <h2
            className="
              text-white font-jakarta font-bold
              text-3xl md:text-5xl
              leading-tight tracking-tight
              max-w-xl
            "
          >
            Voices of Our
            <span className="text-[#FFD700]"> Valued Guests</span>
          </h2>
          <p className="text-white/50 font-jakarta text-base max-w-md leading-relaxed">
            Real experiences from clients who trust us with their beauty rituals.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="flex flex-col md:flex-row gap-6"
              >
                {visibleCards.map((t) => (
                  <TestimonialCard key={t.id} testimonial={t} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {totalPages > 1 && (
            <>
              <button
                aria-label="Previous testimonials"
                onClick={() => paginate(-1)}
                className="
                  absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2
                  w-10 h-10 rounded-full
                  flex items-center justify-center
                  bg-white/10 border border-white/15
                  backdrop-blur-md
                  text-white/70 hover:text-[#FFD700]
                  hover:border-[#FFD700]/40
                  hover:bg-[#FFD700]/10
                  transition-all duration-200
                  shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                  z-10
                "
              >
                <Icons.ChevronLeft size={18} />
              </button>
              <button
                aria-label="Next testimonials"
                onClick={() => paginate(1)}
                className="
                  absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2
                  w-10 h-10 rounded-full
                  flex items-center justify-center
                  bg-white/10 border border-white/15
                  backdrop-blur-md
                  text-white/70 hover:text-[#FFD700]
                  hover:border-[#FFD700]/40
                  hover:bg-[#FFD700]/10
                  transition-all duration-200
                  shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                  z-10
                "
              >
                <Icons.ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                aria-label={`Go to page ${i + 1}`}
                onClick={() => {
                  setDirection(i > page ? 1 : -1);
                  setPage(i);
                }}
                className={`
                  h-1.5 rounded-full transition-all duration-300
                  ${
                    i === page
                      ? 'w-8 bg-[#FFD700] shadow-[0_0_8px_rgba(255,215,0,0.5)]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }
                `}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TestimonialsSection;
