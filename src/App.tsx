/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  Stethoscope, 
  Heart, 
  Activity, 
  Baby,
  ClipboardCheck,
  Clock,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const HospitalName = "Dr. Mitra Hospital";
const HospitalSubTitle = "Maternity & Laparoscopic Surgery Center";
const PhoneNumber = "9973984985";
const Address = "Hospital golambar ke paas, Krishi Market road, Ram Nagar, Narkatiaganj, Bihar 845455";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-medical-cream selection:bg-teal-100">
      {/* Header / Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            {/* Logo updated to /logo.png */}
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl overflow-hidden flex items-center justify-center shadow-lg shadow-teal-200/50 border border-slate-100">
              <img src="/logo.png" alt="Hospital Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className={`font-display font-bold leading-none transition-all ${
                isScrolled ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'
              } text-slate-900`}>
                Dr. Mitra Hospital
              </h1>
              <p className="text-[10px] md:text-xs text-medical-teal font-medium uppercase tracking-wider">
                Maternity & Surgery Center
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-slate-600 hover:text-medical-teal font-medium transition-colors">About</button>
            <button onClick={() => scrollToSection('doctors')} className="text-slate-600 hover:text-medical-teal font-medium transition-colors">Doctors</button>
            <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-medical-teal font-medium transition-colors">Services</button>
            <button onClick={() => scrollToSection('appointment')} className="text-slate-600 hover:text-medical-teal font-medium transition-colors">Appointment</button>
            <a 
              href={`tel:${PhoneNumber}`}
              className="btn-primary"
              id="call-now-desktop"
            >
              <Phone size={18} />
              <span>Call: {PhoneNumber}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 lg:hidden flex flex-col gap-4"
            >
              <button onClick={() => scrollToSection('about')} className="text-lg font-medium text-slate-800 p-2">About</button>
              <button onClick={() => scrollToSection('doctors')} className="text-lg font-medium text-slate-800 p-2">Doctors</button>
              <button onClick={() => scrollToSection('services')} className="text-lg font-medium text-slate-800 p-2">Services</button>
              <button onClick={() => scrollToSection('appointment')} className="text-lg font-medium text-slate-800 p-2">Book Appointment</button>
              <a href={`tel:${PhoneNumber}`} className="btn-primary justify-center mt-2">
                <Phone size={20} />
                <span>Call Now: {PhoneNumber}</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden" id="about">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-50 -z-10 rounded-l-[100px] hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-800 font-semibold text-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-teal-600 animate-pulse" />
              Now in Narkatiaganj
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-[1.1] text-slate-900">
              Expert Medical Care by <span className="gradient-text">Ex-AIIMS Delhi</span> Doctors
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-xl">
              Bringing world-class healthcare facilities to your doorstep. Specializing in highly advanced Laparoscopic surgery and comprehensive Maternity care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('appointment')}
                className="btn-primary text-lg px-8 py-4"
              >
                <Calendar size={20} />
                Book Appointment
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="btn-outline text-lg px-8 py-4"
              >
                Explore Services
              </button>
            </div>
            
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-medical-teal">100%</span>
                <span className="text-sm text-slate-500 font-medium">Safe Procedures</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-medical-teal">24/7</span>
                <span className="text-sm text-slate-500 font-medium">Emergency Care</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-medical-teal">Expert</span>
                <span className="text-sm text-slate-500 font-medium">Medical Team</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2053" 
                alt="Modern Hospital Interior" 
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 max-w-[200px] border border-slate-100 hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-teal-100 text-teal-600 rounded-lg">
                  <Activity size={20} />
                </div>
                <span className="font-bold text-xl">Laparoscopy</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Advanced laser & laparoscopic treatments for faster recovery.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctor Profiles */}
      <section className="py-24 bg-white" id="doctors">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Expert Doctors</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg italic font-medium">
              "Bringing expertise from AIIMS Delhi & Safdarjung Hospital to serve Narkatiaganj."
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="doctor-card p-2 group"
            >
              <div className="flex flex-col lg:flex-row h-full">
                <div className="lg:w-2/5 relative overflow-hidden rounded-2xl">
                  <img 
                    src="/main.jpeg" 
                    alt="Dr. Raj Mitra" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold tracking-wider uppercase">Senior Surgeon</p>
                  </div>
                </div>
                <div className="lg:w-3/5 p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 lg:text-3xl">Dr. Raj Mitra</h3>
                    <p className="text-medical-teal font-semibold">MBBS, MS, FMAS, FIAGES, FALS</p>
                  </div>
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    General, Laparoscopic & Laser Surgeon. Former Senior Resident at Safdarjung Hospital, Delhi. Bringing years of advanced surgical experience.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                        <ClipboardCheck size={14} />
                      </div>
                      Ex-AIIMS Delhi
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                        <ClipboardCheck size={14} />
                      </div>
                      Laser & Laparoscopic Specialist
                    </li>
                  </ul>
                  <button onClick={() => scrollToSection('appointment')} className="flex items-center gap-2 text-medical-teal font-bold hover:gap-3 transition-all">
                    Consult with Dr. Raj <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="doctor-card p-2 group"
            >
              <div className="flex flex-col lg:flex-row h-full">
                <div className="lg:w-2/5 relative overflow-hidden rounded-2xl">
                  <img 
                    src="/main1.jpeg" 
                    alt="Dr. Smita Kumari" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold tracking-wider uppercase">Gynecologist</p>
                  </div>
                </div>
                <div className="lg:w-3/5 p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 lg:text-3xl">Dr. Smita Kumari</h3>
                    <p className="text-medical-teal font-semibold">MBBS, MS (Obs & Gynae), FMAS</p>
                  </div>
                  <p className="text-slate-600 mb-6 line-clamp-3">
                    Obstetrician & Gynecologist, Laparoscopic Surgeon. Former Senior Resident at Hindu Rao Hospital, Delhi. Specialized in high-risk pregnancies.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                        <ClipboardCheck size={14} />
                      </div>
                      Ex-AIIMS Delhi
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                        <ClipboardCheck size={14} />
                      </div>
                      High-Risk Pregnancy Specialist
                    </li>
                  </ul>
                  <button onClick={() => scrollToSection('appointment')} className="flex items-center gap-2 text-medical-teal font-bold hover:gap-3 transition-all">
                    Consult with Dr. Smita <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-medical-cream" id="services">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Specialized Services</h2>
            <div className="w-24 h-1.5 bg-medical-teal mx-auto rounded-full mb-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-teal-600 text-white rounded-2xl shadow-lg ring-4 ring-teal-50">
                  <Stethoscope size={32} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold">General & Laparoscopic Surgery</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Gallbladder Stones", icon: <Activity size={20} /> },
                  { title: "Hernia Repair", icon: <Activity size={20} /> },
                  { title: "Thyroid Surgery", icon: <Activity size={20} /> },
                  { title: "Cancer Surgery", icon: <Activity size={20} /> },
                  { title: "Diabetic Foot Care", icon: <Activity size={20} /> },
                  { title: "Laser Piles/Fistula", icon: <Activity size={20} /> }
                ].map((service, idx) => (
                  <div key={idx} className="benefit-card flex flex-col gap-4">
                    <div className="text-medical-teal">{service.icon}</div>
                    <h4 className="font-bold text-slate-800">{service.title}</h4>
                    <p className="text-xs text-slate-500">Advanced surgical procedures with minimal pain and quick recovery.</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-medical-red text-white rounded-2xl shadow-lg ring-4 ring-rose-50">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold">Maternity & Gynecology</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Normal/C-Section", icon: <Baby size={20} /> },
                  { title: "High-Risk Pregnancy", icon: <Baby size={20} /> },
                  { title: "D&C Services", icon: <Baby size={20} /> },
                  { title: "Infertility (PCOS)", icon: <Baby size={20} /> },
                  { title: "Ovarian Cysts", icon: <Baby size={20} /> },
                  { title: "Cancer Screening", icon: <Baby size={20} /> }
                ].map((service, idx) => (
                  <div key={idx} className="benefit-card flex flex-col gap-4 group hover:border-rose-100">
                    <div className="text-medical-red transition-transform group-hover:scale-110">{service.icon}</div>
                    <h4 className="font-bold text-slate-800">{service.title}</h4>
                    <p className="text-xs text-slate-500">Comprehensive care for mothers and women of all ages.</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-24 bg-white" id="appointment">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 md:p-16 text-white flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Book Your Appointment</h2>
              <p className="text-slate-400 text-lg mb-10">
                Get priority consultation with our expert doctors. Fill the form or call us directly.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-medical-teal">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Call Now</p>
                    <p className="text-xl font-bold">{PhoneNumber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-medical-teal">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Working Hours</p>
                    <p className="text-xl font-bold">Mon - Sat: 9 AM - 8 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 bg-white p-12 md:p-16 border-t lg:border-t-0 lg:border-l border-slate-100">
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your appointment request has been submitted. We will call you soon.");
              }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">FullName</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-teal/20 focus:border-medical-teal transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+91"
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-teal/20 focus:border-medical-teal transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Visit Date</label>
                    <input 
                      type="date" 
                      required
                      className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-teal/20 focus:border-medical-teal transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Service</label>
                  <select className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-teal/20 focus:border-medical-teal transition-all bg-white">
                    <option>General Surgery</option>
                    <option>Laparoscopic Surgery</option>
                    <option>Maternity Care</option>
                    <option>Gynecology Consultation</option>
                    <option>Cancer Screening</option>
                  </select>
                </div>
                <button type="submit" className="w-full btn-primary text-lg py-4 justify-center">
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              {/* Logo updated in footer too */}
              <div className="w-10 h-10 bg-white rounded-lg overflow-hidden flex items-center justify-center border border-slate-100 shadow-sm">
                <img src="/logo.png" alt="Hospital Logo" className="w-full h-full object-contain" />
              </div>
              <h4 className="text-xl font-bold">Dr. Mitra Hospital</h4>
            </div>
            <p className="text-slate-500 leading-relaxed mb-6">
              Providing advanced medical care with compassion and excellence. Your health is our priority.
            </p>
            <div className="flex gap-4">
              <a href={`tel:${PhoneNumber}`} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-medical-teal hover:text-white transition-all">
                <Phone size={18} />
              </a>
              <button onClick={() => scrollToSection('contact-map')} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-medical-teal hover:text-white transition-all">
                <MapPin size={18} />
              </button>
            </div>
          </div>

          <div className="col-span-1">
            <h5 className="text-lg font-bold mb-6">Quick Links</h5>
            <ul className="space-y-4">
              <li><button onClick={() => scrollToSection('about')} className="text-slate-500 hover:text-medical-teal transition-colors">Our History</button></li>
              <li><button onClick={() => scrollToSection('doctors')} className="text-slate-500 hover:text-medical-teal transition-colors">Find a Doctor</button></li>
              <li><button onClick={() => scrollToSection('services')} className="text-slate-500 hover:text-medical-teal transition-colors">Our Services</button></li>
              <li><button onClick={() => scrollToSection('appointment')} className="text-slate-500 hover:text-medical-teal transition-colors">Work with us</button></li>
            </ul>
          </div>

          <div className="col-span-1" id="contact-map">
            <h5 className="text-lg font-bold mb-6">Location</h5>
            <div className="flex gap-4 mb-6">
              <MapPin className="text-medical-teal shrink-0" size={24} />
              <p className="text-slate-600">{Address}</p>
            </div>
            
            {/* Embedded interactive Google Map from your iframe detail */}
            <div className="w-full h-48 rounded-2xl bg-teal-50 border border-teal-100 overflow-hidden relative group shadow-inner">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3551.3247465888753!2d84.4664021!3d27.1145796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39949d0cbbf42433%3A0x60af4243873a8298!2sDr%20Mitra%20Hospital!5e0!3m2!1sen!2sin!4v1777212218743!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(Address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white px-3 py-1.5 rounded-full shadow-lg text-xs font-bold text-slate-900 border border-slate-100 flex items-center gap-2 hover:bg-slate-50 transition-colors"
                >
                  <MapPin size={12} className="text-medical-teal" />
                  Open in Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} {HospitalName}. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 text-sm hover:text-medical-teal">Privacy Policy</a>
              <a href="#" className="text-slate-400 text-sm hover:text-medical-teal">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}