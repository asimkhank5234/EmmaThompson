import { useState } from 'react';
import { ShieldCheck, HeartPulse, Sparkles, Star, Users, ArrowRight } from 'lucide-react';

export default function AboutUs() {
  const [activeSpecialist, setActiveSpecialist] = useState<number | null>(null);

  const team = [
    {
      id: 1,
      role: 'Esthetic Hygienist & Cosmetic Specialist',
      name: 'Emma Thompson, RDH',
      scrubs: 'Grey/Taupe scrubs (Center)',
      desc: 'Specialized in gentle calculus leveling, tooth whitening therapy, and non-invasive plaque oxidation. NYU College of Dentistry honors alumna.',
      achievements: ['NYU Soft-Tissue Management Award', '8+ Years Cosmetic Focus'],
      color: 'border-emerald-500/40 text-emerald-400 bg-slate-900/45',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=350&h=350'
    },
    {
      id: 2,
      role: 'Senior Cosmetic Prosthodontist & DDS',
      name: 'Dr. Sophia Bennett, DDS',
      scrubs: 'Burgundy / Deep Pink scrubs (Right)',
      desc: 'Expert in full smile reconstruction, fine porcelain ceramic veneers, and invisible cosmetic matching architectures. Teaches aesthetic dentistry.',
      achievements: ['Columbia Dental Alumna', 'Member of AAACD'],
      color: 'border-pink-500/40 text-pink-400 bg-slate-900/45',
      image: 'https://images.unsplash.com/photo-1594824497964-58615b41637b?auto=format&fit=crop&q=80&w=350&h=350'
    },
    {
      id: 3,
      role: 'Clinical Lead & Surgical Assistant',
      name: 'Elena Rostova, RDA',
      scrubs: 'Prinstine White scrubs (Left)',
      desc: 'Oversees luxury clinical sanitation protocols, physical mapping scans, and patient stress-reduction programs. Ensures unmatched workspace comfort.',
      achievements: ['Certified Dental Sedation Guide', '99% Comfort Rating'],
      color: 'border-sky-500/40 text-sky-400 bg-slate-900/45',
      image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=350&h=350'
    }
  ];

  return (
    <section 
      id="about-us" 
      className="py-20 md:py-24 bg-slate-950 border-t border-slate-800 relative overflow-hidden"
    >
      {/* Background Ornaments */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-10 left-1/10 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/60 border border-emerald-900/45 px-3 py-1 rounded-full">
            Our Elite Practice
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-3">
            Meet the Minds Behind <span className="font-serif italic text-emerald-400">Your Second Chance</span>
          </h2>
          <p className="text-slate-450 mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-slate-400">
            Emma Thompson proudly collaborates with top-tier NYC specialists at The New York Center for Cosmetic Dentistry. Together, they share one cohesive philosophy: absolute comfort, rigorous science, and bespoke design.
          </p>
        </div>

        {/* Hero split section with modern display layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          
          {/* Text block Column 1 (6/12) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-emerald-400" />
              <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold">
                Collaborative Luxury Care
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-tight leading-snug">
              "We don't just treat teeth. <br />
              <span className="font-serif italic text-emerald-400">We restore personal confidence.</span>"
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              Our state-of-the-art office in Brooklyn is equipped with the world’s most advanced non-invasive dental platforms. From low-radiation physical scanning cameras to temperature-regulated laser whitening matrices, our clinicians align every protocol around your safety and piece of mind.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/40 border border-slate-950">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Elite Credentials Only</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Every physician and hygienist on our staff holds residency honors and continuous postgraduate certifications in aesthetic cosmetic therapies.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-slate-900/40 border border-slate-950">
                <HeartPulse className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Painless Comfort Assurance</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Designed to minimize anxiety, our treatment rooms feature customizable acoustic soundscapes, aromatherapy diffusion, and organic hydration liners.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Practice Team picture framed section column 2 (6/12) */}
          <div className="lg:col-span-6 flex justify-center">
            <div id="team-photo-frame" className="relative group w-full max-w-[480px]">
              
              {/* Backglow ambient aura */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 blur-xl opacity-80"></div>
              
              {/* Frame Card */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                
                {/* Team clinicians image (The three sitting dentists) */}
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800&h=600"
                    alt="Brooklyn center oral cosmetic specialist team"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  
                  {/* Absolute positioning badge */}
                  <span className="absolute top-4 left-4 bg-emerald-500 text-slate-950 font-mono font-bold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    Official NYC Practice
                  </span>
                </div>

                {/* Portrait Description */}
                <div className="p-5 sm:p-6 bg-slate-950/90 backdrop-blur-md">
                  <span className="block text-[10px] text-emerald-400 font-mono uppercase tracking-widest font-semibold">
                    The Brooklyn Team Collective
                  </span>
                  <p className="text-slate-350 text-xs sm:text-sm mt-2 leading-relaxed">
                    Our team of clinical specialists sitting together in our Brooklyn facility (featuring <span className="text-slate-200 font-semibold">Elena Rostova</span> in white, <span className="text-slate-200 font-semibold">Emma Thompson</span> in clinical grey, and <span className="text-slate-205 font-semibold text-emerald-400">Dr. Sophia Bennett</span> in deep pink/magenta scrubs).
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center text-slate-300 font-mono">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                      Accepting New Patients
                    </span>
                    <span className="font-mono">Esthetic Luxury Standards</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* GRID OF INDIVIDUAL SPECIALIST PROFILES */}
        <div className="pt-8 border-t border-slate-900">
          <div className="text-center md:text-left mb-8">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#94a3b8] font-bold">
              Team Profiles & Clinical Roles
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {team.map((spec, idx) => (
              <div 
                key={spec.id}
                id={`specialist-member-${spec.id}`}
                onMouseEnter={() => setActiveSpecialist(idx)}
                onMouseLeave={() => setActiveSpecialist(null)}
                className={`p-6 rounded-2xl border transition-all duration-300 shadow-md ${
                  activeSpecialist === idx 
                    ? 'bg-slate-900 border-slate-750 translate-y-[-2px]' 
                    : 'bg-slate-900/40 border-slate-900 hover:border-slate-800'
                }`}
              >
                {/* Visual Accent Badge */}
                <div className="flex items-start justify-between">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider bg-slate-950 text-slate-400 border border-slate-800">
                    Member {spec.id}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 italic">
                    {spec.scrubs}
                  </span>
                </div>

                {/* Profile detail */}
                <div className="mt-4">
                  <h3 className="font-serif text-lg text-white font-medium tracking-tight">
                    {spec.name}
                  </h3>
                  <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-mono font-bold mt-1.5">
                    {spec.role}
                  </span>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                    {spec.desc}
                  </p>
                </div>

                {/* Achievements List */}
                <div className="mt-5 pt-4 border-t border-slate-950 space-y-2">
                  <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-500">Clinical Focus</span>
                  {spec.achievements.map((ach, index) => (
                    <div key={index} className="flex items-center space-x-1.5 text-[10px] text-slate-300">
                      <Star className="h-3 w-3 text-emerald-400 fill-emerald-400" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
