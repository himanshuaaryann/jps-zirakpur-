import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, Send, CheckCircle,
  MessageCircle, Building2
} from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Office',
    lines: ['First Floor, Bristol Homes', 'SCF 7, Peermuchalla, Dhakoli', 'Zirakpur, Punjab 140603'],
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 98888 15655', 'Mon–Sat: 9 AM – 7 PM', 'Sun: 10 AM – 4 PM'],
    color: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    link: 'tel:+919888815655',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@jindalpropertyservices.com', 'sales@jindalpropertyservices.com'],
    color: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
    textColor: 'text-sky-600',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday – Saturday', '9:00 AM – 7:00 PM', 'Sunday: 10:00 AM – 4:00 PM'],
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    textColor: 'text-violet-600',
  },
];

const propertyTypes = ['Luxury Villa', '2 BHK Apartment', '3 BHK Apartment', 'Commercial Space', 'Penthouse', 'Residential Plot', 'Farmhouse', 'Other'];
const budgets = ['Under ₹50 Lakhs', '₹50L – ₹1 Crore', '₹1Cr – ₹2 Crore', '₹2Cr – ₹5 Crore', '₹5 Crore+'];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', propertyType: '', budget: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 section-bg-1 relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <MessageCircle size={12} />
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-blue-950 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Let's Find Your{' '}
            <span className="text-gradient italic">Perfect Home</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            Share your requirements and our property experts will get back to you within 2 hours.
          </motion.p>
        </div>

        {/* Contact info cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {contactInfo.map((info, i) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-lg shadow-slate-100 text-center group cursor-default"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <info.icon size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-blue-950 text-sm mb-2">{info.title}</h3>
              {info.lines.map((line, li) => (
                <p key={li} className={`text-xs leading-relaxed ${li === 0 ? `${info.textColor} font-semibold` : 'text-slate-400'}`}>
                  {info.link && li === 0 ? (
                    <a href={info.link} className="hover:underline">{line}</a>
                  ) : line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Main content: Form + Map */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 border border-slate-100 shadow-xl shadow-blue-100"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-950" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Property Inquiry
                </h3>
                <p className="text-slate-400 text-xs">We'll respond within 2 hours</p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 shadow-xl">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-blue-950 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Inquiry Submitted!
                </h3>
                <p className="text-slate-500 mb-2">Thank you for reaching out, {form.name}.</p>
                <p className="text-slate-400 text-sm">Our team will contact you at <strong>{form.phone}</strong> within 2 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', propertyType: '', budget: '', message: '' }); }}
                  className="mt-8 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-2 block">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-2 block">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98888 XXXXX"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-2 block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-2 block">Property Type *</label>
                    <select
                      name="propertyType"
                      required
                      value={form.propertyType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
                    >
                      <option value="">Select type</option>
                      {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-2 block">Budget Range *</label>
                    <select
                      name="budget"
                      required
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all appearance-none"
                    >
                      <option value="">Select budget</option>
                      {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-2 block">Additional Requirements</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Tell us about your preferred location, BHK, amenities, timeline..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(37,99,235,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/30 hover:from-blue-500 hover:to-blue-700 transition-all duration-300 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Submit Inquiry
                    </>
                  )}
                </motion.button>

                <p className="text-center text-slate-400 text-xs">
                  Or call directly:{' '}
                  <a href="tel:+919888815655" className="text-blue-600 font-semibold hover:underline">
                    +91 98888 15655
                  </a>
                </p>
              </form>
            )}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="glass-card rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-blue-100 flex-1 min-h-[400px]">
              <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-blue-950 text-sm">Jindal Property Services</div>
                  <div className="text-slate-400 text-xs">SCF 7, Peermuchalla, Dhakoli, Zirakpur</div>
                </div>
              </div>
              <iframe
                src="https://maps.google.com/maps?q=Peermuchalla+Dhakoli+Zirakpur+Punjab&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-80 lg:h-full border-0"
                allowFullScreen
                loading="lazy"
                title="Jindal Property Services Location"
              />
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-4">
              <motion.a
                href="tel:+919888815655"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 p-5 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl text-white shadow-xl shadow-blue-500/30"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="font-bold text-sm">Call Now</div>
                  <div className="text-blue-200 text-xs">+91 98888 15655</div>
                </div>
              </motion.a>

              <motion.a
                href="https://wa.me/919888815655?text=Hi%20Jindal%20Property%20Services%2C%20I'm%20interested%20in%20a%20property%20consultation."
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 p-5 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl text-white shadow-xl shadow-green-500/30"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <div className="font-bold text-sm">WhatsApp</div>
                  <div className="text-green-100 text-xs">Chat Now</div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
