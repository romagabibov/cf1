import { motion } from 'motion/react';
import { Building2, Sparkles, Wrench, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Property Management',
    desc: 'End-to-end management for premium residential and commercial spaces in NYC. Tenant relations, financial reporting, and operational excellence.',
    icon: Building2,
    colSpan: 'md:col-span-2 lg:col-span-2',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Commercial Cleaning',
    desc: 'Deep cleaning, sanitization, and daily janitorial services ensuring pristine environments.',
    icon: Sparkles,
    colSpan: 'md:col-span-1 lg:col-span-1',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Facility Maintenance',
    desc: 'Preventative and emergency maintenance by licensed technicians. 24/7 rapid response.',
    icon: Wrench,
    colSpan: 'md:col-span-3 lg:col-span-3',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-slate-50 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-16 md:flex justify-between items-end">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">Real Estate Services</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-blue-950 tracking-tight">
              Comprehensive <br/> Property Solutions.
            </h3>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact"
            className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
          >
            Discuss Your Property <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>

        {/* 2026 Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl glass-panel min-h-[300px] flex flex-col justify-end p-8 ${service.colSpan}`}
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover opacity-5 group-hover:opacity-10 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
              </div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-2xl font-bold text-blue-950 mb-3">{service.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed max-w-lg">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
