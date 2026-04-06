import { Shield } from 'lucide-react';

export default function Footer() {
  const links = [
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
    <footer className="bg-blue-950 border-t border-blue-900 pt-16 sm:pt-20 pb-8 sm:pb-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-10 h-10 text-yellow-400" />
              <span className="font-display font-bold text-3xl text-white tracking-tight">MAXXI</span>
            </div>
            <p className="text-blue-200 max-w-md text-base leading-relaxed">
              Ultimate protection and premium real estate management for the city that never sleeps. Licensed, bonded, and ready to serve 24/7.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm font-bold tracking-wider text-blue-300">
              {links.slice(0, 4).map(link => (
                <li key={link.name}><a href={link.href} className="hover:text-yellow-400 transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm font-bold tracking-wider text-blue-300">
              {links.slice(4).map(link => (
                <li key={link.name}><a href={link.href} className="hover:text-yellow-400 transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-900/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-blue-400 text-sm font-medium">
              &copy; {new Date().getFullYear()} Maxxi Security & Real Estate. All rights reserved.
            </p>
            <p className="text-blue-400/80 text-xs">
              Powered by <a href="https://coyora.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 transition-colors">Coyora Studio</a>
            </p>
          </div>
          <div className="flex gap-6 text-blue-400 text-sm font-medium">
            <span>NYS License #11000000000</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
