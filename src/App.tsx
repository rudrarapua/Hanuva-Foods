import { useState } from 'react';
import Navigation from './components/Navigation';
import ProductCatalog from './components/ProductCatalog';
import BrandShowcase from './components/BrandShowcase';
import SourcingJourney from './components/SourcingJourney';
import WhyChooseUs from './components/WhyChooseUs';
import Calculator from './components/Calculator';
import Testimonials from './components/Testimonials';
import LeadMagnet from './components/LeadMagnet';
import Blogs from './components/Blogs';
import OrderHealth from './components/OrderHealth';
import InquiryForm from './components/InquiryForm';
import { CalculatorItem } from './types';
import { Globe, ShieldCheck, ArrowRight, Play, Eye, Mail, MapPin, ChevronRight, Package, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [calculatorItems, setCalculatorItems] = useState<CalculatorItem[]>([]);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [manifestText, setManifestText] = useState('');
  const [manifestTotalTons, setManifestTotalTons] = useState(0);

  const handleAddItem = (commodityId: string, subTypeName: string, weight: number) => {
    setCalculatorItems(prev => {
      // If item already exists, aggregate weight, otherwise append
      const existingIdx = prev.findIndex(item => item.subTypeName === subTypeName);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].weightTons += weight;
        return updated;
      }
      return [...prev, { commodityId, subTypeName, weightTons: weight }];
    });
  };

  const handleRemoveItem = (index: number) => {
    setCalculatorItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setCalculatorItems([]);
  };

  const handleTransferToInquiry = (manifest: string, totalTons: number) => {
    setManifestText(manifest);
    setManifestTotalTons(totalTons);
    
    // Scroll directly to form
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCalculator = () => {
    setIsCalcOpen(true);
    setTimeout(() => {
      const element = document.getElementById('calc-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const handleQuickQuoteRequest = (productSpecName: string) => {
    setProductToQuote(productSpecName);
  };

  const setProductToQuote = (specName: string) => {
    setManifestText(`B2B Single-grade Quotation Request:\n- Product variety: ${specName}\n- Sourcing scope: Standard Container delivery.\n\nPlease provide CIF pricing logs, certificate of origin paperwork support, and estimated maritime dispatch dates.`);
    setManifestTotalTons(21); // Default standard FCL payload
    
    // scroll to form
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F8F6F2] text-[#1F2937] antialiased min-h-screen font-sans">
      {/* Navigation Header */}
      <Navigation 
        onOpenCalculator={handleOpenCalculator}
        onScrollToSection={handleScrollToSection}
      />

      {/* Hero Banner Section */}
      <header id="hero" className="relative min-h-[95vh] flex items-center justify-center overflow-hidden py-16">
        {/* Full Image background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://www.shutterstock.com/shutterstock/photos/2340067879/display_1500/stock-photo-ragi-flour-powder-finger-millet-bowl-2340067879.jpg')",
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"></div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col items-center text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center w-full"
          >
            {/* Promo Pill */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card mb-8 animate-glow">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E8D9B5] animate-pulse"></span>
              <span className="text-xs font-bold text-[#E8D9B5] tracking-widest uppercase">
                Premium Confectionery Exports
              </span>
            </div>

            {/* Display Heading */}
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6 drop-shadow-2xl">
              Sourcing the <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8D9B5] to-white italic font-light">
                exceptional.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-sm sm:text-base md:text-lg text-white/85 mb-10 leading-relaxed max-w-2xl font-light mx-auto">
              Redefining the global confectionery supply chain with ethically sourced, premium butter cookies, chocolate chip cookies, and wholesome digestive biscuits. Fully traceable from our modern ovens directly to your port.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-center mb-16 w-full max-w-md">
              <button 
                onClick={() => handleScrollToSection('products')}
                className="bg-[#E8D9B5] text-[#2F5D50] text-sm font-bold px-8 py-4 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(232,217,181,0.3)] cursor-pointer"
              >
                <span>Explore Catalog</span>
                <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => handleScrollToSection('contact-form')}
                className="glass-card text-white text-xs font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 cursor-pointer text-center"
              >
                Become a Partner
              </button>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
              
              <div className="glass-card p-5 rounded-3xl flex items-center gap-4 hover:scale-[1.02] transition-transform text-left bg-white/10 border border-white/20 backdrop-blur-md">
                <div className="bg-[#2F5D50]/80 p-4 rounded-full shrink-0 text-brand-gold">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">40+ Countries Network</h4>
                  <p className="text-[11px] text-white/70 mt-1.5 font-medium leading-none">
                    Reliable Global Export Grid
                  </p>
                </div>
              </div>

              <div className="glass-card p-5 rounded-3xl flex items-center gap-4 hover:scale-[1.02] transition-transform text-left bg-white/10 border border-white/20 backdrop-blur-md">
                <div className="bg-[#E8D9B5]/80 p-4 rounded-full shrink-0 text-brand-green">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-none">100% Certified Purity</h4>
                  <p className="text-[11px] text-white/70 mt-1.5 font-medium leading-none">
                    Export Grade ISO QA Standards
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </header>

      {/* Sourcing Story steps */}
      <SourcingJourney />

      {/* Product categories with popup specs */}
      <ProductCatalog 
        onAddToCalc={(id, spec, wt) => {
          handleAddItem(id, spec, wt);
          // Auto-expand calculator panel
          setIsCalcOpen(true);
        }}
        onRequestQuoteForProduct={handleQuickQuoteRequest}
      />

      {/* B2B Load Builder interactive tool */}
      <section className="py-20 bg-white" id="calc-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <span className="text-xs font-bold text-brand-green uppercase tracking-widest bg-brand-green/10 px-3 py-1 rounded-full">
                Interactive Logistic Unit
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-brand-charcoal mt-2">
                B2B Mixed Cargo Builder
              </h2>
            </div>

            <button
              onClick={() => setIsCalcOpen(!isCalcOpen)}
              className="bg-brand-green text-white font-bold text-xs px-5 py-3 rounded-xl hover:bg-brand-charcoal transition-all cursor-pointer flex items-center gap-2"
            >
              <Package size={16} />
              <span>{isCalcOpen ? "Collapse Builder" : "Initialize Container Calc"}</span>
            </button>
          </div>

          <AnimatePresence>
            {isCalcOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <Calculator 
                  items={calculatorItems}
                  onAddItem={handleAddItem}
                  onRemoveItem={handleRemoveItem}
                  onClearAll={handleClearAll}
                  onTransferToInquiry={handleTransferToInquiry}
                  onClose={() => setIsCalcOpen(false)}
                />
              </motion.div>
            ) : (
              <div 
                onClick={() => setIsCalcOpen(true)}
                className="border-2 border-dashed border-[#E8D9B5] rounded-3xl p-10 text-center hover:bg-brand-cream/40 transition-colors cursor-pointer"
              >
                <Package className="mx-auto text-brand-gold mb-3" size={48} />
                <h4 className="font-heading font-bold text-lg text-brand-charcoal">Want to request custom mixed cargo pallets?</h4>
                <p className="text-sm text-gray-400 mt-1 max-w-md mx-auto">
                  Click to launch our Container Load Builder. Pack combinations of Rice, Sugar, Jaggery, and Pulses to test FCL capacities.
                </p>
                <button className="bg-brand-green text-white text-xs font-bold px-6 py-2.5 rounded-full mt-4 hover:bg-[#23473d] transition-all">
                  Open Load Builder
                </button>
              </div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Flagship brand Showcase */}
      <BrandShowcase onRequestQuote={handleQuickQuoteRequest} />

      {/* Sourcing Advantages */}
      <WhyChooseUs 
        onScrollToContact={() => handleScrollToSection('contact-form')}
        onScrollToCatalog={() => handleScrollToSection('products')}
      />

      {/* Testimonials with trust badges */}
      <Testimonials />

      {/* Buyer Spec Document Lock */}
      <LeadMagnet />

      {/* Direct Bulk Action Sourcing Slogan Banner */}
      <section className="py-16 bg-[#1F2937]" id="cta-banner">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-brand-green via-[#1F2937] to-[#111827] p-10 sm:p-12 relative">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-gold/25 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 blur-3xl rounded-full"></div>
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Need a dependable export partner for consistent reorders?
                </h2>
                <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl">
                  Share your preferred destination port, packaging requirements, and estimated volume—we’ll respond with graded specifications, pricing, and freight lead times.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                <button 
                  onClick={() => handleScrollToSection('contact-form')}
                  className="bg-brand-gold text-[#2F5D50] text-sm font-bold px-8 py-4 rounded-full hover:bg-white transition-colors inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(232,217,181,0.25)] cursor-pointer"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight size={14} />
                </button>
                <button 
                  onClick={() => handleScrollToSection('products')}
                  className="glass-card text-white text-xs font-semibold px-8 py-4 rounded-full hover:bg-white/15 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* factory Sourcing video walktrough */}
      <section className="py-24 bg-white" id="video">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-4">
              <Play size={14} className="text-brand-green" />
              <span>Sourcing walkthrough</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal">
              Take a tour of our high-tech bakery.
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-light mt-4">
              Watch this production tour video to see how we maintain pristine automated baking standards, pallet storage parameters, and premium load packaging.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-[2rem] overflow-hidden border border-gray-100 bg-black shadow-lg aspect-video">
              <iframe 
                className="absolute inset-0 w-full h-full" 
                src="https://www.youtube.com/embed/ysz5S6PUM-U" 
                title="HANUVA Cookies and Buscuits video walkthrough" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center text-[10px] text-gray-400 font-light mt-4">
              Tip: Keep videos concise. All sorting complies with SGS international standards.
            </p>
          </div>
        </div>
      </section>

      {/* Order for Better Health Section */}
      <OrderHealth onScrollToInquiry={() => handleScrollToSection('contact-form')} />

      {/* Recent Insights & Guides */}
      <Blogs />

      {/* Main Sourcing Form */}
      <InquiryForm 
        manifestText={manifestText}
        totalTons={manifestTotalTons}
      />

      {/* Foot banner */}
      <section className="py-24 bg-brand-green text-white relative overflow-hidden text-center">
        {/* visual banner */}
        <div className="absolute inset-0 bg-black/40 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1527847263472-aa5338d178b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green via-brand-green/85 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-brand-gold tracking-widest uppercase mb-6">
            <Award size={14} className="text-brand-gold" />
            <span>Connect & Grow</span>
          </span>
          <h2 className="font-heading text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Ready to secure your <br />
            <span className="text-brand-gold italic font-light">supply chain?</span>
          </h2>
          <p className="text-gray-200 text-sm sm:text-lg font-light mb-10 max-w-xl mx-auto leading-relaxed">
            Partner with HANUVA Cookies and Buscuits for consistent premium baked goods, custom recipe biscuits, competitive wholesale rates, and fresh priority dispatch.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 max-w-md mx-auto">
            <button 
              onClick={() => handleScrollToSection('contact-form')}
              className="bg-brand-gold text-brand-charcoal text-xs font-bold px-8 py-4 rounded-full hover:bg-white hover:scale-105 transition-all shadow-md cursor-pointer"
            >
              Inquire Commercial Pricing
            </button>
            <button 
              onClick={() => handleScrollToSection('products')}
              className="glass-card text-white border border-white/20 text-xs font-semibold px-8 py-4 rounded-full hover:bg-white/15 transition-all cursor-pointer"
            >
              Request Free Samples
            </button>
          </div>
        </div>
      </section>

      {/* Footer Block */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8 text-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Intro */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src="https://www.shutterstock.com/shutterstock/photos/2340067879/display_1500/stock-photo-ragi-flour-powder-finger-millet-bowl-2340067879.jpg" 
                  alt="HANUVA Cookies and Buscuits" 
                  className="h-10 w-10 rounded-full object-cover border border-[#E8D9B5]/40"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-[#2F5D50] text-lg tracking-tight uppercase leading-none">
                    HANUVA
                  </span>
                  <span className="text-[9px] tracking-widest text-[#9C6B3F] uppercase font-bold leading-none mt-0.5">
                    Cookies & Buscuits
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-light mb-6">
                Premium B2B confectionery exporters connecting authenticated, high-quality bakery products with global sweet markets.
              </p>
            </div>

            {/* Column 2: Products */}
            <div>
              <h4 className="font-heading text-xs font-extrabold text-[#1F2937] uppercase tracking-wider mb-4">
                Products
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-500 font-light">
                <li><button onClick={() => { handleScrollToSection('products'); setProductToQuote('Premium Butter Cookies'); }} className="hover:text-brand-green text-left cursor-pointer">Premium Butter Cookies</button></li>
                <li><button onClick={() => { handleScrollToSection('products'); setProductToQuote('Choco Chip Cookies'); }} className="hover:text-brand-green text-left cursor-pointer">Choco Chip Cookies</button></li>
                <li><button onClick={() => { handleScrollToSection('products'); setProductToQuote('Healthy Digestive Biscuits'); }} className="hover:text-brand-green text-left cursor-pointer">Healthy Digestives</button></li>
                <li><button onClick={() => { handleScrollToSection('products'); setProductToQuote('Traditional Premium Biscuits'); }} className="hover:text-brand-green text-left cursor-pointer">Traditional Biscuits</button></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="font-heading text-xs font-extrabold text-[#1F2937] uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-500 font-light">
                <li><button onClick={() => handleScrollToSection('about')} className="hover:text-brand-green text-left cursor-pointer">About Sourcing</button></li>
                <li><button onClick={() => handleScrollToSection('quality')} className="hover:text-brand-green text-left cursor-pointer">Quality Verification</button></li>
                <li><button onClick={() => handleScrollToSection('calc-section')} className="hover:text-brand-green text-left cursor-pointer">Container Load Calc</button></li>
                <li><button onClick={() => handleScrollToSection('recent-blogs')} className="hover:text-brand-green text-left cursor-pointer">Recent Insights</button></li>
                <li><button onClick={() => handleScrollToSection('contact-form')} className="hover:text-brand-green text-left cursor-pointer font-medium text-brand-green">Order for Better Health</button></li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div>
              <h4 className="font-heading text-xs font-extrabold text-[#1F2937] uppercase tracking-wider mb-4">
                Global Desk
              </h4>
              <ul className="space-y-3 text-xs text-gray-500 font-light">
                <li className="flex gap-2 items-start">
                  <MapPin size={14} className="text-brand-bronze shrink-0 mt-0.5" />
                  <span>
                    Plot 42, Agro Industrial Park,<br />
                    Mumbai, Maharashtra, India
                  </span>
                </li>
                <li className="flex gap-2 items-center">
                  <Mail size={14} className="text-brand-bronze shrink-0" />
                  <a href="mailto:export@hanuva.com" className="hover:text-brand-green text-xs font-semibold">
                    export@hanuva.com
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p className="text-gray-400 font-light">
              © 2026 HANUVA Cookies and Buscuits. All rights reserved. Registered Premium Food Exporters.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-green transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
