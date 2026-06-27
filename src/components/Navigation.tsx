import React, { useState } from 'react';
import { Menu, X, Shield, Award, User, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onOpenCalculator: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navigation({ onOpenCalculator, onScrollToSection }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<'buyer' | 'partner'>('buyer');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Partner Form State
  const [partnerCompany, setPartnerCompany] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [partnerType, setPartnerType] = useState('Importer / Distributor');
  const [partnerSuccess, setPartnerSuccess] = useState(false);
  const [partnerLoading, setPartnerLoading] = useState(false);
  const [partnerError, setPartnerError] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginSuccess(true);
    setTimeout(() => {
      setIsSignInModalOpen(false);
      setLoginSuccess(false);
      setLoginEmail('');
      setLoginPassword('');
    }, 1800);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !partnerCompany) return;
    setPartnerLoading(true);
    setPartnerError(null);

    fetch('https://formspree.io/f/xaqgozol', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        formName: 'Join Supply Chain: Partner Application',
        partnerName,
        partnerCompany,
        partnerType
      })
    })
    .then((res) => {
      if (res.ok) {
        setPartnerSuccess(true);
        setPartnerLoading(false);
        setTimeout(() => {
          setIsPartnerModalOpen(false);
          setPartnerSuccess(false);
          setPartnerCompany('');
          setPartnerName('');
        }, 3000);
      } else {
        setPartnerLoading(false);
        setPartnerError('Could not process partner verification. Please try again.');
      }
    })
    .catch((error) => {
      console.error(error);
      setPartnerLoading(false);
      setPartnerError('Network error. Please check your connection.');
    });
  };

  const navLinks = [
    { label: 'Products', id: 'products' },
    { label: 'Royal Bake', id: 'hampi' },
    { label: 'Sourcing', id: 'about' },
    { label: 'Quality', id: 'quality' },
    { label: 'Recent Insights', id: 'recent-blogs' },
    { label: 'Order for Better Health', id: 'contact-form' }
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-[#F8F6F2]/90 backdrop-blur-md border-b border-[#E8D9B5]/30 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onScrollToSection('hero')} 
              className="flex items-center gap-2 hover:opacity-90 transition-opacity text-left"
              id="nav-logo"
            >
              <img 
                src="https://www.shutterstock.com/shutterstock/photos/2340067879/display_1500/stock-photo-ragi-flour-powder-finger-millet-bowl-2340067879.jpg" 
                alt="HANUVA Cookies and Buscuits" 
                className="h-10 w-10 rounded-full object-cover border border-[#E8D9B5]/40"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-[#2F5D50] text-lg sm:text-xl tracking-tight uppercase leading-none">
                  HANUVA
                </span>
                <span className="text-[10px] tracking-widest text-[#9C6B3F] uppercase font-bold leading-none mt-0.5">
                  Cookies & Buscuits
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onScrollToSection(link.id)}
                className="hover:text-[#2F5D50] cursor-pointer font-sans transition-colors py-2 border-b-2 border-transparent hover:border-[#2F5D50]/30"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={onOpenCalculator}
              className="text-[#9C6B3F] font-bold hover:text-[#2F5D50] transition-colors flex items-center gap-1.5 bg-[#E8D9B5]/20 px-3 py-1 rounded-full text-xs cursor-pointer border border-[#E8D9B5]/40"
            >
              <span>B2B Load Calc</span>
              <span className="bg-[#2F5D50] text-white text-[9px] px-1.5 py-0.5 rounded-full font-sans">NEW</span>
            </button>
          </div>

          {/* Desktop Call to Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <button 
              onClick={() => setIsSignInModalOpen(true)}
              className="bg-[#2F5D50] text-white text-xs font-semibold px-6 py-3 rounded-xl hover:bg-[#23473d] hover:shadow-md cursor-pointer transition-all duration-200"
              id="sign-in-desktop"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onOpenCalculator}
              className="text-[#9C6B3F] font-bold hover:text-[#2F5D50] transition-colors text-xs bg-[#E8D9B5]/20 px-3 py-1.5 rounded-full cursor-pointer"
            >
              Calc
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-[#2F5D50] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Drawer Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-[#F8F6F2] border-t border-[#E8D9B5]/20 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4 text-gray-700 font-medium">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onScrollToSection(link.id);
                    }}
                    className="text-left py-2 border-b border-gray-100 hover:text-[#2F5D50] cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
                
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenCalculator();
                  }}
                  className="text-[#9C6B3F] font-bold py-2 border-b border-gray-100 text-left cursor-pointer flex justify-between items-center"
                >
                  <span>B2B Load Calculator</span>
                  <span className="bg-[#2F5D50] text-white text-[9px] px-2 py-0.5 rounded-full font-sans">TRY IT</span>
                </button>

                <div className="flex flex-col gap-3 pt-2">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsSignInModalOpen(true);
                    }}
                    className="w-full text-center py-3 bg-[#2F5D50] text-white rounded-xl text-sm font-semibold hover:bg-[#23473d]"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SIGN IN MODAL */}
      <AnimatePresence>
        {isSignInModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSignInModalOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Content Card */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl overflow-hidden z-10 border border-[#E8D9B5]/40"
            >
              <button 
                onClick={() => setIsSignInModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>

              <div className="flex justify-center mb-6">
                <span className="p-3 bg-[#E8D9B5]/30 rounded-full text-[#2F5D50]">
                  <User size={32} />
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-center text-[#1F2937] mb-2">
                B2B Portal Sign In
              </h3>
              <p className="text-sm text-center text-gray-500 mb-6">
                Access your orders, custom specs sheets, and tracking logs.
              </p>

              {loginSuccess ? (
                <div className="text-center py-8">
                  <span className="inline-flex justify-center text-emerald-600 mb-4 animate-bounce">
                    <CheckCircle2 size={48} />
                  </span>
                  <p className="font-heading text-lg font-bold text-[#1F2937]">Successfully Logged In!</p>
                  <p className="text-xs text-gray-500 mt-2">Redirecting to B2B dashboard preview...</p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Role Selector */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#F8F6F2] rounded-xl border border-gray-200">
                    <button
                      type="button"
                      onClick={() => setLoginRole('buyer')}
                      className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                        loginRole === 'buyer' 
                          ? 'bg-white text-[#2F5D50] shadow-xs' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Importer / Buyer
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginRole('partner')}
                      className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                        loginRole === 'partner' 
                          ? 'bg-white text-[#2F5D50] shadow-xs' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Farmer / Exporter
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="loginEmail">
                      Work Email
                    </label>
                    <input
                      id="loginEmail"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full bg-[#F8F6F2] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-bold text-gray-700" htmlFor="loginPass">
                        Password
                      </label>
                      <a href="#" className="text-[10px] text-[#9C6B3F] hover:underline font-semibold">
                        Forgot Password?
                      </a>
                    </div>
                    <input
                      id="loginPass"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full bg-[#F8F6F2] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                    />
                  </div>

                  <div className="flex items-center gap-2 py-1">
                    <input type="checkbox" id="remember" className="rounded text-[#2F5D50] focus:ring-[#2F5D50]" />
                    <label htmlFor="remember" className="text-xs text-gray-500 cursor-pointer select-none">
                      Keep me signed in on this workstation
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#2F5D50] hover:bg-[#23473d] text-white font-semibold rounded-xl text-sm transition-colors shadow-sm cursor-pointer"
                  >
                    Authenticate Account
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PARTNER MODAL */}
      <AnimatePresence>
        {isPartnerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPartnerModalOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl overflow-hidden z-10 border border-[#E8D9B5]/40"
            >
              <button 
                onClick={() => setIsPartnerModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>

              <div className="flex justify-center mb-6">
                <span className="p-3 bg-[#E8D9B5]/40 rounded-full text-[#9C6B3F]">
                  <Award size={32} />
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-center text-[#1F2937] mb-2">
                Join the Global Supply Chain
              </h3>
              <p className="text-sm text-center text-gray-500 mb-6">
                Apply for priority pricing tier status, custom mixed shipping containers, and flexible credit terms.
              </p>

              {partnerSuccess ? (
                <div className="text-center py-8">
                  <span className="inline-flex justify-center text-emerald-600 mb-4 animate-bounce">
                    <CheckCircle2 size={48} />
                  </span>
                  <p className="font-heading text-lg font-bold text-[#1F2937]">Application Submitted!</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Our procurement officer will review and reach out within 1 business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="pName">
                        Full Name
                      </label>
                      <input
                        id="pName"
                        type="text"
                        required
                        placeholder="Your Name"
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        className="w-full bg-[#F8F6F2] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="pCompany">
                        Company Name
                      </label>
                      <input
                        id="pCompany"
                        type="text"
                        required
                        placeholder="Company"
                        value={partnerCompany}
                        onChange={(e) => setPartnerCompany(e.target.value)}
                        className="w-full bg-[#F8F6F2] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="pType">
                      Relationship Type
                    </label>
                    <select
                      id="pType"
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full bg-[#F8F6F2] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F5D50]/30"
                    >
                      <option>Importer / Distributor</option>
                      <option>Industrial Food Manufacturer</option>
                      <option>Supermarket Chain buyer</option>
                      <option>Farming Cooperative Representative</option>
                      <option>Domestic Exporter</option>
                    </select>
                  </div>

                  <div className="bg-[#E8D9B5]/20 border border-[#E8D9B5]/50 p-4 rounded-2xl flex gap-3 text-xs text-[#9C6B3F] leading-relaxed">
                    <Shield size={24} className="shrink-0 text-[#2F5D50]" />
                    <span>
                      <strong>Partner Advantage Guarantee:</strong> Verified partners get direct access to mill floor pricing logs, SGS certifications, and Priority Maritime Dispatch.
                    </span>
                  </div>

                  {partnerError && (
                    <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 text-center">
                      {partnerError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={partnerLoading}
                    className="w-full py-3.5 bg-[#2F5D50] hover:bg-[#23473d] text-white font-semibold rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-wait"
                  >
                    <span>{partnerLoading ? 'Submitting Application...' : 'Submit Verification Request'}</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
