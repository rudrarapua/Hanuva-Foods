import { SOURCING_STEPS } from '../data';
import { Award, Layers, Globe } from 'lucide-react';

export default function SourcingJourney() {
  const getIcon = (num: string) => {
    switch (num) {
      case '01': return <Award size={28} className="text-brand-gold" />;
      case '02': return <Layers size={28} className="text-brand-green" />;
      case '03': return <Globe size={28} className="text-brand-charcoal" />;
      default: return null;
    }
  };

  return (
    <section id="about" className="bg-[#1F2937] py-24 relative overflow-hidden" style={{ backgroundImage: "radial-gradient(900px 420px at 20% 10%, rgba(47,93,80,0.25), transparent 60%), radial-gradient(800px 380px at 85% 35%, rgba(232,217,181,0.18), transparent 55%)" }}>
      
      {/* Container Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-16 text-center relative z-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs font-bold text-brand-gold tracking-widest uppercase mb-4">
          Traceable Sourcing
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
          The Journey of <span className="italic text-[#E8D9B5] font-light">Quality</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base font-light leading-relaxed">
          From certified chemical-free fields to state-of-the-art marine container dispatch, our processing steps are designed to assure high-purity global FMCG.
        </p>
      </div>

      {/* Steps List Layout */}
      <div className="max-w-4xl mx-auto relative px-6 z-10 space-y-12">
        {SOURCING_STEPS.map((step) => (
          <div 
            key={step.id}
            className={`flex flex-col md:flex-row items-center gap-8 md:gap-10 p-8 sm:p-10 rounded-[2rem] shadow-xl transition-all duration-300 hover:scale-[1.01] ${step.bgClass}`}
          >
            {/* Round Step Icon Shield */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-white/10 rounded-full flex items-center justify-center shadow-inner border border-white/15">
              <span className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-brand-gold">
                {step.number}
              </span>
            </div>

            {/* Step text */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 font-heading tracking-tight">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm font-light leading-relaxed opacity-90">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
