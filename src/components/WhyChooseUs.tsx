import { FileText, ClipboardCheck, Globe, ChevronRight } from 'lucide-react';

interface WhyChooseUsProps {
  onScrollToContact: () => void;
  onScrollToCatalog: () => void;
}

export default function WhyChooseUs({ onScrollToContact, onScrollToCatalog }: WhyChooseUsProps) {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-4">
            Advantage
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal">
            The HANUVA <span className="text-brand-green italic font-light">Advantage</span>
          </h2>
          <p className="text-gray-500 mt-4 text-sm sm:text-lg leading-relaxed font-light">
            A modern, highly structured supply partner for global importers, custom packagers, and supermarket chains—built to secure consistent reorders.
          </p>
        </div>

        {/* Advantage Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Advantage Summary Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-[#F8F6F2] p-8 sm:p-10 shadow-xs h-full flex flex-col justify-between">
              
              {/* Blurred Decorative Gradients */}
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-gold/40 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-brand-green/10 blur-3xl rounded-full"></div>

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 mb-6">
                  <ClipboardCheck className="text-brand-green" size={14} />
                  <span className="text-[10px] font-bold text-brand-green tracking-widest uppercase">
                    Built for buyers
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F2937] mb-4">
                  One partner for sourcing, refinement, and seamless export.
                </h3>
                
                <p className="text-gray-600 font-light text-xs sm:text-sm leading-relaxed mb-8">
                  From verified farming cooperatives to customized, container-ready packaging, we eliminate cargo delays so you can scale with complete confidence.
                </p>

                {/* Vertical lists of advantages */}
                <div className="space-y-4">
                  
                  <div className="flex gap-4 rounded-xl bg-white border border-gray-100 p-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                      <FileText className="text-brand-green" size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal">Documentation-Ready Exports</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed mt-0.5">
                        Immaculate commercial invoice logs, custom packing lists, SGS certificates, and fumigation documentation.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-xl bg-white border border-gray-100 p-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/30 flex items-center justify-center shrink-0">
                      <ClipboardCheck className="text-brand-bronze" size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal">Multi-Stage QA & Grading</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed mt-0.5">
                        Computerized physical parameter checks, Sortex cleaning logs, and consistent batch-to-batch parameters.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-xl bg-white border border-gray-100 p-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                      <Globe className="text-brand-green" size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal">Maritime Logistics Support</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed mt-0.5">
                        Guaranteed shipping window allocations through India's premier logistics hubs directly to your destination port.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3 z-10 relative">
                <button
                  onClick={onScrollToContact}
                  className="bg-brand-green hover:bg-[#23473d] text-white text-xs font-bold px-6 py-3.5 rounded-full transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>Talk to Sales</span>
                  <ChevronRight size={14} />
                </button>
                <button
                  onClick={onScrollToCatalog}
                  className="bg-white text-brand-charcoal border border-gray-200 hover:border-gray-300 text-xs font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  View Catalog
                </button>
              </div>

            </div>
          </div>

          {/* Right Side: Bento Visuals Grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-6 h-full flex-col justify-between">
              
              {/* Card 1: Sourcing/Processing */}
              <div className="rounded-[2rem] overflow-hidden border border-gray-100 shadow-xs bg-white flex flex-col justify-between">
                <div className="relative h-48 sm:h-56">
                  <img 
                    src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                    alt="Modern processing" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                  <div className="absolute left-5 bottom-5 right-5">
                    <h4 className="text-white font-heading text-lg font-bold tracking-tight">
                      Modern processing
                    </h4>
                    <p className="text-white/80 text-[11px] font-light mt-1 leading-relaxed">
                      Sieving, double-refining, and automatic grading designed for compliant export standards.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Quality Inspection */}
              <div className="rounded-[2rem] overflow-hidden border border-gray-100 shadow-xs bg-white flex flex-col justify-between">
                <div className="relative h-48 sm:h-56">
                  <img 
                    src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp" 
                    alt="Quality control check" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                  <div className="absolute left-5 bottom-5 right-5">
                    <h4 className="text-white font-heading text-lg font-bold tracking-tight">
                      Batch-level QA logs
                    </h4>
                    <p className="text-white/80 text-[11px] font-light mt-1 leading-relaxed">
                      Strict parameters verification for moisture index, pesticide compliance, and non-GMO audits.
                    </p>
                  </div>
                </div>
              </div>

              {/* Full Width Bottom Card: Cargo Packaging */}
              <div className="sm:col-span-2 rounded-[2rem] overflow-hidden border border-gray-100 shadow-xs bg-[#F8F6F2]">
                <div className="grid md:grid-cols-2 items-center">
                  <div className="p-8 sm:p-10">
                    <span className="text-[9px] font-bold tracking-widest uppercase text-brand-green">
                      Premium Packaging
                    </span>
                    <h4 className="font-heading text-2xl font-extrabold tracking-tight text-brand-charcoal mt-2">
                      Predictable packaging, less cargo claims.
                    </h4>
                    <p className="text-gray-600 font-light text-xs sm:text-sm mt-3 leading-relaxed">
                      All shipments are boxed, palletized, or packaged with high-density woven polypropylene linings to safeguard products against humidity and transit shifting.
                    </p>
                    <ul className="mt-5 space-y-2 text-xs text-gray-600 font-light">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        <span>Reinforced double-stitch woven bags</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        <span>Fumigated wooden/plastic pallets</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        <span>Heavy-duty container desiccants</span>
                      </li>
                    </ul>
                  </div>
                  <div className="h-48 md:h-full relative overflow-hidden">
                    <img 
                      src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" 
                      alt="Export-ready packaging pallets" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F2] via-[#F8F6F2]/35 to-transparent"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
