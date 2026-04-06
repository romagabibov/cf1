import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-slate-50">
      {/* 2026 Tech Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 z-0"></div>
      
      {/* Manhattan Skyscrapers Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop" 
          alt="Manhattan Skyscrapers" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Gradient White Filter: 97% bottom, 85% top */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/[0.97] to-white/85 dark:from-slate-900/[0.97] dark:to-slate-900/80"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 w-full flex flex-col items-center text-center mt-16 sm:mt-0">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-blue-200 dark:border-slate-700 text-blue-800 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-6 sm:mb-8 shadow-sm"
        >
          <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>NYC's Elite Protection & Management</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 sm:mb-6 leading-[1.1] text-blue-950 dark:text-white"
        >
          ULTIMATE PROTECTION <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 dark:from-blue-400 dark:via-blue-300 dark:to-sky-300 drop-shadow-sm">
            FOR THE CITY THAT NEVER SLEEPS.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-2xl text-slate-800 dark:text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed mb-8 sm:mb-12"
        >
          Professional Security & Real Estate Management. <br className="hidden sm:block" />
          <span className="text-blue-900 dark:text-blue-400 font-bold">Fast. Licensed. Reliable.</span>
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full sm:w-auto"
        >
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-10 py-5 bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold tracking-wide rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            REQUEST A QUOTE
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </a>
          <a 
            href="#services" 
            className="w-full sm:w-auto px-10 py-5 bg-white hover:bg-slate-50 text-blue-900 font-bold tracking-wide rounded-xl transition-all duration-300 text-lg hover:-translate-y-1 border border-slate-200 shadow-sm hover:shadow-md"
          >
            EXPLORE SERVICES
          </a>
        </motion.div>
      </div>
    </section>
  );
}
