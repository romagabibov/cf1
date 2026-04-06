import { motion } from 'motion/react';
import { Shield, Flame, HardHat, Users, Crosshair, Cpu } from 'lucide-react';

const securityFeatures = [
  { icon: Shield, title: 'Armed & Unarmed Guards', desc: 'Highly trained professionals for high-risk environments and corporate settings.' },
  { icon: Flame, title: 'Fire Watch Services', desc: '24/7 FDNY compliant fire watch for commercial and residential properties.' },
  { icon: HardHat, title: 'Construction Security', desc: 'Securing valuable equipment, preventing theft, and controlling site access.' },
  { icon: Users, title: 'Special Events', desc: 'Crowd control, VIP protection, and perimeter security for NYC events.' },
  { icon: Crosshair, title: 'Executive Protection', desc: 'Discreet, high-level personal security for executives and VIPs.' },
  { icon: Cpu, title: 'Tech-Integrated Security', desc: 'CCTV monitoring, biometric access control, and real-time reporting.' },
];

export default function SecuritySection() {
  return (
    <section id="security" className="py-32 bg-white relative border-y border-slate-100">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0"></div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-6" />
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-4">Security Division</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-blue-950 tracking-tight mb-6">
              Uncompromising Safety.
            </h3>
            <p className="text-lg text-slate-600">
              Our security division combines elite personnel with cutting-edge technology to provide an impenetrable shield for your assets.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-50 border border-slate-200 p-8 rounded-3xl group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-200"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-200 group-hover:border-blue-300 transition-colors shadow-sm">
                  <feature.icon className="w-6 h-6 text-sky-500" />
                </div>
                <h4 className="text-xl font-bold text-blue-950">{feature.title}</h4>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
