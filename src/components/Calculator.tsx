import { useState } from 'react';
import { COMMODITIES } from '../data';
import { CalculatorItem } from '../types';
import { Truck, Trash2, Plus, CornerDownRight, RefreshCw, Send, ArrowRight, Layers, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CalculatorProps {
  items: CalculatorItem[];
  onAddItem: (commodityId: string, subTypeName: string, weight: number) => void;
  onRemoveItem: (index: number) => void;
  onClearAll: () => void;
  onTransferToInquiry: (manifestText: string, totalTons: number) => void;
  onClose: () => void;
}

export default function Calculator({
  items,
  onAddItem,
  onRemoveItem,
  onClearAll,
  onTransferToInquiry,
  onClose
}: CalculatorProps) {
  const [selectedCommodityId, setSelectedCommodityId] = useState(COMMODITIES[0].id);
  const [selectedSubTypeName, setSelectedSubTypeName] = useState(COMMODITIES[0].specs[0].name);
  const [inputWeight, setInputWeight] = useState<number>(5);

  // Find active commodity details
  const activeCommodity = COMMODITIES.find(c => c.id === selectedCommodityId) || COMMODITIES[0];

  const handleCommodityChange = (id: string) => {
    setSelectedCommodityId(id);
    const comm = COMMODITIES.find(c => c.id === id) || COMMODITIES[0];
    setSelectedSubTypeName(comm.specs[0].name);
  };

  const handleAddClick = () => {
    if (inputWeight <= 0) return;
    onAddItem(selectedCommodityId, selectedSubTypeName, inputWeight);
  };

  // Math totals
  const totalTons = items.reduce((sum, item) => sum + item.weightTons, 0);
  
  // Importers generally budget 21 Metric Tons per 20ft FCL (max weight allowable by most road haul transit laws)
  const MAX_20FT_PAYLOAD = 21;
  const containerCount = Math.max(1, Math.ceil(totalTons / MAX_20FT_PAYLOAD));
  const activeContainerUtilization = (totalTons % MAX_20FT_PAYLOAD === 0 && totalTons > 0) 
    ? 100 
    : ((totalTons % MAX_20FT_PAYLOAD) / MAX_20FT_PAYLOAD) * 100;

  // Estimate total bags
  const totalBags = items.reduce((sum, item) => {
    const comm = COMMODITIES.find(c => c.id === item.commodityId);
    const bagSize = comm ? comm.defaultWeightPerBagKg : 25;
    const itemKg = item.weightTons * 1000;
    return sum + Math.round(itemKg / bagSize);
  }, 0);

  // Estimate pallet count (Assume 1 standard pallet is stacked up to 1 Metric Ton of load safely)
  const estimatedPallets = Math.ceil(totalTons);

  const generateManifestText = () => {
    if (items.length === 0) return "";
    const lines = items.map(item => `- ${item.subTypeName}: ${item.weightTons} Tons`);
    return `B2B Sourcing Manifest Estimate:\n${lines.join('\n')}\n\nTotal Volume: ${totalTons} Metric Tons\nEstimated Container Space: ${containerCount}x 20ft FCL (${totalBags} total bags, approx ${estimatedPallets} pallets).`;
  };

  const handleSendToSales = () => {
    const manifest = generateManifestText();
    onTransferToInquiry(manifest, totalTons);
  };

  return (
    <div className="bg-white border border-[#E8D9B5]/40 rounded-[2.5rem] p-6 sm:p-10 shadow-2xl relative">
      
      {/* Container header */}
      <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8D9B5]/30 text-xs font-bold text-[#9C6B3F] uppercase mb-2">
            Interactive Logistic Tool
          </span>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-charcoal">
            Container Load Calculator
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Build a custom mixed shipment. See real-time payload, bag counts, and container space utilization.
          </p>
        </div>
        <button 
          onClick={onClose}
          className="text-xs font-bold text-gray-400 hover:text-brand-charcoal border border-gray-200 hover:border-brand-charcoal px-3 py-1.5 rounded-xl cursor-pointer"
        >
          Hide Calc
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Add/Configure cargo panel */}
        <div className="lg:col-span-5 bg-brand-cream/50 border border-gray-100 rounded-3xl p-6">
          <h4 className="font-heading font-extrabold text-[#1F2937] text-base mb-4 flex items-center gap-1.5">
            <Plus className="text-brand-green" size={18} />
            Configure Cargo Items
          </h4>

          <div className="space-y-4">
            
            {/* Commodity group selector */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1" htmlFor="commId">
                1. Select Commodity Category
              </label>
              <select
                id="commId"
                value={selectedCommodityId}
                onChange={(e) => handleCommodityChange(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
              >
                {COMMODITIES.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Sub-grade selector */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1" htmlFor="subProf">
                2. Choose Export Grade / Standard
              </label>
              <select
                id="subProf"
                value={selectedSubTypeName}
                onChange={(e) => setSelectedSubTypeName(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
              >
                {activeCommodity.specs.map((spec, sIdx) => (
                  <option key={sIdx} value={spec.name}>{spec.name}</option>
                ))}
              </select>
            </div>

            {/* Weight inputs */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1" htmlFor="calcWeight">
                3. Requested Payload Volume (Metric Tons)
              </label>
              <div className="flex gap-2 items-center">
                <input
                  id="calcWeight"
                  type="number"
                  min="1"
                  max="100"
                  value={inputWeight}
                  onChange={(e) => setInputWeight(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/20"
                />
                <button
                  onClick={handleAddClick}
                  className="bg-brand-green text-white hover:bg-[#23473d] font-bold px-5 py-3 rounded-xl text-sm flex items-center gap-1 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Add To Load</span>
                  <Plus size={16} />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 italic leading-relaxed">
                * Note: Standard bag weight for {activeCommodity.name} is {activeCommodity.defaultWeightPerBagKg}kg.
              </p>
            </div>

          </div>
        </div>

        {/* Right column: Load list & Live Container visualization */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Manifest listing */}
          <div className="border border-gray-200 rounded-3xl p-6 bg-white shadow-xs">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
              <h4 className="font-heading font-extrabold text-[#1F2937] text-base flex items-center gap-2">
                <Layers className="text-brand-green" size={18} />
                Your mixed cargo manifest ({items.length} items)
              </h4>
              {items.length > 0 && (
                <button 
                  onClick={onClearAll}
                  className="text-[10px] text-red-500 hover:text-red-700 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw size={10} />
                  Clear All
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="text-center py-10 text-gray-400 text-xs">
                No cargo items configured yet. Select a product on the left to add.
              </div>
            ) : (
              <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
                {items.map((item, idx) => {
                  const comm = COMMODITIES.find(c => c.id === item.commodityId);
                  const bagSize = comm ? comm.defaultWeightPerBagKg : 25;
                  const estBagsForThis = Math.round((item.weightTons * 1000) / bagSize);

                  return (
                    <div key={idx} className="flex justify-between items-center bg-brand-cream/40 px-4 py-3 rounded-xl border border-gray-100 text-xs transition-colors hover:bg-brand-cream/80">
                      <div className="flex gap-2 items-start">
                        <CornerDownRight size={14} className="text-brand-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-brand-charcoal">{item.subTypeName}</p>
                          <p className="text-[10px] text-gray-400 font-light mt-0.5">
                            Est: {estBagsForThis} x {bagSize}kg bags | ~{item.weightTons} Pallets
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-heading font-extrabold text-brand-green">{item.weightTons} MT</span>
                        <button 
                          onClick={() => onRemoveItem(idx)}
                          className="text-gray-400 hover:text-red-500 p-1.5 rounded-full hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Real-time Container space bar */}
          {totalTons > 0 && (
            <div className="bg-[#111827] text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-brand-gold/10 blur-2xl rounded-full"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2 items-center">
                  <Truck className="text-brand-gold animate-pulse" size={20} />
                  <div>
                    <h5 className="text-xs font-bold text-brand-gold uppercase tracking-wider">Container Allocation</h5>
                    <p className="font-heading font-extrabold text-sm">{containerCount}x 20ft Full Container Load (FCL)</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400 block">Total Volume</span>
                  <span className="font-heading font-extrabold text-lg text-[#E8D9B5]">{totalTons} MT</span>
                </div>
              </div>

              {/* Progress bar visual */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>Active Container Payload ({totalTons % MAX_20FT_PAYLOAD || (totalTons > 0 ? MAX_20FT_PAYLOAD : 0)} / {MAX_20FT_PAYLOAD} Tons)</span>
                  <span className="font-bold text-brand-gold">{Math.round(activeContainerUtilization)}% Full</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${activeContainerUtilization}%` }}
                    className="h-full bg-brand-gold rounded-full"
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Multi container alert */}
              {totalTons > MAX_20FT_PAYLOAD && (
                <p className="text-[10px] text-brand-gold/80 mt-3 flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10">
                  <span>💡 Note: Manifest weight exceeds single 20ft container payload limit. Split shipping is budgeted automatically.</span>
                </p>
              )}

              {/* Aggregated specs */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/10 text-center">
                <div className="bg-white/5 p-3 rounded-2xl">
                  <span className="text-[10px] text-gray-400 block uppercase">Total Bags</span>
                  <span className="font-heading font-bold text-sm text-brand-gold">{totalBags}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl">
                  <span className="text-[10px] text-gray-400 block uppercase">Est. Pallets</span>
                  <span className="font-heading font-bold text-sm text-brand-gold">{estimatedPallets}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl">
                  <span className="text-[10px] text-gray-400 block uppercase">Transit Weight</span>
                  <span className="font-heading font-bold text-sm text-brand-gold">{totalTons * 1000} kg</span>
                </div>
              </div>

              {/* Dispatch Action */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleSendToSales}
                  className="bg-brand-gold text-brand-charcoal hover:bg-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <span>Lock Cargo & Request Pricing</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
