import { Shield, Sparkles, MapPin, Award, HeartHandshake, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Sparkles,
      title: "Artistic Golden Proportions Matrix",
      desc: "Each smile is 3D-mapped according to your natural facial contours, lip lines, and skin undertones. We construct restorations designed specifically for your organic beauty, rather than standardized templates."
    },
    {
      icon: Shield,
      title: "Ultra-Conservative Preservation",
      desc: "We prioritize microscopic, conservative dental preparation techniques. This ensures we preserve maximum native tooth enamel, maintaining physical structural integrity while achieving pristine aesthetic brilliance."
    },
    {
      icon: Award,
      title: "NYU & Ivy-League Pedigree",
      desc: "Emma Thompson and our collaborative specialists bring honors credentials from top-tier research institutions, coupled with continuous masterclass training under global leaders in aesthetic dentistry."
    },
    {
      icon: HeartHandshake,
      title: "Spa-Level Anti-Anxiety Care",
      desc: "Bid farewell to clinical dread. Our premium treatment suites feature noise-canceling acoustics, custom soundscapes, optional aromatherapy, heated organic leather seats, and post-appointment hydration bars."
    }
  ];

  return (
    <section 
      id="why-choose-us" 
      className="py-20 md:py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden"
    >
      {/* Visual Accent Ambient Glows */}
      <div className="absolute top-1/4 left-5 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-5 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/65 border border-emerald-900/40 px-3/5 py-1 rounded-full inline-block">
            The Patient Advantage
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-4">
            Why Discerning Patients Choose <span className="italic text-emerald-400 font-serif">Our Practice</span>
          </h2>
          <p className="text-slate-400 mt-4 text-xs sm:text-sm md:text-base leading-relaxed">
            We blend rigorous scientific accuracy with a classic artistic eye to construct smiles that look pristine, naturally translucent, and structurally safe for decades.
          </p>
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-slate-900 hover:border-slate-800 transition-all duration-300"
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/[0.015] rounded-2xl transition-colors duration-300" />

                <div className="flex flex-col sm:flex-row gap-4 items-start relative z-10">
                  <div className="h-12 w-12 rounded-xl bg-emerald-950/40 border border-emerald-900/50 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-serif text-white font-medium group-hover:text-emerald-350 transition-colors duration-200">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Accents - Live Status Bar */}
        <div className="mt-12 p-4 sm:p-5 rounded-2xl border border-slate-900 bg-slate-950/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>99.4% Patient Care Satisfaction Rating</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-800" />
          <div className="flex items-center space-x-1">
            <span className="text-emerald-400 font-bold">100% Biocompatible</span>
            <span>Metal-free ceramic crown structures</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-800" />
          <div className="flex items-center space-x-2">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
            <span>Serving Brooklyn & Greater NYC</span>
          </div>
        </div>

      </div>
    </section>
  );
}
