import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import SecuritySection from './components/SecuritySection';
import IndustriesSection from './components/IndustriesSection';
import PartnersSection from './components/PartnersSection';
import EmploymentSection from './components/EmploymentSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingControls from './components/FloatingControls';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 selection:bg-yellow-400 selection:text-blue-900 transition-colors duration-300">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <SecuritySection />
        <IndustriesSection />
        <PartnersSection />
        <EmploymentSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingControls />
    </div>
  );
}
