import { Sparkles, Heart, ShieldCheck, ArrowRight, Activity, Ban, CheckCircle } from 'lucide-react';

interface OrderHealthProps {
  onScrollToInquiry: () => void;
}

export default function OrderHealth({ onScrollToInquiry }: OrderHealthProps) {
  const healthBenefits = [
    {
      icon: <Activity className="text-brand-green" size={20} />,
      title: "Nutrient-Dense Composition",
      description: "Made with premium raw ingredients rich in calcium, natural amino acids, and iron support for daily wellness."
    },
    {
      icon: <Heart className="text-brand-green" size={20} />,
      title: "Gluten-Friendly & Gut Healthy",
      description: "Carefully formulated digestives featuring high dietary fiber for smooth digestion and zero preservatives."
    },
    {
      icon: <Ban className="text-brand-green" size={20} />,
      title: "Low Glycemic Index",
      description: "Perfect wholesome snack alternatives with slow-release carbohydrates for stable, natural energy levels."
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="order-health">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision & Benefits List */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-4">
                <Sparkles size={14} className="text-brand-green" />
                <span>Order for Better Health</span>
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal leading-tight">
                Wholesome Biscuits Crafted for <span className="text-brand-green italic font-light">Holistic Vitality</span>
              </h2>
              <p className="text-gray-500 text-sm sm:text-base font-light leading-relaxed mt-4">
                HANUVA's health range provides pure energy with no artificial additives. Perfect for global supermarket chains, healthy lifestyle retailers, and premium diet distributors seeking clean-label commercial food batches.
              </p>
            </div>

            <div className="grid gap-6">
              {healthBenefits.map((benefit, idx) => (
                <div 
                  key={idx}
                  className="flex gap-4 p-5 rounded-2xl bg-[#F8F6F2] border border-[#E8D9B5]/20 hover:border-brand-green/30 transition-all shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 border border-gray-100 shadow-xs">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-charcoal">{benefit.title}</h4>
                    <p className="text-xs text-gray-500 font-light mt-1 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Beautiful Promotional Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-[#2F5D50] text-white p-8 sm:p-10 shadow-xl flex flex-col justify-between min-h-[420px] relative">
              
              {/* Overlay graphics */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-gold/20 blur-2xl rounded-full pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/15 blur-2xl rounded-full pointer-events-none" />
              
              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20">
                  <ShieldCheck className="text-brand-gold" size={14} />
                  <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">
                    Premium Export Batch
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                  Nourish Your Customers with Premium Grade Products.
                </h3>
                
                <p className="text-white/80 font-light text-xs sm:text-sm leading-relaxed">
                  Bulk purchase order packages can be entirely customized with eco-friendly corrugated craft packaging, high-barrier fresh wrappers, and traceable manufacturing logs.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-white/90">
                    <CheckCircle size={14} className="text-brand-gold shrink-0" />
                    <span>Non-GMO Verified Crops Sourcing</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/90">
                    <CheckCircle size={14} className="text-brand-gold shrink-0" />
                    <span>Low Sugar & Low-Glycemic Index Varieties</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/90">
                    <CheckCircle size={14} className="text-brand-gold shrink-0" />
                    <span>Certified Hygienic & Zero-Contact Automated Baking</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 relative z-10">
                <button
                  onClick={onScrollToInquiry}
                  className="w-full py-4 bg-brand-gold hover:bg-white text-brand-charcoal hover:scale-[1.02] active:scale-[0.98] font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Better Health Batch Commercial Quote</span>
                  <ArrowRight size={16} />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
