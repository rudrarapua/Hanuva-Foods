import React, { useState } from 'react';
import { Crown, Zap, ShieldAlert, HelpCircle, Package, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandShowcaseProps {
  onRequestQuote: (context: string) => void;
}

export default function BrandShowcase({ onRequestQuote }: BrandShowcaseProps) {
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [sampleProduct, setSampleProduct] = useState('HANUVA Premium Butter Cookies (Tin Box)');
  const [courierService, setCourierService] = useState('DHL Express (Our Account)');
  const [courierAccount, setCourierAccount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [sampleSuccess, setSampleSuccess] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);
  const [sampleError, setSampleError] = useState<string | null>(null);

  const handleSampleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientAddress) return;
    setSampleLoading(true);
    setSampleError(null);

    fetch('https://formspree.io/f/xaqgozol', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        formName: 'Brand Showcase: Commercial Sample Request',
        sampleProduct,
        courierService,
        courierAccount,
        recipientAddress
      })
    })
    .then((res) => {
      if (res.ok) {
        setSampleSuccess(true);
        setSampleLoading(false);
        setTimeout(() => {
          setIsSampleModalOpen(false);
          setSampleSuccess(false);
          setRecipientAddress('');
          setCourierAccount('');
        }, 3000);
      } else {
        setSampleLoading(false);
        setSampleError('There was an issue processing your sample request. Please try again.');
      }
    })
    .catch((error) => {
      console.error(error);
      setSampleLoading(false);
      setSampleError('Network error. Please try again.');
    });
  };

  return (
    <section id="hampi" className="py-24 relative overflow-hidden bg-[#111827]">
      {/* Background images / overlays */}
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}></div>
      <div className="absolute -left-1/4 top-0 w-1/2 h-full bg-gradient-to-r from-brand-green to-transparent blur-3xl opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Brand Details */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8 shadow-xs">
              <Crown className="text-brand-gold animate-pulse" size={16} />
              <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">
                Flagship Brand
              </span>
            </div>

            <h2 className="font-heading text-5xl sm:text-6xl font-extrabold tracking-tighter text-white mb-6 leading-none">
              HANUVA.<br />
              <span className="text-brand-gold italic font-light">The royal bake.</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 mb-10 leading-relaxed max-w-lg font-light">
              Bringing the pristine culinary tradition, premium dairy richness, and exceptional baking quality of premium cookies and biscuits to households across 40+ countries. Matured through traditional recipes, perfectly baked, and packed with microscopic precision.
            </p>

            {/* Micro Feature blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
                <Zap className="text-brand-gold mb-3" size={32} />
                <h4 className="text-base text-white font-semibold mb-1">
                  Pure Butter Fat
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Premium butter content exceeding 18% in every single recipe.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
                <Crown className="text-brand-gold mb-3" size={32} />
                <h4 className="text-base text-white font-semibold mb-1">
                  Perfect Convection
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Baked inside state-of-the-art computer-controlled convection ovens for ideal crispiness.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button 
                onClick={() => setIsSampleModalOpen(true)}
                className="bg-brand-gold text-brand-charcoal text-sm font-extrabold px-8 py-4 rounded-full hover:bg-white hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Sample Box</span>
                <Package size={16} />
              </button>
              <button 
                onClick={() => onRequestQuote('HANUVA Premium Butter Cookies Spec')}
                className="glass-card text-white text-xs font-semibold px-6 py-4 rounded-full hover:bg-white/20 transition-all text-center cursor-pointer"
              >
                Inquire Bulk Quote
              </button>
            </div>
          </div>

          {/* Floater Image Packaging Container */}
          <div className="relative flex justify-center">
            {/* Visual background blob */}
            <div className="absolute inset-0 bg-brand-gold rounded-full blur-[120px] opacity-25"></div>
            
            <div className="w-full max-w-xs relative group z-10 mx-auto">
              <div className="transform rotate-3 group-hover:rotate-0 group-hover:-translate-y-3 group-hover:scale-105 transition-all duration-700 ease-out animate-float rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 relative cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1558961309-dbdf71791f54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="HANUVA Premium Cookies Packaging" 
                  className="w-full h-auto object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                />
                {/* Visual gloss overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/15 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute inset-0 bg-brand-gold mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"></div>
              </div>
              
              {/* Backing visual glow */}
              <div className="absolute -inset-6 bg-gradient-to-br from-brand-green to-brand-gold opacity-0 group-hover:opacity-30 blur-3xl rounded-full transition-all duration-700 z-[-1]"></div>
            </div>
          </div>

        </div>
      </div>

      {/* SAMPLE REQUEST MODAL */}
      <AnimatePresence>
        {isSampleModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 text-brand-charcoal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSampleModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Content card */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden z-10 border border-[#E8D9B5]/40"
            >
              <button 
                onClick={() => setIsSampleModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <X size={20} />
              </button>

              <h3 className="font-heading text-2xl font-bold text-[#1F2937] mb-2 flex items-center gap-2">
                <Package className="text-brand-green" />
                Request Commercial Sample
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                We supply physical product samples to certified global importers, distributors, and retail chains.
              </p>

              {sampleSuccess ? (
                <div className="text-center py-8">
                  <span className="inline-flex justify-center text-emerald-600 mb-4 animate-bounce">
                    <Check size={48} />
                  </span>
                  <p className="font-heading text-lg font-bold text-brand-charcoal">Sample Order Dispatched!</p>
                  <p className="text-xs text-gray-500 mt-2">
                    A verification invoice has been sent to your mail. Track logs will publish shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSampleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="sampleProduct">
                      Select Grade Variety
                    </label>
                    <select
                      id="sampleProduct"
                      value={sampleProduct}
                      onChange={(e) => setSampleProduct(e.target.value)}
                      className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                    >
                      <option>HANUVA Premium Butter Cookies (Tin Box)</option>
                      <option>HANUVA Classic Chocolate Chip Cookies</option>
                      <option>HANUVA Classic Fiber Digestives</option>
                      <option>HANUVA Premium Jeera Biscuits</option>
                      <option>HANUVA Coconut Crunch Cookies</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="courierType">
                        Courier Log
                      </label>
                      <select
                        id="courierType"
                        value={courierService}
                        onChange={(e) => setCourierService(e.target.value)}
                        className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                      >
                        <option>DHL Express (Our Account)</option>
                        <option>FedEx (Receiver Account)</option>
                        <option>UPS (Receiver Account)</option>
                        <option>IndiaPost Air Parcel</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="courierId">
                        Courier Account # (Optional)
                      </label>
                      <input
                        id="courierId"
                        type="text"
                        placeholder="e.g. 9845-0987"
                        value={courierAccount}
                        onChange={(e) => setCourierAccount(e.target.value)}
                        className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="shippingAddress">
                      Full Import Destination / Shipping Address
                    </label>
                    <textarea
                      id="shippingAddress"
                      required
                      rows={3}
                      placeholder="Street address, City, State, Country, Postal Code"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                    />
                  </div>

                  <p className="text-[10px] text-gray-400 font-light">
                    Note: For DHL Courier Account option, we bill a flat 25 USD handling fee unless a valid commercial receiver import credential is provided.
                  </p>

                  {sampleError && (
                    <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 text-center">
                      {sampleError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sampleLoading}
                    className="w-full py-3.5 bg-brand-green hover:bg-[#23473d] text-white font-semibold rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-wait"
                  >
                    <span>{sampleLoading ? 'Requesting...' : 'Request Free Sample Box'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
