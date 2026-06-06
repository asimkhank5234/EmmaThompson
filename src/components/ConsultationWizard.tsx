import React, { useState } from 'react';
import { Smile, Sparkles, Shield, Send, CheckCircle2, RefreshCw, Calendar, Sparkle } from 'lucide-react';

export default function ConsultationWizard() {
  const [step, setStep] = useState(1);
  const [concern, setConcern] = useState('');
  const [timeSinceVisit, setTimeSinceVisit] = useState('');
  const [priority, setPriority] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Callback Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    note: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const concernsList = [
    { id: 'whitening', label: 'Stained or Discolored Tooth Shade', desc: 'Looking for a premium shade lift and deep stain removal.', icon: Sparkles },
    { id: 'restoration', label: 'Chips, Cracks, or Minor Wear', desc: 'Seeking veneer consultations or tooth reconstruction answers.', icon: Shield },
    { id: 'maintenance', label: 'Pristine Health & Tartar Scaling', desc: 'Maintaining clean foundations and peak gum health.', icon: Smile },
  ];

  const timeframes = [
    { id: 'recent', label: '6 months or less', points: 3 },
    { id: 'medium', label: '1 to 2 years', points: 2 },
    { id: 'long', label: 'More than 2 years', points: 1 },
  ];

  const priorities = [
    { id: 'fast', label: 'A quick aesthetic glow-up', desc: 'Immediate shade improvement for an upcoming special event.' },
    { id: 'thorough', label: 'Comprehensive restoration', desc: 'Planning durable, life-changing cosmetic changes.' },
    { id: 'health', label: 'Health-first scaling focus', desc: 'Resolving mild bleeding or calcium build-up first.' },
  ];

  const handleNextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleReset = () => {
    setConcern('');
    setTimeSinceVisit('');
    setPriority('');
    setStep(1);
    setIsSubmitting(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const getSmileRecipe = () => {
    if (concern === 'whitening') {
      return {
        title: "The Luminous Aesthetic Protocol",
        desc: "Because a healthy smile is a quiet luxury, you are an excellent match for premium stain lift therapy combined with chairside laser micro-whitening.",
        points: [
          "Non-invasive luxury plaque scaling.",
          "Targeted deep tea/coffee stain oxidation therapy.",
          "Custom hydration seals to prevent transient post-whitening sensitivity."
        ],
        time: "1 Session of 60 minutes"
      };
    } else if (concern === 'restoration') {
      return {
        title: "The Second-Chance Restoration Blueprint",
        desc: "Minor wear and chips deserve clinical artistry. Emma partners with prestige technicians to craft beautiful, natural-looking porcelain solutions.",
        points: [
          "High-definition physical mapping of tooth structures.",
          "Shade compatibility blending for seamless restorations.",
          "Custom conservative preparation to preserve your natural enamel."
        ],
        time: "Consultation + 2 Aesthetic stages"
      };
    } else {
      return {
        title: "The Foundations Wellness Masterclass",
        desc: "Beautiful cosmetics always rest upon stellar biological health. Emma specializes in precision gentle calculus leveling and soft-tissue care.",
        points: [
          "Micro-abrasive therapeutic plaque debridement.",
          "Periodontal pocket irrigation for biological health.",
          "Instructional guide on history/finance of cosmetic dental longevity."
        ],
        time: "1 Session of 45 minutes"
      };
    }
  };

  const recipe = getSmileRecipe();

  return (
    <section 
      id="consultation" 
      className="py-20 md:py-24 bg-slate-900 border-t border-slate-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest font-semibold bg-emerald-950/60 border border-emerald-900/40 px-3 py-1 rounded-full">
            Luxury Diagnostics
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight mt-3">
            Your Smile Deserves <span className="font-serif italic text-emerald-400">A Second Chance</span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            Take a 60-second diagnostic evaluation designed by Emma in Brooklyn. Find your perfect clinical smile therapy options or send an inquiry to coordinate your next visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Column 1: Multi-Step Evaluation Card (7/12 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl flex flex-col justify-between h-full">
              
              {/* Card top bar */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Sparkle className="h-4.5 w-4.5 text-emerald-400" />
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
                      Smile Assistant Program
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-semibold bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-900/50">
                    Step {step} of 4
                  </span>
                </div>

                {/* Progress dot indicator */}
                <div className="flex space-x-1.5 mb-6">
                  {[1, 2, 3, 4].map((s) => (
                    <div 
                      key={s} 
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        s <= step ? 'bg-emerald-500' : 'bg-slate-800'
                      }`}
                    ></div>
                  ))}
                </div>

                {/* Step 1: Concern */}
                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                    <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-tight">
                      What is your primary smile concern?
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
                      Select the primary objective you would like to discuss with Emma.
                    </p>
                    <div className="space-y-3">
                      {concernsList.map((item) => {
                        const Icon = item.icon;
                        const isSelected = concern === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setConcern(item.id)}
                            id={`diagnostic-concern-${item.id}`}
                            className={`w-full text-left p-4 rounded-xl border flex items-start space-x-4 transition-all ${
                              isSelected
                                ? 'bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/30'
                                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                            }`}
                          >
                            <div className={`p-2 rounded-lg shrink-0 ${
                              isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-400'
                            }`}>
                              <Icon className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <span className={`block text-xs sm:text-sm font-semibold truncate ${
                                isSelected ? 'text-emerald-400' : 'text-slate-200'
                              }`}>
                                {item.label}
                              </span>
                              <span className="block text-[11px] text-slate-400 mt-0.5 whitespace-normal">
                                {item.desc}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Last dental visit */}
                {step === 2 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                    <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-tight">
                      How long has it been since your last dental hygiene session?
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
                      Understanding clinical gaps helps us tailor stain-removal guidelines.
                    </p>
                    <div className="space-y-3">
                      {timeframes.map((item) => {
                        const isSelected = timeSinceVisit === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setTimeSinceVisit(item.id)}
                            id={`diagnostic-visit-${item.id}`}
                            className={`w-full text-left p-4 rounded-xl border flex justify-between items-center transition-all ${
                              isSelected
                                ? 'bg-emerald-950/40 border-emerald-500 text-emerald-400'
                                : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/70'
                            }`}
                          >
                            <span className="text-xs sm:text-sm font-semibold">{item.label}</span>
                            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">
                              Option
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 3: Priority */}
                {step === 3 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-200">
                    <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-tight">
                      What is your key priority for treatments?
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 mb-5">
                      Matching your personal timeline with correct therapeutic solutions.
                    </p>
                    <div className="space-y-3">
                      {priorities.map((item) => {
                        const isSelected = priority === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setPriority(item.id)}
                            id={`diagnostic-priority-${item.id}`}
                            className={`w-full text-left p-4 rounded-xl border flex flex-col transition-all ${
                              isSelected
                                ? 'bg-emerald-950/40 border-emerald-500'
                                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                            }`}
                          >
                            <span className={`text-xs sm:text-sm font-semibold ${
                              isSelected ? 'text-emerald-400' : 'text-slate-200'
                            }`}>
                              {item.label}
                            </span>
                            <span className="text-[11px] text-slate-400 mt-1">
                              {item.desc}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 4: Diagnosis Recipe Output */}
                {step === 4 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-200 space-y-4">
                    <div className="text-center pb-2">
                      <div className="h-10 w-10 text-emerald-400 bg-emerald-950 border border-emerald-900/80 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Smile className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-xl text-white font-semibold tracking-tight">
                        Your Professional Recommendation
                      </h3>
                      <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest mt-0.5 block">
                        Prepared by Emma Thompson, RDH
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                      <h4 className="text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-wider font-mono">
                        {recipe.title}
                      </h4>
                      <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                        {recipe.desc}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800">
                      <span className="block text-[9px] font-mono uppercase text-slate-500 tracking-wider mb-2">Suggested Core Plan</span>
                      <ul className="space-y-2">
                        {recipe.points.map((pt, idx) => (
                          <li key={idx} className="flex items-start text-xs text-slate-400">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                            <span className="leading-tight">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between text-xs px-2 pt-2 text-slate-400 font-mono">
                      <span>Estimated Duration:</span>
                      <span className="font-bold text-white">{recipe.time}</span>
                    </div>
                  </div>
                )}

              </div>

              {/* Navigation control footer */}
              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    onClick={handlePrevStep}
                    id="diagnostic-prev-btn"
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    onClick={handleNextStep}
                    disabled={
                      (step === 1 && !concern) || 
                      (step === 2 && !timeSinceVisit) || 
                      (step === 3 && !priority)
                    }
                    id="diagnostic-next-btn"
                    className="px-5 py-2.5 rounded-lg bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed hover:bg-emerald-400 hover:text-slate-950 font-bold text-xs uppercase tracking-wider text-slate-950 transition shadow"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    id="diagnostic-reset-btn"
                    className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-300 transition border border-slate-800"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Reset Assistant</span>
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Column 2: Consultation Booking / Email callback form (5/12 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-900/40 border border-slate-800 flex flex-col justify-between h-full shadow-lg">
              
              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="pb-2 border-b border-slate-800/80">
                    <div className="h-9 w-9 text-emerald-400 bg-emerald-950/60 border border-emerald-900/50 rounded-lg flex items-center justify-center mb-2.5">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-tight">
                      Request Consultation
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      Send your coordinates directly. Emma or her coordinator will respond in Brooklyn clinic hours.
                    </p>
                  </div>

                  {/* Name field */}
                  <div>
                    <label htmlFor="fullName" className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Your Full Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleFormChange}
                      placeholder="Jane Doe"
                      className="w-full bg-slate-950 border border-slate-800/80 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/80"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Email Address <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="jane@example.com"
                      className="w-full bg-slate-950 border border-slate-800/80 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/80"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Cellular Phone <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="(555) 000-0000"
                      className="w-full bg-slate-950 border border-slate-800/80 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/80"
                    />
                  </div>

                  {/* Consultation note */}
                  <div>
                    <label htmlFor="note" className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                      Clinical Concerns / Schedule Note (Optional)
                    </label>
                    <textarea
                      id="note"
                      name="note"
                      rows={3}
                      value={formData.note}
                      onChange={handleFormChange}
                      placeholder="Tell Emma about your previous smile treatments or preferred booking hours..."
                      className="w-full bg-slate-950 border border-slate-800/80 rounded-lg py-2 px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/80 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="consultation-form-submit-btn"
                    className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition disabled:bg-slate-700 disabled:text-slate-500 active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <span>Securing Connection...</span>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Callback Request</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Form Submission success screen card */
                <div className="h-full flex flex-col justify-center items-center text-center py-10 space-y-4 animate-in fade-in duration-300">
                  <div className="h-14 w-14 rounded-full bg-emerald-950 border border-emerald-900/60 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-550/20">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-white font-medium">Callback Request Sent</h3>
                    <p className="text-slate-400 text-xs mt-1.5 max-w-xs leading-relaxed">
                      Thank you, <span className="text-emerald-400 font-bold">{formData.fullName}</span>! Your smile diagnostics and request have been securely routed to Emma in Brooklyn. 
                    </p>
                  </div>
                  
                  <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl w-full text-left mt-6">
                    <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Routing Receipt</span>
                    <span className="block text-xs font-mono text-slate-300 mt-1 truncate">ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                    <span className="block text-xs font-mono text-slate-300 truncate">PHONE: {formData.phone}</span>
                  </div>

                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ fullName: '', email: '', phone: '', note: '' });
                    }}
                    id="consultation-new-request-btn"
                    className="px-5 py-2 rounded-lg bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white text-xs font-semibold border border-slate-800 transition"
                  >
                    Send Another Request
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
