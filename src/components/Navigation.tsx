import { useState, useEffect } from 'react';
import { Menu, X, Globe, PhoneCall, Facebook } from 'lucide-react';
import { personalDetails } from '../data';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Dynamic clock
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'America/New_York'
      }) + ' EST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const menuItems = [
    { id: 'about', label: 'Biography' },
    { id: 'experience', label: 'Professional' },
    { id: 'about-us', label: 'About Us' },
    { id: 'why-choose-us', label: 'Why Us' },
    { id: 'reviews-gallery', label: 'Transformations' },
    { id: 'hobbies', label: 'Hobbies & Interests' },
    { id: 'consultation', label: 'Smile Assistant' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav 
      id="nav-container"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg py-3' 
          : 'bg-slate-900/40 backdrop-blur-sm border-b border-slate-800/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-serif font-bold text-lg tracking-wider transition-all duration-300 hover:scale-105">
              ET
            </div>
            <div>
              <span className="block text-white font-serif text-lg font-semibold tracking-wide leading-tight">
                Emma Thompson
              </span>
              <span className="block text-[10px] text-emerald-400 font-mono uppercase tracking-widest leading-none">
                Cosmetic Specialist
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-xs lg:text-sm font-medium tracking-wide transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-900/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Clock & Action Widgets */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right font-mono text-[10px] text-slate-400 flex flex-col justify-center">
              <span className="flex items-center text-emerald-400 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                Brooklyn Clinic NYC
              </span>
              <span>{currentTime}</span>
            </div>

            <a
              href={personalDetails.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-facebook-link"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs tracking-wider transition-all duration-200 shadow-md shadow-emerald-950/20 active:translate-y-[1px]"
            >
              <Facebook className="h-3.5 w-3.5" />
              <span>Facebook Connect</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <a
              href={personalDetails.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-900/40 text-emerald-400"
              title="Connect on Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none border border-slate-800"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-slate-900 border-b border-slate-800 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-1 gap-1.5 pt-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? 'text-emerald-400 bg-emerald-950/50 border border-emerald-900/40 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col space-y-3 px-2">
            <div className="flex items-center text-xs font-mono text-slate-400">
              <Globe className="h-3.5 w-3.5 text-emerald-500 mr-2" />
              <span>NYC Clinical Time: {currentTime}</span>
            </div>
            <a
              href={personalDetails.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-emerald-600 text-white text-sm font-semibold tracking-wide"
            >
              <Facebook className="h-4 w-4" />
              <span>Connect on Facebook</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
