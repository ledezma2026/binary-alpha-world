import { useState, useEffect, useRef, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import AboutUsSection from '../components/AboutUsSection';
import GallerySection from '../components/GallerySection';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import BookingContactSection from '../components/BookingContactSection';
import Footer from '../components/Footer';

const NAV_LINKS = [
  { label: 'Services', route: '#services' },
  { label: 'About Us', route: '#about' },
  { label: 'Gallery', route: '#gallery' },
  { label: 'Pricing', route: '#pricing' },
  { label: 'Contact', route: '#contact' },
];

const FOOTER_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'Services', route: '#services' },
  { label: 'About Us', route: '#about' },
  { label: 'Gallery', route: '#gallery' },
  { label: 'Pricing', route: '#pricing' },
  { label: 'Contact', route: '#contact' },
];

const SERVICE_ICONS = ['Sparkles', 'Scissors', 'Wind', 'Star', 'Leaf', 'Heart', 'Gem', 'Sun'];
const SERVICE_DATA = [
  {
    id: 's1',
    title: 'Precision Hair Styling',
    description: 'Bespoke cuts and styling sessions crafted by master artisans to frame your features perfectly.',
    icon: 'Scissors',
  },
  {
    id: 's2',
    title: 'Color & Balayage',
    description: 'From subtle sun-kissed balayage to bold transformational color — executed with premium pigments.',
    icon: 'Sparkles',
  },
  {
    id: 's3',
    title: 'Luxury Facial Rituals',
    description: 'Advanced skin treatments using rare botanicals and cutting-edge technology for luminous skin.',
    icon: 'Star',
  },
  {
    id: 's4',
    title: 'Scalp & Hair Spa',
    description: 'Revitalizing scalp therapy with nourishing serum infusions for healthier, thicker hair.',
    icon: 'Leaf',
  },
  {
    id: 's5',
    title: 'Bridal Glam Package',
    description: 'Full bridal preparation from hair and makeup to finishing touches for your perfect day.',
    icon: 'Heart',
  },
  {
    id: 's6',
    title: 'Nail & Hand Artistry',
    description: 'Precision nail shaping, gel artistry, and paraffin treatments for flawless hands and feet.',
    icon: 'Gem',
  },
];

const GALLERY_IMAGES = [
  { id: 1, src: 'https://images.pexels.com/photos/35225397/pexels-photo-35225397.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Precision Cut & Style', alt: 'Luxury hair styling' },
  { id: 2, src: 'https://images.pexels.com/photos/28868043/pexels-photo-28868043.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Balayage Transformation', alt: 'Balayage hair color' },
  { id: 3, src: 'https://images.pexels.com/photos/11813958/pexels-photo-11813958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Bridal Glam Look', alt: 'Bridal hair and makeup' },
  { id: 4, src: 'https://images.pexels.com/photos/23349912/pexels-photo-23349912.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Keratin Treatment', alt: 'Keratin treatment' },
  { id: 5, src: 'https://images.pexels.com/photos/12468378/pexels-photo-12468378.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Editorial Color', alt: 'Editorial hair color' },
  { id: 6, src: 'https://images.pexels.com/photos/14615063/pexels-photo-14615063.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Signature Blowout', alt: 'Signature blowout' },
  { id: 7, src: 'https://images.pexels.com/photos/35435043/pexels-photo-35435043.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Ombre Highlights', alt: 'Ombre highlights' },
  { id: 8, src: 'https://images.pexels.com/photos/16976882/pexels-photo-16976882.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Classic Updo', alt: 'Classic updo' },
  { id: 9, src: 'https://images.pexels.com/photos/4981476/pexels-photo-4981476.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Root Touch-Up', alt: 'Root touch-up' },
  { id: 10, src: 'https://images.pexels.com/photos/11434372/pexels-photo-11434372.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Beach Wave Texture', alt: 'Beach wave texture' },
  { id: 11, src: 'https://images.pexels.com/photos/13765742/pexels-photo-13765742.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Bold Color Shift', alt: 'Bold hair color' },
  { id: 12, src: 'https://images.pexels.com/photos/23349910/pexels-photo-23349910.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', caption: 'Luxury Hair Spa', alt: 'Luxury hair spa' },
];

const PRICING_DATA = [
  { id: 'p1', title: 'Signature Facial', price: '$120', duration: '60 min', description: 'Deep cleanse, exfoliation, and hydration tailored to your skin type.', tag: 'Most Popular', icon: 'Sparkles' },
  { id: 'p2', title: 'Swedish Massage', price: '$95', duration: '50 min', description: 'Full-body relaxation massage with premium botanical oils.', tag: null, icon: 'Wind' },
  { id: 'p3', title: 'Luxury Manicure', price: '$65', duration: '45 min', description: 'Cuticle care, shaping, and gel polish with a paraffin wax finish.', tag: null, icon: 'Star' },
  { id: 'p4', title: 'Gold Peel Mask', price: '$155', duration: '75 min', description: '24K gold leaf mask for ultimate luminosity and anti-aging radiance.', tag: 'Premium', icon: 'Gem' },
  { id: 'p5', title: 'Scalp Ritual', price: '$80', duration: '40 min', description: 'Revitalizing scalp massage with nourishing serum infusion.', tag: null, icon: 'Leaf' },
  { id: 'p6', title: 'Hot Stone Therapy', price: '$130', duration: '90 min', description: 'Volcanic basalt stones combined with deep-tissue massage techniques.', tag: 'Signature', icon: 'Flame' },
];

function generateTestimonials() {
  const roles = ['Loyal Client', 'Bridal Client', 'Regular Member', 'VIP Guest', 'New Client', 'Monthly Member'];
  const quotes = [
    'The most transformative salon experience I have ever had. The team understood exactly what I envisioned and delivered perfection.',
    'From the moment I walked in, I felt like royalty. The ambiance, the expertise, the results — truly unmatched.',
    'I have been a client for three years and the consistency in quality is remarkable. My hair has never looked better.',
    'My bridal package was absolutely flawless. Every detail was handled with such care and artistry. I felt breathtaking.',
    'The gold peel facial completely transformed my skin. I left glowing and have received compliments every day since.',
    'Impeccable service, beautiful space, and master-level skill. Worth every penny and then some.',
    'I drove two hours just to visit this salon and I would do it again every single time. Simply extraordinary.',
    'The scalp ritual has been a game-changer for my hair health. I notice the difference week after week.',
  ];
  return Array.from({ length: 8 }, (_, i) => ({
    id: `t${i + 1}`,
    name: faker?.name?.fullName?.() || `Client ${i + 1}`,
    role: roles[i % roles.length],
    quote: quotes[i % quotes.length],
    avatar: `https://images.pexels.com/photos/12903015/pexels-photo-12903015.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940}`,
    rating: 5,
  }));
}

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-2 border-[#FFD700]/30 border-t-[#FFD700] animate-spin" />
    </div>
  );
}

function Home() {
  const [testimonials] = useState(() => generateTestimonials());

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#15131C] font-jakarta overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-[#1e1a2e] to-transparent" />
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-[#FFD700]/4 blur-[200px]" />
        <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-[#c8a96e]/5 blur-[180px]" />
      </div>

      <Header nav_links={NAV_LINKS} />

      <main className="relative z-10">
        <HeroSection
          headline="Redefine Your Beauty"
          subheadline="Luxury treatments crafted for the modern woman"
          cta_text="Book Appointment"
          cta_link="#contact"
          image="https://images.pexels.com/photos/4974568/pexels-photo-4974568.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
        />

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <ServicesSection services={SERVICE_DATA} />
          </Suspense>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <AboutUsSection
              photo="https://images.pexels.com/photos/31323301/pexels-photo-31323301.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              headline="Where Beauty Meets Artistry"
              description="Nestled in the heart of the city, our salon is a sanctuary of refinement. We believe that true beauty is an expression of inner harmony — and every visit is a ritual, not just a service. Our curated team of master stylists and therapists brings decades of expertise to every detail, from the first consultation to the final flourish."
              highlights={[
                'Over 15 years of artisanal excellence',
                'Certified master stylists & beauty therapists',
                'Premium organic & cruelty-free products',
                'Bespoke treatments tailored to you',
                'Intimate, serene studio environment',
              ]}
            />
          </Suspense>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/15 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <GallerySection images={GALLERY_IMAGES} />
          </Suspense>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <PricingSection pricing={PRICING_DATA} />
          </Suspense>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/15 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <TestimonialsSection testimonials={testimonials} />
          </Suspense>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          <Suspense fallback={<SectionLoader />}>
            <BookingContactSection />
          </Suspense>
        </div>
      </main>

      <Footer footer_links={FOOTER_LINKS} />
    </div>
  );
}

export default Home;
