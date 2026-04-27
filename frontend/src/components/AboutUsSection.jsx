import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const CheckIcon = Icons?.['CheckCircle'] || Icons.HelpCircle;

const defaultHighlights = [
  'Over 15 years of artisanal excellence',
  'Certified master stylists & beauty therapists',
  'Premium organic & cruelty-free products',
  'Bespoke treatments tailored to you',
  'Intimate, serene studio environment',
];

const defaultHeadline = 'Where Beauty Meets Artistry';

const defaultDescription =
  'Nestled in the heart of the city, our salon is a sanctuary of refinement. We believe that true beauty is an expression of inner harmony — and every visit is a ritual, not just a service. Our curated team of master stylists and therapists brings decades of expertise to every detail, from the first consultation to the final flourish.';

const defaultPhoto = 'img{{luxury salon interior staff team elegant beauty spa warm lighting gold accents';

function AboutUsSection({ photo, headline, description, highlights }) {
  const resolvedPhoto = photo || defaultPhoto;
  const resolvedHeadline = headline || defaultHeadline;
  const resolvedDescription = description || defaultDescription;
  const resolvedHighlights = highlights || defaultHighlights;

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [imgError, setImgError] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: 'easeOut',
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50, scale: 0.96 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#15131C] via-[#1e1a2e] to-[#15131C] -z-10" />
      <div className="absolute inset-0 opacity-20 -z-10"
        style={{}}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-yellow-300/8 blur-3xl" />
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col md:flex-row items-stretch gap-10 lg:gap-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[20px] p-8 md:p-12 lg:p-16 shadow-2xl"
        >
          <motion.div
            variants={imageVariants}
            className="w-full md:w-2/5 flex-shrink-0"
          >
            <div className="relative w-full h-72 md:h-full min-h-72 rounded-xl overflow-hidden shadow-2xl">
              {!imgError ? (
                <img
                  src={resolvedPhoto}
                  alt="Our salon team"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    setImgError(true);
                  }}
                />
              ) : null}
              {imgError && (
                <div className="w-full h-full flex items-center justify-center bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-white/30 font-jakarta text-sm">Photo unavailable</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-xl pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/40 backdrop-blur-md border border-yellow-400/30 rounded-[12px] px-4 py-2 inline-flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                  <span className="font-jakarta text-xs font-semibold text-yellow-300 tracking-wider uppercase">
                    Est. 2009
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex-1 flex flex-col justify-center gap-6">
            <motion.div variants={fadeUpVariants}>
              <span className="inline-block font-jakarta text-xs font-semibold tracking-[0.2em] uppercase text-yellow-400 mb-3">
                Our Story
              </span>
              <h2 className="font-jakarta text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight tracking-tight">
                {resolvedHeadline}
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUpVariants}
              className="font-jakarta text-base md:text-lg text-white/65 leading-relaxed"
            >
              {resolvedDescription}
            </motion.p>

            <motion.div variants={fadeUpVariants}>
              <div className="w-12 h-px bg-yellow-400/60 mb-6" />
              <ul className="flex flex-col gap-3">
                {resolvedHighlights.map((highlight, index) => (
                  <motion.li
                    key={index}
                    variants={fadeUpVariants}
                    className="flex items-start gap-3 group"
                  >
                    <span className="flex-shrink-0 mt-0.5">
                      <CheckIcon
                        className="w-5 h-5 text-yellow-400 transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-jakarta text-sm md:text-base text-white/80 leading-snug">
                      {highlight}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 font-jakarta text-sm font-semibold text-yellow-400 border border-yellow-400/40 rounded-[20px] px-6 py-3 hover:bg-yellow-400/10 hover:border-yellow-400/70 transition-all duration-300 group"
                aria-label="Explore our services"
              >
                Explore Our Services
                <Icons.ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutUsSection;
