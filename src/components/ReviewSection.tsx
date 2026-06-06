import { useState } from 'react';
import { Star, ShieldCheck, Quote, ArrowLeftRight, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ReviewSection() {
  const [activeCase, setActiveCase] = useState(0);
  const [showAfter, setShowAfter] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });

  const cases = [
    {
      id: 0,
      name: "Michael R.",
      age: 38,
      location: "Brooklyn, NY",
      concern: "Diastema (severe spacing), yellowing, and irregular alignment",
      treatment: "10 E.Max Porcelain Veneers & Whitening",
      duration: "2 Sessions (10 days total)",
      reviewText: "I've hid my smile for over 15 years because of the heavy spacing and tobacco staining. Emma and Dr. Sophia designed veneers that didn't just rebuild my teeth—they restored my entire facial structure. The process was completely painless, and the translucent margin looks so biological! My closest friends think I just have amazing genetics.",
      rating: 5,
      clinicalNotes: "Designed customized wider lateral profiles to bridge diastema naturally and utilized multi-shaded layering to align with natural bone structure.",
      // Matching attachment 1 themes (Side lab look & male smiling sequences)
      beforeImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600&h=500", 
      afterImg: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600&h=500"
    },
    {
      id: 1,
      name: "Sarah L.",
      age: 29,
      location: "Astoria, NY",
      concern: "Crowded anterior incisors and enamel micro-fractures",
      treatment: "8 Upper Anterior Hand-Layered Feldspathic Veneers",
      duration: "2 Sessions (14 days)",
      reviewText: "The cross-bite and wear on my front teeth made me look much older. This team did an absolute masterpieces on me. They created 3D physical mock-ups so I could preview my smile before committing. The precision is mind-blowing. Zero sensitivity, gorgeous symmetry, and matching shade.",
      rating: 5,
      clinicalNotes: "Minor clinical gum recontouring on upper arch followed by conservative tooth preparation. Achieved correct golden proportions with feldspathic porcelain.",
      // Matching attachment 2 themes (Upper/lower crowding close-up and bonding)
      beforeImg: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=600&h=500",
      afterImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600&h=500"
    },
    {
      id: 2,
      name: "Helena G.",
      age: 34,
      location: "Manhattan, NY",
      concern: "Uneven smile line, microdontia (small teeth), and gummy alignment",
      treatment: "10 Premium Symmetrical Veneers & Laser Gum Sculpting",
      duration: "2 Sessions (12 days)",
      reviewText: "I always felt my teeth were too small and uneven, making my smile look very gummy. Emma Thompson expertly mapped out the mathematical proportions during our consultation. The results exceeded every hope. A perfect, symmetrical, bright white smile that builds my day.",
      rating: 5,
      clinicalNotes: "Laser gingival lengthening to expose healthy crowns followed by ultra-thin veneers to widen smile corridor and fix canted arch lines.",
      // Matching attachment 3 themes (Gummy/slightly tilted before vs perfect horizontal white plane veneers after)
      beforeImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600&h=500",
      afterImg: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=500"
    }
  ];

  const handleToggleAfter = (idx: number) => {
    setShowAfter(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <section 
      id="reviews-gallery" 
      className="py-20 md:py-24 bg-slate-900/50 border-t border-slate-950 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Header section with ratings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/60 border border-emerald-900/40 px-3 py-1 rounded-full inline-block">
            Verified Success Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-3">
            Real Smile Transformations
          </h2>
          <p className="text-slate-400 mt-4 text-xs sm:text-sm md:text-base leading-relaxed">
            Witness the biological accuracy and exquisite clinical workmanship. Tap "Before" or "After" on each case to see the exact tooth-level cosmetic recovery.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 mt-8 p-3 rounded-2xl bg-slate-950/50 border border-slate-800/60 max-w-xl mx-auto">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-slate-300 font-mono">
              <span className="text-emerald-400 font-bold">4.9/5 Rating</span> based on 450+ cosmetic cases
            </span>
          </div>
        </div>

        {/* LAYOUT FOR LAPTOPS, TABLETS, PHONES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* SATELLITE CONTROLS COLUMN (Laptops: 4/12 width) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1 px-1">
              Explore Photographic Case Files
            </span>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
              {cases.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => setActiveCase(cs.id)}
                  className={`p-2 sm:p-3 md:p-4 rounded-xl text-center lg:text-left border transition-all duration-300 ${
                    activeCase === cs.id
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400 shadow-lg'
                      : 'bg-slate-950/30 border-slate-900/60 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1">
                    <span className="font-serif text-xs sm:text-sm md:text-base font-semibold block">
                      {cs.name}
                    </span>
                    <span className="hidden lg:inline text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-slate-400">
                      Case {cs.id + 1}
                    </span>
                  </div>
                  <span className="hidden sm:block text-[10px] text-slate-400 mt-1 line-clamp-1">
                    {cs.treatment}
                  </span>
                </button>
              ))}
            </div>

            {/* General practice badge info box */}
            <div className="hidden lg:block p-5 rounded-2xl bg-slate-950/40 border border-slate-900 space-y-3">
              <div className="flex items-center space-x-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  Surgical Cleanliness Standards
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                All smile transformations are performed following the absolute sterilization and cosmetic preparation guidelines established by the American Dental Association.
              </p>
            </div>
          </div>

          {/* CHOSEN CASE VIEWER WITH BEFORE/AFTER DYNAMIC IMAGE SHIFT (Laptops: 8/12 width) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {cases.map((cs) => {
                if (cs.id !== activeCase) return null;
                const isAfterActive = showAfter[cs.id];
                return (
                  <motion.div
                    key={cs.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-950/70 border border-slate-900 rounded-2xl overflow-hidden p-5 sm:p-6 shadow-xl relative"
                  >
                    {/* Left or Top image switcher (6/12 width on tablet/laptop) */}
                    <div className="md:col-span-6 space-y-4">
                      
                      {/* Image viewport frame */}
                      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                        <img 
                          src={isAfterActive ? cs.afterImg : cs.beforeImg} 
                          alt={`${cs.name} Dental Transformation`}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Overlay with image status info */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex flex-col justify-end p-4">
                          <div className="flex justify-between items-center bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800/80">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                              Viewing: {isAfterActive ? "After Restoration" : "Before Treatment"}
                            </span>
                          </div>
                        </div>

                        {/* Top banner tag */}
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[8px] bg-slate-950/85 text-emerald-400 font-mono tracking-widest uppercase border border-slate-800">
                          Active Resolution Case
                        </span>
                      </div>

                      {/* Before / After toggle button matrix */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setShowAfter(prev => ({ ...prev, [cs.id]: false }))}
                          className={`py-2 px-3 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 border ${
                            !isAfterActive 
                              ? 'bg-slate-900 text-white border-slate-700 shadow'
                              : 'bg-slate-950/30 text-slate-500 border-transparent hover:text-slate-350 hover:bg-slate-900/40'
                          }`}
                        >
                          Show "Before"
                        </button>
                        <button
                          onClick={() => setShowAfter(prev => ({ ...prev, [cs.id]: true }))}
                          className={`py-2 px-3 rounded-lg text-xs font-mono font-bold uppercase transition-all duration-200 border ${
                            isAfterActive 
                              ? 'bg-emerald-950/50 text-emerald-400 border-emerald-500/30 shadow'
                              : 'bg-slate-950/30 text-slate-500 border-transparent hover:text-slate-350 hover:bg-slate-900/40'
                          }`}
                        >
                          Show "After/Veneers"
                        </button>
                      </div>

                      {/* Interactive slide indicator */}
                      <div className="p-3.5 rounded-lg bg-slate-900/40 border border-slate-900 text-[11px] text-slate-400 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <ArrowLeftRight className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>Tap tabs above to swap perspective</span>
                        </div>
                        <span className="font-mono text-emerald-400 font-medium">Click to study comparison</span>
                      </div>

                    </div>

                    {/* Right column detailed text (6/12 width on tablet/laptop) */}
                    <div className="md:col-span-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        
                        {/* Name and Case specs */}
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-serif text-xl text-white font-medium">
                              {cs.name}
                            </h3>
                            <span className="text-xs text-slate-400 font-mono">
                              (Age {cs.age})
                            </span>
                          </div>
                          
                          <span className="block text-[11px] text-emerald-400 font-mono tracking-wider font-semibold uppercase mt-0.5">
                            {cs.treatment}
                          </span>
                        </div>

                        {/* Case metrics banner */}
                        <div className="grid grid-cols-2 gap-2 bg-slate-900/50 border border-slate-900/80 p-3 rounded-xl text-xs font-mono">
                          <div>
                            <span className="block text-[9px] text-slate-500">CONCERN</span>
                            <span className="text-slate-300 font-medium line-clamp-1" title={cs.concern}>
                              {cs.concern}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-slate-500">TIMELINE</span>
                            <span className="text-slate-300 font-medium">
                              {cs.duration}
                            </span>
                          </div>
                        </div>

                        {/* Core quote review text */}
                        <div className="relative">
                          <Quote className="absolute -top-3 -left-3 h-8 w-8 text-emerald-500/10 rotate-180" />
                          <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed pl-4 relative z-10">
                            "{cs.reviewText}"
                          </p>
                        </div>

                        {/* Clinical observations from diagnosis */}
                        <div className="p-3.5 rounded-xl border border-slate-900 bg-slate-950 font-sans text-[11px] leading-relaxed">
                          <div className="flex items-center space-x-1.5 text-slate-400 mb-1.5 font-bold uppercase tracking-wider text-[9px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                            <span>Clinical Prosthodontic Notes</span>
                          </div>
                          <p className="text-slate-400 leading-relaxed font-sans">
                            {cs.clinicalNotes}
                          </p>
                        </div>

                      </div>

                      {/* Stars and verified tag */}
                      <div className="pt-4 mt-4 border-t border-slate-900/80 flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          {[...Array(cs.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                        <span className="flex items-center text-[10px] font-mono text-emerald-400">
                          <Check className="h-3 w-3 mr-1" /> Verified Dental Patient
                        </span>
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
