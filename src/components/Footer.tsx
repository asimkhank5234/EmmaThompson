import { Facebook, ShieldAlert, Heart, Calendar } from 'lucide-react';
import { personalDetails } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-container" className="bg-slate-950 text-slate-400 py-12 md:py-16 border-t border-slate-900 leading-relaxed text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10 border-b border-slate-900">
          
          {/* Col 1 (4/12 cols): Brand pitch */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-9 w-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-serif font-bold text-base tracking-wide">
                ET
              </div>
              <span className="text-white font-serif font-semibold text-lg tracking-wide">Emma Thompson</span>
            </div>
            
            <p className="text-xs text-slate-400 font-sans max-w-sm">
              "A healthy smile is a quiet kind of luxury. Every smile deserves a second chance." Registered cosmetic specialist based in Brooklyn, NY.
            </p>

            <div className="flex space-x-3">
              <a
                href={personalDetails.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition shadow-inner"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2 (3/12 cols): Practice Location */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-mono text-[10px] uppercase font-bold tracking-widest text-[#94a3b8] leading-none">
              Brooklyn Practice Location
            </h4>
            <div className="space-y-1.5 font-sans leading-relaxed">
              <p className="text-white text-xs font-semibold">The New York Center for Cosmetic Dentistry</p>
              <p className="text-slate-400">NYU College of Dentistry Dental Hygiene Graduate</p>
              <p className="text-slate-500 font-mono text-[11px]">Brooklyn, NY • Manhattan, NYC</p>
            </div>
          </div>

          {/* Col 3 (3/12 cols): Fast actions */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-mono text-[10px] uppercase font-bold tracking-widest text-[#94a3b8] leading-none">
              Client Quick Links
            </h4>
            <ul className="space-y-1.5 font-sans">
              <li>
                <a 
                  href="#about"
                  className="hover:text-emerald-400 transition"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Biography Profile
                </a>
              </li>
              <li>
                <a 
                  href="#experience"
                  className="hover:text-emerald-400 transition"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Work & NYU Credentials
                </a>
              </li>
              <li>
                <a 
                  href="#hobbies"
                  className="hover:text-emerald-400 transition"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('hobbies')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  After Hours & Passions
                </a>
              </li>
              <li>
                <a 
                  href="#consultation"
                  className="hover:text-emerald-400 transition"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Smile Diagnostics Assistance
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
          <p>© {currentYear} Emma Thompson. All professional dental codes and standards applied.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              Made with <Heart className="h-3 w-3 text-red-500 mx-1 fill-red-500" /> in Brooklyn
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center">
              <ShieldAlert className="h-3 w-3 text-emerald-500 mr-1" />
              Prestige Esthetics LLC
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
