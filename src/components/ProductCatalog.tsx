import { useState } from 'react';
import { Commodity, ProductSpec } from '../types';
import { COMMODITIES } from '../data';
import { ChevronRight, FileText, Plus, ShieldCheck, Box, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCatalogProps {
  onAddToCalc: (commodityId: string, subTypeName: string, weight: number) => void;
  onRequestQuoteForProduct: (productName: string) => void;
}

export default function ProductCatalog({ onAddToCalc, onRequestQuoteForProduct }: ProductCatalogProps) {
  const [selectedProduct, setSelectedProduct] = useState<Commodity | null>(null);
  const [activeSpecTab, setActiveSpecTab] = useState<number>(0);
  const [calcQuantity, setCalcQuantity] = useState<number>(5); // default 5 tons
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const openProductModal = (product: Commodity) => {
    setSelectedProduct(product);
    setActiveSpecTab(0);
    setCalcQuantity(5);
  };

  const handleAddSpecToCalculator = (spec: ProductSpec) => {
    if (!selectedProduct) return;
    onAddToCalc(selectedProduct.id, spec.name, calcQuantity);
    setAddedMessage(`Successfully added ${calcQuantity} Tons of ${spec.name} to your load estimate!`);
    setTimeout(() => {
      setAddedMessage(null);
    }, 3000);
  };

  return (
    <section id="products" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-4">
              Catalog
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal">
              Our Core <span className="italic font-light text-brand-green">Commodities</span>
            </h2>
            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              Fully refined, sortex-cleaned, and packed to international maritime shipping standards. Click any range to view micro-specs.
            </p>
          </div>
          <button 
            onClick={() => openProductModal(COMMODITIES[0])}
            className="group inline-flex items-center gap-2 text-brand-green font-bold text-sm border-b-2 border-brand-green pb-1 hover:text-brand-charcoal hover:border-brand-charcoal transition-all cursor-pointer"
          >
            <span>View technical specs</span>
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMODITIES.map((commodity, index) => (
            <div 
              key={commodity.id}
              onClick={() => openProductModal(commodity)}
              className="group relative overflow-hidden rounded-[2rem] aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-black/40"
            >
              <img 
                src={commodity.image} 
                alt={commodity.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/95 via-brand-charcoal/40 to-transparent"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end min-h-[50%]">
                <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest mb-1">
                  Traceable Sourcing
                </span>
                <h3 className="font-heading text-2xl font-bold text-white mb-2 tracking-tight">
                  {commodity.name}
                </h3>
                <p className="text-xs text-white/80 line-clamp-2 font-light leading-relaxed mb-4">
                  {commodity.description}
                </p>
                
                <div className="flex justify-between items-center pt-2 border-t border-white/15">
                  <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider">
                    {commodity.specs.length} Grades Available
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white hover:bg-white/30 transition-colors">
                    <span>Explore</span>
                    <ChevronRight size={10} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL DRAWER / POPUP */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="relative w-full max-w-4xl bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-2xl overflow-hidden z-10 border border-[#E8D9B5]/40 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 cursor-pointer z-20"
              >
                <ChevronRight size={24} className="rotate-90 sm:rotate-0" />
              </button>

              <div className="grid lg:grid-cols-12 gap-8 items-stretch pt-4">
                {/* Left Side: Product summary */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-brand-green uppercase tracking-widest bg-brand-green/10 px-3 py-1 rounded-full mb-4 inline-block">
                      Technical Spec Sheets
                    </span>
                    <h3 className="font-heading text-3xl font-extrabold text-brand-charcoal mb-4">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-light mb-6">
                      {selectedProduct.detailedDescription}
                    </p>
                  </div>

                  <div className="rounded-2xl overflow-hidden shadow-sm h-48 relative border border-[#E8D9B5]/30">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between text-white text-[11px] font-bold">
                      <span className="flex items-center gap-1">
                        <ShieldCheck size={14} className="text-brand-gold" />
                        ISO Tested
                      </span>
                      <span>SGS Pre-Shipment Audit</span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Tabbed specification details */}
                <div className="lg:col-span-7 bg-brand-cream/60 border border-[#E8D9B5]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading font-bold text-sm text-brand-charcoal uppercase tracking-wider mb-4 border-b pb-2 border-brand-gold/30">
                      Select Grade Profile:
                    </h4>

                    {/* Tab Navigation */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProduct.specs.map((spec, specIdx) => (
                        <button
                          key={specIdx}
                          onClick={() => {
                            setActiveSpecTab(specIdx);
                            setAddedMessage(null);
                          }}
                          className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                            activeSpecTab === specIdx
                              ? 'bg-brand-green text-white shadow-xs'
                              : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {spec.name.split(' (')[0]}
                        </button>
                      ))}
                    </div>

                    {/* Active Spec details */}
                    {selectedProduct.specs[activeSpecTab] && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-gray-100 text-xs">
                          <span className="text-gray-500 font-medium">Standard Subtype</span>
                          <span className="text-brand-charcoal font-bold">{selectedProduct.specs[activeSpecTab].subType}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100 text-xs">
                          <span className="text-gray-500 font-medium">Moisture Rating</span>
                          <span className="text-brand-charcoal font-bold text-emerald-600">{selectedProduct.specs[activeSpecTab].moisture}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100 text-xs">
                          <span className="text-gray-500 font-medium">Size / Avg Length</span>
                          <span className="text-brand-charcoal font-bold">{selectedProduct.specs[activeSpecTab].sizeOrLength}</span>
                        </div>
                        {selectedProduct.specs[activeSpecTab].brokenRatio && (
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 text-xs">
                            <span className="text-gray-500 font-medium">Broken Ratio Allowed</span>
                            <span className="text-brand-charcoal font-bold text-red-600">{selectedProduct.specs[activeSpecTab].brokenRatio}</span>
                          </div>
                        )}
                        {selectedProduct.specs[activeSpecTab].purityOrPolarization && (
                          <div className="flex justify-between items-center py-2 border-b border-gray-100 text-xs">
                            <span className="text-gray-500 font-medium">Purity / Chemical Index</span>
                            <span className="text-brand-charcoal font-bold">{selectedProduct.specs[activeSpecTab].purityOrPolarization}</span>
                          </div>
                        )}
                        
                        {/* Packing Option Tag Cloud */}
                        <div className="py-2">
                          <span className="text-gray-500 text-xs font-medium block mb-2">Approved Packing Types:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedProduct.specs[activeSpecTab].packagingOptions.map((pack, pIdx) => (
                              <span key={pIdx} className="bg-white border border-gray-200 rounded-md px-2 py-1 text-[10px] font-semibold text-[#9C6B3F] flex items-center gap-1">
                                <Box size={10} />
                                {pack}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Calculator Insertion Bar */}
                  <div className="mt-8 pt-4 border-t border-brand-gold/30">
                    {addedMessage ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3 rounded-xl text-center"
                      >
                        {addedMessage}
                      </motion.div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 px-3 py-2 shrink-0 justify-between">
                          <label htmlFor="tons-input" className="text-[10px] font-bold text-gray-400 uppercase">Tons</label>
                          <input 
                            id="tons-input"
                            type="number" 
                            min="1" 
                            max="500"
                            value={calcQuantity} 
                            onChange={(e) => setCalcQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-12 text-center text-sm font-bold text-brand-charcoal focus:outline-none"
                          />
                        </div>
                        
                        <button
                          onClick={() => handleAddSpecToCalculator(selectedProduct.specs[activeSpecTab])}
                          className="flex-1 bg-brand-green text-white hover:bg-brand-charcoal transition-colors px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus size={14} />
                          Add to Container Load
                        </button>

                        <button
                          onClick={() => {
                            onRequestQuoteForProduct(`${selectedProduct.specs[activeSpecTab].name} (${calcQuantity} Tons)`);
                            setSelectedProduct(null);
                          }}
                          className="bg-[#E8D9B5] text-brand-charcoal hover:bg-white border border-[#E8D9B5] hover:border-brand-charcoal transition-all px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer"
                        >
                          Quick Quote
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
