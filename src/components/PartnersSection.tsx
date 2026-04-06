import { motion } from 'motion/react';
import { Award, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';

export default function PartnersSection() {
  const stats = [
    { icon: Award, label: "BBB Rating", value: "A+" },
    { icon: ShieldCheck, label: "Licensed & Bonded", value: "NYS Certified" },
    { icon: MapPin, label: "Coverage", value: "All 5 Boroughs" },
    { icon: CheckCircle, label: "Client Retention", value: "98%" },
  ];

  return (
    <section id="partners" className="py-20 bg-white border-y border-slate-200 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-slate-500 tracking-widest uppercase">Trusted By NYC's Finest & Fully Certified</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center text-center p-6 bg-slate-50 border border-slate-100 rounded-2xl shadow-sm"
            >
              <stat.icon className="w-10 h-10 text-yellow-500 mb-4" />
              <h4 className="text-3xl font-display font-bold text-blue-950 mb-2">{stat.value}</h4>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
