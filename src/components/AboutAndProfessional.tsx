import { useState } from 'react';
import { Briefcase, GraduationCap, MapPin, CheckCircle2, User, Globe, Heart, ShieldCheck, Building2 } from 'lucide-react';
import { careerTimeline, personalDetails } from '../data';

export default function AboutAndProfessional() {
  const [activeTab, setActiveTab] = useState<'work' | 'education' | 'identity'>('work');

  const filteredTimeline = careerTimeline.filter(item => item.type === activeTab);

  return (
    <section 
      id="experience" 
      className="py-20 md:py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/60 border border-emerald-900/40 px-3 py-1 rounded-full">
            Journey & Identity
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-3">
            Elite Training meets <span className="font-serif italic text-emerald-400">Quiet Care</span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            Delivering luxurious aesthetics begins with rigorous clinical preparation and ends with understanding each patient’s unique persona. Explore Emma's background and identity details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Tabs Selector Sidebar (4/12 cols) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('work')}
              id="timeline-tab-work"
              className={`flex-1 lg:flex-none flex items-center justify-center lg:justify-start space-x-3 px-4 py-3.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'work'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Briefcase className="h-4.5 w-4.5 shrink-0" />
              <span>Cosmetic Appointments</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              id="timeline-tab-education"
              className={`flex-1 lg:flex-none flex items-center justify-center lg:justify-start space-x-3 px-4 py-3.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'education'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <GraduationCap className="h-4.5 w-4.5 shrink-0" />
              <span>Dental Education</span>
            </button>
            <button
              onClick={() => setActiveTab('identity')}
              id="timeline-tab-identity"
              className={`flex-1 lg:flex-none flex items-center justify-center lg:justify-start space-x-3 px-4 py-3.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'identity'
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <User className="h-4.5 w-4.5 shrink-0" />
              <span>Personal Identity</span>
            </button>
          </div>

          {/* Timeline Content / Panel (8/12 cols) */}
          <div id="timeline-panel" className="lg:col-span-8 min-h-[350px]">
            {activeTab !== 'identity' ? (
              <div className="space-y-6">
                {filteredTimeline.map((item) => (
                  <div 
                    key={item.id}
                    className="p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-md transform transition duration-300 hover:border-slate-700 hover:translate-y-[-1px]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800/60 pb-4">
                      <div>
                        <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-emerald-400 text-xs sm:text-sm mt-1 flex items-center">
                          <Building2 className="h-3.5 w-3.5 mr-1 text-emerald-500/80" />
                          {item.institution}
                        </p>
                      </div>
                      <span className="inline-flex self-start sm:self-center px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-slate-900 text-slate-400 border border-slate-800">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mt-4">
                      {item.description}
                    </p>

                    {item.bullets && item.bullets.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-slate-800/40">
                        <h4 className="text-[10px] font-mono tracking-wider uppercase text-emerald-400 leading-none">
                          {item.bulletsTitle || 'Highlights'}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {item.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-400">
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2.5 shrink-0 mt-0.5" />
                              <span className="leading-tight">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* Identity Profile Grid Card */
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800 shadow-md">
                <h3 className="font-serif text-xl text-white font-medium tracking-tight border-b border-slate-800 pb-4">
                  Emma Thompson — Portrait Profile
                </h3>

                <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                  "I value clinical rigor and continuous growth, but my patience, empathy, and balanced perspective are what define me as an individual. Connecting with patients goes beyond simple treatment—it’s about appreciating their lives."
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  
                  {/* Card 1: Relational */}
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-lg bg-red-950/40 border border-red-900/40 flex items-center justify-center text-red-400">
                      <Heart className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">Relational Status</span>
                      <span className="block text-sm font-semibold text-white mt-0.5">{personalDetails.status}</span>
                    </div>
                  </div>

                  {/* Card 2: Gender */}
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-lg bg-emerald-950/40 border border-emerald-900/40 flex items-center justify-center text-emerald-400">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">Gender Group</span>
                      <span className="block text-sm font-semibold text-white mt-0.5">{personalDetails.gender}</span>
                    </div>
                  </div>

                  {/* Card 3: Languages */}
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-lg bg-teal-950/40 border border-teal-900/40 flex items-center justify-center text-teal-400">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">Languages Spoken</span>
                      <span className="block text-sm font-semibold text-white mt-0.5">
                        {personalDetails.languages.join(', ')}
                      </span>
                    </div>
                  </div>

                  {/* Card 4: Location */}
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-lg bg-amber-950/40 border border-amber-900/40 flex items-center justify-center text-amber-500">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">Current Base</span>
                      <span className="block text-sm font-semibold text-white mt-0.5">{personalDetails.location}</span>
                    </div>
                  </div>

                </div>

                {/* Patient Safety Pledge */}
                <div className="mt-8 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/30 flex items-start space-x-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-emerald-400 font-bold text-xs uppercase tracking-wide">Specialist Safety Standard</h4>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                      Emma’s treatments prioritize maximum comfort, thorough explanation of cosmetic therapeutics, and strict adherence to the highest clinical hygiene protocols.
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
