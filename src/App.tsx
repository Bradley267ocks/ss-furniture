/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck,
  Clock,
  Gem,
  Wrench,
  Users,
  Award
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
              S. S <span className="text-brand-accent italic">Furniture</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-accent ${scrolled ? 'text-slate-700' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/27847855987"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-brand-secondary transition-all shadow-lg hover:shadow-brand-primary/20"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-brand-primary' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-brand-primary hover:bg-slate-50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="https://wa.me/27847855987"
                  className="w-full bg-brand-primary text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3"
                >
                  <MessageCircle size={20} />
                  WhatsApp Us Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Furniture Restoration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
              Expert Upholstery in Johannesburg
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Give Your Furniture <br />
              <span className="text-brand-accent italic font-normal">A New Life</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
              Professional restoration, master craftsmanship, and premium fabrics for your home. We transform your worn-out sofas into masterpieces.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-secondary transition-all shadow-xl hover:shadow-brand-primary/40 group"
              >
                Get Free Quote
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+27847855987"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
              >
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-10 left-0 w-full hidden lg:block">
        <div className="section-container py-0 flex justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/95 backdrop-blur shadow-2xl p-6 rounded-2xl flex items-center gap-6 border border-white/20"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Client" />
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">500+ Happy Clients</p>
              <div className="flex text-amber-400">
                {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
              alt="Upholstery craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-brand-primary p-8 rounded-3xl shadow-2xl text-white hidden sm:block max-w-[240px]">
            <p className="text-4xl font-serif font-bold mb-1">15+</p>
            <p className="text-sm font-medium text-white/80 leading-snug">Years of Experience in Johannesburg Upholstery</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">About S. S Furniture</span>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8 leading-tight">
            Preserving Your Comfort <br />
            With Masterful Repairs
          </h2>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              At S. S Furniture, we believe that every piece of furniture has a story. Whether it's a family heirloom or your favorite couch, we treat every item with the respect and expertise it deserves.
            </p>
            <p>
              Our team of skilled craftsmen specialize in high-quality reupholstery, foam replacement, and furniture restoration. We combine traditional techniques with modern materials to deliver results that are not only beautiful but durable.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <CheckCircle2 className="text-brand-accent mb-3" />
              <h4 className="font-bold text-slate-900 mb-1">Expert Craft</h4>
              <p className="text-sm text-slate-500">Every stitch matters to us.</p>
            </div>
            <div>
              <CheckCircle2 className="text-brand-accent mb-3" />
              <h4 className="font-bold text-slate-900 mb-1">Elite Fabrics</h4>
              <p className="text-sm text-slate-500">Best materials in SA.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Sofa Reupholstery',
      desc: 'Complete transformation of your worn-out sofas with premium fabrics.',
      icon: <Gem className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Couch Repairs',
      desc: 'Fixing springs, frames, and torn fabric to make your seating sturdy again.',
      icon: <Wrench className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Dining Chairs',
      desc: 'Elegant upholstery updates for your dining room pieces.',
      icon: <Award className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1617806118233-18e16208a54a?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Foam Replacement',
      desc: 'Restoring the bounce and support with high-density premium foam.',
      icon: <ShieldCheck className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Custom Covers',
      desc: 'Tailor-made slipcovers that fit perfectly and look stunning.',
      icon: <ShieldCheck className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Restoration',
      desc: 'Deep cleaning and structural restoration of vintage furniture pieces.',
      icon: <Clock className="text-brand-primary" size={32} />,
      img: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=600'
    },
  ];

  return (
    <section id="services" className="bg-slate-900 py-20 overflow-hidden">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Services We Offer</h2>
          <p className="text-white/60 text-lg">We provide professional upholstery solutions tailored to your specific needs, ensuring quality and comfort in every piece.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-slate-800 rounded-3xl overflow-hidden border border-white/5 hover:border-brand-accent/30 transition-all p-2"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-4">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 -mt-12 relative z-10 shadow-xl group-hover:bg-brand-accent transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/50">{service.desc}</p>
                <div className="mt-6 flex items-center text-brand-accent font-bold text-sm group-hover:gap-2 transition-all">
                  LEARN MORE <ChevronRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <section id="gallery" className="section-container">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">Recent Work</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">Masterpieces Delivered</h2>
        </div>
        <a href="#contact" className="text-brand-primary font-bold border-b-2 border-brand-accent transition-all hover:pr-4">VIEW FULL PORTFOLIO</a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="aspect-square rounded-3xl overflow-hidden shadow-lg border border-slate-100"
          >
            <img src={src} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" alt={`Furniture ${i}`} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const benefits = [
    { title: 'Quality Materials', desc: 'We only use top-tier fabrics and high-density foam.', icon: <Gem /> },
    { title: 'Affordable Rates', desc: 'Premium services that fit your budget.', icon: <CheckCircle2 /> },
    { title: 'Fast Turnaround', desc: 'Quick professional services without compromising quality.', icon: <Clock /> },
    { title: 'Skilled Experts', icon: <Users />, desc: 'Decades of combined master craftsmanship.' },
    { title: 'Reliable Service', icon: <ShieldCheck />, desc: 'Transparent communication from start to finish.' },
    { title: 'Home Delivery', icon: <MapPin />, desc: 'We pick up and deliver in the Johannesburg area.' },
  ];

  return (
    <section className="bg-brand-primary py-24 text-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-10 leading-tight">
              Why Johannesburg <br />Trusts <span className="text-brand-accent italic font-normal">S.S Furniture</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-brand-accent shrink-0">{b.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{b.title}</h4>
                    <p className="text-white/60 text-sm">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl skew-y-3">
              <img src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=1000" alt="Process" />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-accent/90 backdrop-blur rounded-full flex items-center justify-center text-center p-4 shadow-xl z-10 -rotate-12 border-4 border-white">
              <p className="text-brand-primary font-bold leading-tight">100% Satisfaction Guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Sarah M.', role: 'Sandton Resident', text: 'Transformed my old 10-seater couch into something that looks like it belongs in a showroom. The green velvet they recommended is exquisite!' },
    { name: 'David K.', role: 'Restaurant Owner', text: 'Excellent service. We had all our dining chairs reupholstered. Fast turnaround and extremely professional results.' },
    { name: 'Nomvula S.', role: 'Private Client', text: 'Highly recommend S. S Furniture. They were affordable and very reliable. My sofa feels brand new again.' },
  ];

  return (
    <section className="bg-slate-50 py-24 overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4 block">Happy Stories</span>
          <h2 className="text-4xl font-serif font-bold text-slate-900">What Our Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[32px] shadow-xl border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="text-amber-400 mb-6 flex">
                {'★★★★★'.split('').map(s => <span key={s}>{s}</span>)}
              </div>
              <p className="text-slate-600 mb-8 italic">"{r.text}"</p>
              <div>
                <h4 className="font-bold text-slate-900">{r.name}</h4>
                <p className="text-xs text-brand-accent font-semibold">{r.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
        <div className="grid lg:grid-cols-2">
          {/* Info Side */}
          <div className="bg-brand-primary p-10 md:p-16 text-white relative h-full">
            <h2 className="text-4xl font-serif font-bold mb-8 italic">Let's Restore <br />Something Together</h2>
            <p className="text-white/70 mb-12 text-lg">Contact us for a free inspection and quote. We are ready to help you throughout Johannesburg.</p>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-brand-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-1">Call Us</p>
                  <a href="tel:+27847855987" className="text-xl font-bold hover:text-brand-accent transition-colors">+27 84 785 5987</a>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="text-brand-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-1">E-mail</p>
                  <a href="mailto:shellersshelton4@gmail.com" className="text-lg md:text-xl font-bold hover:text-brand-accent transition-colors break-all">shellersshelton4@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-1">Location</p>
                  <p className="text-lg font-medium">21 Meikle Street, City and Suburban, Johannesburg</p>
                </div>
              </div>
            </div>

            {/* Google Map Mock/Embed */}
            <div className="mt-12 rounded-3xl overflow-hidden border border-white/10 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer h-40">
              <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" alt="Map View" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 md:p-16">
            <h3 className="text-3xl font-serif font-bold text-slate-900 mb-8">Send an Enquiry</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">FullName</label>
                  <input type="text" className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all" placeholder="+27 ..." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Service Needed</label>
                <select className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all appearance-none cursor-pointer">
                  <option>Sofa Reupholstery</option>
                  <option>Couch Repairs</option>
                  <option>Dining Chair Restoration</option>
                  <option>Foam Replacement</option>
                  <option>Other Enquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-5 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all resize-none" placeholder="Tell us about your furniture..."></textarea>
              </div>
              <button className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-secondary transition-all shadow-xl hover:shadow-brand-primary/30">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5">
          <div className="lg:col-span-2">
            <span className="text-3xl font-serif font-bold tracking-tight mb-6 block">
              S. S <span className="text-brand-accent italic">Furniture</span>
            </span>
            <p className="text-white/50 text-lg max-w-md leading-relaxed mb-8">
              Expert upholstery and furniture restoration specialists serving Johannesburg since 2008. We bring premium quality and refined craftsmanship to every project.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all text-white"><MessageCircle size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all text-white"><Phone size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/50">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Our Services</a></li>
              <li><a href="#gallery" className="hover:text-brand-accent transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Services</h4>
            <ul className="space-y-4 text-white/50">
              <li>Sofa Reupholstery</li>
              <li>Couch Repairs</li>
              <li>Dining Chairs</li>
              <li>Foam Replacement</li>
              <li>Upholstery Cleaning</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-white/30 text-sm gap-4">
          <p>© {new Date().getFullYear()} S. S Furniture. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      href="https://wa.me/27847855987"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
    >
      <div className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-100">
        Chat with Sheldon
      </div>
      <MessageCircle size={32} />
    </motion.a>
  );
};

// --- Main Page ---

export default function App() {
  return (
    <div className="antialiased font-sans flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
