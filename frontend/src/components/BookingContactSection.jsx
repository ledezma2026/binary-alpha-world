import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SERVICES = [
  'Select a Service',
  'Signature Facial',
  'Deep Tissue Massage',
  'Hair Styling & Color',
  'Manicure & Pedicure',
  'Bridal Package',
  'Body Scrub & Wrap',
  'Lash & Brow Sculpting',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: 'Select a Service',
  message: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

function validate(fields) {
  const errs = { ...INITIAL_ERRORS };
  if (!fields.name.trim()) errs.name = 'Full name is required.';
  if (!fields.email.trim()) {
    errs.email = 'Email address is required.';
  } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(fields.email)) {
    errs.email = 'Please enter a valid email.';
  }
  if (!fields.phone.trim()) {
    errs.phone = 'Phone number is required.';
  } else if (!/^[+]?[\\d\\s()-]{7,20}$/.test(fields.phone)) {
    errs.phone = 'Please enter a valid phone number.';
  }
  if (!fields.service || fields.service === 'Select a Service') {
    errs.service = 'Please select a service.';
  }
  return errs;
}

function hasErrors(errs) {
  return Object.values(errs).some((v) => v !== '');
}

export default function BookingContactSection({ onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const formRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (hasErrors(errs)) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1600));
    setLoading(false);
    setSuccess(true);
    if (typeof onSubmit === 'function') onSubmit(form);
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
    setTimeout(() => setSuccess(false), 4000);
  }

  const MapPin = Icons?.MapPin || Icons.HelpCircle;
  const Phone = Icons?.Phone || Icons.HelpCircle;
  const Mail = Icons?.Mail || Icons.HelpCircle;
  const Clock = Icons?.Clock || Icons.HelpCircle;
  const CheckCircle = Icons?.CheckCircle || Icons.HelpCircle;
  const Loader2 = Icons?.Loader2 || Icons.HelpCircle;
  const Sparkles = Icons?.Sparkles || Icons.HelpCircle;
  const ChevronDown = Icons?.ChevronDown || Icons.HelpCircle;

  const inputBase =
    'w-full bg-white/5 border rounded-[20px] px-5 py-4 text-white placeholder-white/30 font-jakarta text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD700]/60 focus:border-[#FFD700]/70 transition-all duration-300 backdrop-blur-sm';
  const inputNormal = 'border-white/15 hover:border-white/30';
  const inputError = 'border-red-400/70 focus:ring-red-400/50';

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-[#0d0b14]"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#FFD700]/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#FFD700]/4 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,215,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,215,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-18"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFD700]/10 border border-[#FFD700]/25 rounded-full px-5 py-2 mb-6">
            <Sparkles size={14} className="text-[#FFD700]" />
            <span className="font-jakarta text-[#FFD700] text-xs tracking-[0.2em] uppercase font-semibold">
              Reserve Your Visit
            </span>
          </div>
          <h2 className="font-jakarta text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Book Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFA500]">
              Experience
            </span>
          </h2>
          <p className="mt-4 text-white/50 font-jakarta text-base md:text-lg max-w-xl mx-auto font-light">
            Reserve your appointment or send us a message. We respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[20px] p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-[14px] bg-[#FFD700]/15 flex items-center justify-center">
                  <MapPin size={18} className="text-[#FFD700]" />
                </div>
                <span className="font-jakarta font-semibold text-white text-base">Find Us</span>
              </div>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 w-9 h-9 rounded-[12px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <p className="font-jakarta text-white/90 font-medium text-sm">Studio Address</p>
                    <p className="font-jakarta text-white/45 text-sm mt-1 leading-relaxed">
                      14 Rue de la Paix, Suite 3B<br />
                      New York, NY 10012
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-0.5 w-9 h-9 rounded-[12px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <p className="font-jakarta text-white/90 font-medium text-sm">Phone</p>
                    <p className="font-jakarta text-white/45 text-sm mt-1">+1 (212) 555-0174</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-0.5 w-9 h-9 rounded-[12px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <p className="font-jakarta text-white/90 font-medium text-sm">Email</p>
                    <p className="font-jakarta text-white/45 text-sm mt-1">hello@luminesalon.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-0.5 w-9 h-9 rounded-[12px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Clock size={15} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <p className="font-jakarta text-white/90 font-medium text-sm">Hours</p>
                    <div className="font-jakarta text-white/45 text-sm mt-1 space-y-0.5">
                      <p>Mon &ndash; Fri: 9:00 AM &ndash; 8:00 PM</p>
                      <p>Sat: 9:00 AM &ndash; 6:00 PM</p>
                      <p>Sun: 11:00 AM &ndash; 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[20px] border border-white/10 h-52">
              <img
                src="https://images.pexels.com/photos/33442980/pexels-photo-33442980.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Salon location"
                className="w-full h-full object-cover opacity-60"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x250/15131C/FFD700?text=Find+Us';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b14]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#FFD700] flex items-center justify-center">
                  <MapPin size={14} className="text-[#0d0b14]" />
                </div>
                <span className="font-jakarta text-white text-sm font-semibold">Lumine Salon</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.18 }}
            animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[20px] p-8 md:p-10 lg:p-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-jakarta text-xl md:text-2xl font-bold text-white">Book Appointment</h3>
                  <p className="font-jakarta text-white/40 text-sm mt-1">
                    Fields marked <span className="text-[#FFD700]">*</span> are required.
                  </p>
                </div>
                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-4 py-2"
                    >
                      <CheckCircle size={15} className="text-emerald-400" />
                      <span className="font-jakarta text-emerald-400 text-xs font-semibold">Sent!</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-6 bg-emerald-500/10 border border-emerald-500/25 rounded-[16px] px-6 py-4 flex items-center gap-3"
                  >
                    <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                    <p className="font-jakarta text-emerald-300 text-sm">
                      Your booking request has been received. We&apos;ll confirm within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="font-jakarta text-white/70 text-xs tracking-[0.12em] uppercase font-semibold">
                        Full Name <span className="text-[#FFD700]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Beaumont"
                        autoComplete="name"
                        className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                      />
                      <AnimatePresence>
                        {errors.name && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                            className="font-jakarta text-red-400 text-xs pl-1"
                          >
                            {errors.name}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-jakarta text-white/70 text-xs tracking-[0.12em] uppercase font-semibold">
                        Email Address <span className="text-[#FFD700]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        autoComplete="email"
                        className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                            className="font-jakarta text-red-400 text-xs pl-1"
                          >
                            {errors.email}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="font-jakarta text-white/70 text-xs tracking-[0.12em] uppercase font-semibold">
                        Phone Number <span className="text-[#FFD700]">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (212) 555-0100"
                        autoComplete="tel"
                        className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                      />
                      <AnimatePresence>
                        {errors.phone && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                            className="font-jakarta text-red-400 text-xs pl-1"
                          >
                            {errors.phone}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-jakarta text-white/70 text-xs tracking-[0.12em] uppercase font-semibold">
                        Service <span className="text-[#FFD700]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none cursor-pointer pr-10 ${errors.service ? inputError : inputNormal}`}
                        >
                          {SERVICES.map((s) => (
                            <option key={s} value={s} className="bg-[#15131C] text-white">
                              {s}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                        />
                      </div>
                      <AnimatePresence>
                        {errors.service && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.25 }}
                            className="font-jakarta text-red-400 text-xs pl-1"
                          >
                            {errors.service}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-jakarta text-white/70 text-xs tracking-[0.12em] uppercase font-semibold">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us your preferred date, time, or any special requests..."
                      rows={5}
                      className={`${inputBase} resize-none border-white/15 hover:border-white/30`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { scale: 1.015 } : {}}
                    whileTap={!loading ? { scale: 0.985 } : {}}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="relative mt-2 w-full py-5 px-10 rounded-[20px] bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0d0b14] font-jakarta font-bold text-base tracking-wide overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#FFD700]/20 hover:shadow-[#FFD700]/40 transition-shadow duration-300"
                  >
                    <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 rounded-[20px]" />
                    <span className="relative flex items-center justify-center gap-3">
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          <span>Request Booking</span>
                        </>
                      )}
                    </span>
                  </motion.button>

                  <p className="font-jakarta text-white/25 text-xs text-center leading-relaxed">
                    By submitting, you agree to our privacy policy. We&apos;ll never share your details.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}