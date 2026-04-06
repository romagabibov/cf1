import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="about" className="py-32 bg-white relative border-t border-slate-100">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">About Us</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-blue-950 tracking-tight mb-8">
              Decades of Excellence in NYC.
            </h3>
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
              <p>
                Maxxi Security & Real Estate was founded with a singular mission: to provide unparalleled protection and property management services to the most demanding clients in New York City.
              </p>
              <p>
                We understand that security and property management are not just about physical presence; they are about peace of mind, operational continuity, and protecting your most valuable assets. Our team consists of highly trained professionals, many with law enforcement and military backgrounds.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-slate-200">
              <div>
                <div className="text-5xl font-display font-bold text-blue-600 mb-2">20+</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-5xl font-display font-bold text-blue-600 mb-2">500+</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-wider">Licensed Guards</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-3xl overflow-hidden bg-slate-50 p-2 border border-slate-200 shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1974&auto=format&fit=crop" 
              alt="Corporate Building" 
              className="w-full h-full object-cover rounded-2xl opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
