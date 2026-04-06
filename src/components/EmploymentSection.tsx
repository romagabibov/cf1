import { motion } from 'motion/react';
import { Briefcase, ArrowRight } from 'lucide-react';

export default function EmploymentSection() {
  return (
    <section id="employment" className="py-20 sm:py-32 bg-slate-50 relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl sm:rounded-[3rem] overflow-hidden relative border border-slate-200 shadow-xl">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop" 
              alt="Team" 
              className="w-full h-full object-cover opacity-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/80 dark:from-slate-800 dark:via-slate-800/95 dark:to-slate-800/80"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 p-6 sm:p-10 md:p-20">
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 border border-blue-100">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-4xl md:text-6xl font-bold text-blue-950 mb-6 tracking-tight">
                  Join the Elite. <br />
                  <span className="text-blue-600">Build Your Career.</span>
                </h2>
                <p className="text-lg text-slate-600 mb-10 max-w-md leading-relaxed">
                  We are actively hiring licensed security professionals, property managers, and maintenance technicians. Experience competitive pay, benefits, and real growth.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {['Top-Tier Compensation', 'Health Benefits', 'Paid Training', 'Career Advancement'].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
                      <span className="text-slate-700 font-medium text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-blue-950 mb-8">Quick Application</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">First Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Last Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Position</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none">
                    <option>Security Guard (Armed)</option>
                    <option>Security Guard (Unarmed)</option>
                    <option>Fire Guard</option>
                    <option>Property Manager</option>
                  </select>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all duration-300 mt-4 flex items-center justify-center gap-2 group shadow-lg shadow-blue-600/20">
                  SUBMIT APPLICATION <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
