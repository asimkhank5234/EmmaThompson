import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutAndProfessional from './components/AboutAndProfessional';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import ReviewSection from './components/ReviewSection';
import HobbiesAesthetic from './components/HobbiesAesthetic';
import ConsultationWizard from './components/ConsultationWizard';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [vibe, setVibe] = useState<'clinical' | 'personal'>('clinical');

  // Dynamic Scroll Monitoring to highlight current nav tab
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'about-us', 'why-choose-us', 'reviews-gallery', 'hobbies', 'consultation'];
      const scrollPosition = window.scrollY + 120; // safe threshold

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToConsultation = () => {
    setActiveSection('consultation');
    const el = document.getElementById('consultation');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Floating Header */}
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      {/* Main Sections Stack */}
      <main className="flex flex-col">
        
        {/* Hero Banner Section */}
        <HeroSection 
          onScrollToConsultation={handleScrollToConsultation}
          vibe={vibe}
          setVibe={setVibe}
        />

        {/* Professional timeline & credentials side-by-side with personal card */}
        <AboutAndProfessional />

        {/* About Our Elite Practice Practice - Team Profiles */}
        <AboutUs />

        {/* Strategic Patient Advantages */}
        <WhyChooseUs />

        {/* Patient Reviews Segment containing high-fidelity visual cases */}
        <ReviewSection />

        {/* Passions Bento Grid (Bookshelf, Travel Cards, Live Acoustic Jukebox) */}
        <HobbiesAesthetic />

        {/* Interactive Diagnosis Quiz & Consultation Booking Callback */}
        <ConsultationWizard />

      </main>

      {/* Modern Footer with social connect codes */}
      <Footer />

    </div>
  );
}
