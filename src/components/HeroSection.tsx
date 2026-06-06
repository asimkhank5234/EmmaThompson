import { useState } from 'react';
import { MapPin, Sparkles, Award, GraduationCap, Heart, Music, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { personalDetails } from '../data';

interface HeroSectionProps {
  onScrollToConsultation: () => void;
  vibe: 'clinical' | 'personal';
  setVibe: (vibe: 'clinical' | 'personal') => void;
}

export default function HeroSection({ onScrollToConsultation, vibe, setVibe }: HeroSectionProps) {
  const [copiedText, setCopiedText] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(personalDetails.facebookUrl);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <section 
      id="about" 
      className="relative pt-32 pb-20 md:py-36 bg-slate-950 overflow-hidden leading-relaxed"
    >
      {/* Abstract Design Elements */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/10 right-1/10 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Toggle Mode Banner */}
        <div id="vibe-switcher-container" className="flex justify-center mb-8 md:mb-12">
          <div className="inline-flex items-center p-1 rounded-full bg-slate-900 border border-slate-800 shadow-inner">
            <button
              onClick={() => setVibe('clinical')}
              id="hero-vibe-clinical-btn"
              className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                vibe === 'clinical'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Cosmetic Expert</span>
            </button>
            <button
              onClick={() => setVibe('personal')}
              id="hero-vibe-personal-btn"
              className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                vibe === 'personal'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Personal Vibe</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Info (7/12 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8">
            
            {/* Tagline */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 shadow-sm animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                Now Practicing in Brooklyn
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider bg-slate-900 text-slate-400 border border-slate-800">
                NYU College of Dentistry Alumna
              </span>
            </div>

            {/* Custom Intro */}
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-medium tracking-tight leading-tight">
                {vibe === 'clinical' ? (
                  <>
                    A healthy smile is <br />
                    <span className="font-serif italic text-emerald-400 font-normal">
                      a quiet kind of luxury.
                    </span>
                  </>
                ) : (
                  <>
                    Meet Emma: Dentist, <br />
                    <span className="font-serif italic text-emerald-400 font-normal">
                      Traveler, & Reader.
                    </span>
                  </>
                )}
              </h1>
              
              <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl font-sans leading-relaxed">
                {vibe === 'clinical' ? (
                  "Every smile deserves a second chance. Based in Brooklyn, Emma designs confidence-infused aesthetics at the New York Center for Cosmetic Dentistry with delicate detail and clinical mastery."
                ) : (
                  "Beyond the white coat and clinical precision, Emma loves country music acoustic sessions, history and finance deep dives, and seeking serene, fresh air in the highest peaks."
                )}
              </p>
            </div>

            {/* Core Quotes Block */}
            <div 
              id="quote-luxurious-card" 
              className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-800/80 shadow-md flex flex-col justify-between"
            >
              <div className="absolute top-4 right-6 text-emerald-500/10 font-serif text-8xl line-height-none pointer-events-none">“</div>
              <p className="text-slate-200 font-serif italic text-base sm:text-lg leading-relaxed relative z-10">
                “A healthy smile is a quiet kind of luxury. Every smile deserves a second chance.”
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-emerald-400 font-mono tracking-widest uppercase">— Emma Thompson, RDH</span>
                <span className="text-xs text-slate-500 font-mono flex items-center">
                  🦷 Dental Aesthetician
                </span>
              </div>
            </div>

            {/* Credentials Pills Grid */}
            <div id="quick-highlights" className="grid grid-cols-2 gap-4">
              {vibe === 'clinical' ? (
                <>
                  <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-900/80 flex items-start space-x-3">
                    <Award className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-semibold text-xs tracking-wide">Aesthetic Focused</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">High-end smile enhancement</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-900/80 flex items-start space-x-3">
                    <GraduationCap className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-semibold text-xs tracking-wide">NYU Honors Graduate</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Advanced hygiene programs</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-900/80 flex items-start space-x-3">
                    <BookOpen className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-semibold text-xs tracking-wide">History/Finance</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Avid learner of systems</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-900/80 flex items-start space-x-3">
                    <Music className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-semibold text-xs tracking-wide">Country Music</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">Guitars & lyric appreciation</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Interactive Hero Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={onScrollToConsultation}
                id="hero-cta-consult-btn"
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-emerald-500/20 active:translate-y-[1px]"
              >
                <span>Free Smile Diagnostics</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={handleShare}
                id="hero-share-facebook-btn"
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-sm font-semibold transition-all active:translate-y-[1px]"
              >
                {copiedText ? (
                  <span className="text-emerald-400">✓ Link Copied!</span>
                ) : (
                  <>
                    <span>Share Emma's Page</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Column 2: Elegant Image Frame with Badges (5/12 cols) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative group w-full max-w-[380px]">
              
              {/* Backglow glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 blur-xl opacity-80 group-hover:opacity-100 transition duration-500"></div>
              
              {/* Main Image Plate */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-2xl transition-all duration-500 group-hover:scale-[1.01] aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=700&h=700"
                  alt="Emma Thompson Professional Clinician"
                  className="w-full h-full object-cover grayscale-10 group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Gradient Shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                {/* Overlaid Badges */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col space-y-2">
                  <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3.5 py-2.5 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-emerald-400 font-mono uppercase tracking-widest font-semibold">Active Practice</span>
                      <span className="block text-xs font-semibold text-white">Brooklyn Center NYC</span>
                    </div>
                    <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
                  </div>
                </div>
              </div>

              {/* Floating Badge (Nurtured approach badge) */}
              <div className="absolute -top-4 right-0 sm:-right-4 bg-emerald-500 text-slate-950 border-4 border-slate-950 rounded-2xl p-3 flex flex-col items-center justify-center shadow-lg transform rotate-6 hover:rotate-0 transition-all duration-300">
                <span className="block font-serif text-lg font-bold leading-none">100%</span>
                <span className="block text-[9px] font-mono font-bold uppercase tracking-widest text-slate-800 text-center">Pure Luxury</span>
              </div>

              {/* Floating Soft Info Box */}
              <div className="absolute -left-6 top-1/3 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl hidden sm:flex items-center space-x-3 max-w-[200px] shadow-lg">
                <div className="h-8 w-8 rounded-lg bg-emerald-950/80 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 leading-none">Status</span>
                  <span className="block text-xs font-bold text-white mt-1">Accepting New Smiles</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
