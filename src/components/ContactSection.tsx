import { motion } from 'motion/react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-blue-50 relative border-t border-slate-200">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0"></div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">Contact Us</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-blue-950 tracking-tight mb-6">
              Ready to Secure <br/> Your Assets?
            </h3>
            <p className="text-xl text-slate-600">
              Reach out immediately. Our dispatch and consultation teams are available 24/7.
            </p>
          </motion.div>
        </div>

        {/* Priority 1: Call & Email Massive Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <motion.a
            href="tel:+1800555MAXX"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-blue-600 shadow-xl shadow-blue-600/20 p-6 sm:p-10 rounded-3xl flex flex-col items-center justify-center text-center group hover:bg-blue-700 transition-all duration-500 hover:scale-[1.02] cursor-pointer"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-white/20 transition-colors">
              <Phone className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400" />
            </div>
            <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">Call Us Now</h4>
            <p className="text-xl sm:text-2xl font-display text-yellow-400 font-bold">1 (800) 555-MAXX</p>
          </motion.a>

          <motion.a
            href="mailto:info@maxxisecurity.com"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 shadow-xl p-6 sm:p-10 rounded-3xl flex flex-col items-center justify-center text-center group hover:bg-slate-50 transition-all duration-500 hover:scale-[1.02] cursor-pointer"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-100 transition-colors">
              <Mail className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
            </div>
            <h4 className="text-2xl sm:text-3xl font-bold text-blue-950 mb-2">Email Us</h4>
            <p className="text-xl sm:text-2xl font-display text-blue-600 font-bold break-all">info@maxxisecurity.com</p>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white border border-slate-200 shadow-xl p-6 sm:p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-blue-950 mb-8">Send a Direct Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Company</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all" placeholder="Company LLC" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all" placeholder="(555) 123-4567" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group text-lg shadow-md">
                SEND MESSAGE <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* Map / Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-slate-200 shadow-xl p-10 rounded-3xl flex flex-col"
          >
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-blue-950 mb-4">Headquarters</h3>
            <p className="text-slate-600 leading-relaxed mb-8">
              123 Broadway, Suite 400<br />
              New York, NY 10006<br />
              United States
            </p>
            
            <div className="flex-grow rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100 min-h-[200px]">
              <img 
                src="https://images.unsplash.com/photo-1522083111822-9a1f1e3121b5?q=80&w=2069&auto=format&fit=crop" 
                alt="NYC Map" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 bg-blue-600/30 rounded-full animate-ping absolute"></div>
                <div className="w-4 h-4 bg-blue-600 rounded-full relative border-2 border-white shadow-lg"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
