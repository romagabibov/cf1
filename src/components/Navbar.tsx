import { useState, useEffect } from 'react';
import { Shield, Menu, X, Phone, Mail } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'SERVICES', href: '#services' },
    { name: 'SECURITY', href: '#security' },
    { name: 'INDUSTRIES', href: '#industries' },
    { name: 'PARTNERS', href: '#partners' },
    { name: 'EMPLOYMENT', href: '#employment' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      {/* Top Priority Contact Bar */}
      <div className="bg-blue-700 text-white py-2 px-4 sm:px-6 text-xs sm:text-sm font-bold flex flex-col sm:flex-row justify-center md:justify-end items-center gap-2 sm:gap-6">
        <a href="tel:+1800555MAXX" className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
          <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" /> 1 (800) 555-MAXX
        </a>
        <a href="mailto:info@maxxisecurity.com" className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
          <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" /> info@maxxisecurity.com
        </a>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 py-3 shadow-sm' : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-4 sm:py-5 border-b border-slate-200/50 dark:border-slate-800/50'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <Shield className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform" />
            <span className="font-display font-bold text-2xl text-blue-950 tracking-tight">MAXXI</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-bold tracking-widest text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-blue-950 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 px-6 flex flex-col gap-4 shadow-2xl">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="text-sm font-bold tracking-widest text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 py-2 border-b border-slate-100 dark:border-slate-800"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
