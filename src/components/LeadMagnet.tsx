import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setStatus('loading');
    setFormError(null);

    fetch('https://formspree.io/f/xaqgozol', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        formName: 'Lead Magnet: Buyer Specs Sheet',
        name,
        email,
        role
      })
    })
    .then((res) => {
      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('idle');
        setFormError('Could not process request. Please try again.');
      }
    })
    .catch((error) => {
      console.error(error);
      setStatus('idle');
      setFormError('Network error. Please try again.');
    });
  };

  const handleDownloadFakePDF = () => {
    // Generates a mock download of the Buyer Specs Sheet PDF
    const mockContent = `
=========================================
HANUVA COOKIES AND BUSCUITS | BUYER SPECS SHEET
=========================================
Export-Ready Premium Confectionery Checklist:

1. PREMIUM BUTTER COOKIES SPECS
   - HANUVA Rich Butter Delights: Avg Size 5.5cm, Moisture Max 4.5%, Pure butter fat
   - HANUVA Premium Butter Rings: Avg Size 6.0cm, Moisture Max 4.0%, Min 18% butter
   - Approved Packing: 400g/800g Tins, 150g Cardboard Trays, 5kg Bulk Cartons

2. CHOCO CHIP COOKIES SPECS
   - Double Chocolate Chunks: Avg Size 6.5cm, Moisture Max 5.0%, 28% Belgian Choco
   - Classic Chocolate Chip: Avg Size 6.2cm, Moisture Max 4.8%, 22% Choco Chips

3. HEALTHY DIGESTIVE BISCUITS SPECS
   - Classic Fiber Digestives: Whole wheat high fiber, Moisture Max 3.5%, 12.5% Fiber
   - Oats & Honey Crisp: Oat Bran with honey, Moisture Max 3.8%

4. TRADITIONAL PREMIUM BISCUITS SPECS
   - Premium Jeera Biscuits: Roasted cumin savory biscuit, Moisture Max 4.0%, 1.5% broken
   - Coconut Crunch Cookies: Toasted coconut flaky biscuits, Moisture Max 3.5%

CERTIFICATIONS LIST:
- ISO 22000:2018 FOOD SAFETY
- FSSAI EXPORT CERTIFIED
- APEDA REGISTRATION
- BRC GLOBAL STANDARD FOR FOOD SAFETY
=========================================
Contact: export@hanuva.com | Mumbai, IN
    `;
    const blob = new Blob([mockContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HANUVA_Buyer_Specs_Sheet.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-24 bg-white" id="lead-magnet">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-6">
              <Download size={14} className="text-brand-green" />
              <span>Lead Magnet</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal leading-tight">
              Get our Buyer Specs Sheet for export commodities.
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-light leading-relaxed mt-5 max-w-xl">
              An exhaustive digital manual designed to assist international procurement officers, food production buyers, and custom packagers in evaluating grain lengths, broken crop tolerances, moisture thresholds, packing types, and required shipping customs clearances.
            </p>

            {/* Bullets */}
            <ul className="mt-8 space-y-4 text-xs sm:text-sm text-gray-600 font-light">
              <li className="flex gap-3 items-start">
                <span className="p-1 bg-brand-green/10 rounded-full text-brand-green shrink-0 mt-0.5">
                  <CheckCircle2 size={14} />
                </span>
                <span>Complete grade parameter tables for rice, sugar, jaggery, and pulses.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="p-1 bg-brand-green/10 rounded-full text-brand-green shrink-0 mt-0.5">
                  <CheckCircle2 size={14} />
                </span>
                <span>Export-approved packaging dimensions & labeling compliance checklists.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="p-1 bg-brand-green/10 rounded-full text-brand-green shrink-0 mt-0.5">
                  <CheckCircle2 size={14} />
                </span>
                <span>Required phytosanitary, fumigation, and custom clearance certificate guidance.</span>
              </li>
            </ul>
          </div>

          {/* Right Download Form Column */}
          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] border border-gray-100 bg-brand-cream p-8 sm:p-10 shadow-xs">
              <h3 className="font-heading text-2xl font-extrabold tracking-tight text-brand-charcoal">
                Send me the Spec sheet
              </h3>
              <p className="text-xs text-gray-500 mt-2">
                Provide your work details to unlock immediate document access.
              </p>

              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 text-center bg-white p-8 rounded-2xl border border-emerald-100 shadow-xs space-y-4"
                >
                  <span className="inline-flex justify-center text-emerald-600 animate-bounce">
                    <CheckCircle2 size={48} />
                  </span>
                  <h4 className="font-heading text-lg font-bold text-brand-charcoal">Specifications Unlocked!</h4>
                  <p className="text-xs text-gray-500">
                    We've emailed a certified PDF to your address. You can also trigger an immediate localized copy below.
                  </p>
                  <button
                    onClick={handleDownloadFakePDF}
                    className="w-full bg-brand-green text-white font-bold text-xs py-3.5 rounded-xl hover:bg-[#23473d] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Download size={14} />
                    Download Spec Sheet TXT/PDF
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-brand-charcoal block mb-1" htmlFor="lmEmail">
                      Work Email
                    </label>
                    <input 
                      id="lmEmail" 
                      type="email" 
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-brand-charcoal block mb-1" htmlFor="lmName">
                        Full Name
                      </label>
                      <input 
                        id="lmName" 
                        type="text" 
                        required
                        placeholder="e.g. David R."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-brand-charcoal block mb-1" htmlFor="lmRole">
                        Company Role
                      </label>
                      <input 
                        id="lmRole" 
                        type="text" 
                        placeholder="Procurement"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-100 text-center">
                      {formError}
                    </div>
                  )}

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      disabled={status === 'loading'}
                      className="w-full bg-brand-green text-white text-xs font-bold py-4 rounded-full hover:bg-[#23473d] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-wait"
                    >
                      {status === 'loading' ? (
                        <span>Validating Credentials...</span>
                      ) : (
                        <>
                          <span>Request Document Download</span>
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-gray-400 mt-3 text-center">
                      We protect your contact details. Specs are updated for the 2026 crop season.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
