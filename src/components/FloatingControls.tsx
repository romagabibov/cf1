import { useState, useEffect } from 'react';
import { ArrowUp, Moon, Sun } from 'lucide-react';

export default function FloatingControls() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      <button 
        onClick={toggleTheme}
        className="w-12 h-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all text-blue-950 dark:text-yellow-400"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
      
      <button 
        onClick={scrollToTop}
        className={`w-12 h-12 bg-yellow-400 hover:bg-yellow-500 text-blue-950 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}
