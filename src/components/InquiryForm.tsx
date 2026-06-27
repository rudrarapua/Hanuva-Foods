import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface InquiryFormProps {
  manifestText: string;
  totalTons: number;
}

export default function InquiryForm({ manifestText, totalTons }: InquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [product, setProduct] = useState('Premium Rice');
  const [market, setMarket] = useState('');
  const [volume, setVolume] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  // Trigger pre-fill when load manifest changes from the B2B calculator
  useEffect(() => {
    if (manifestText) {
      setProduct('Other / Mixed Container Load');
      setMessage(manifestText);
      setVolume(`${totalTons} Metric Tons`);
      
      // Auto-focus or highlight message when populated
      const element = document.getElementById('contact-form');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [manifestText, totalTons]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setStatus('loading');
    setFormError(null);

    fetch('https://formspree.io/f/xaqgozol', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        formName: 'B2B Sourcing Inquiry Desk',
        name,
        email,
        company,
        product,
        market,
        volume,
        message
      })
    })
    .then((res) => {
      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('idle');
        setFormError('There was a problem submitting your inquiry. Please try again.');
      }
    })
    .catch((error) => {
      console.error(error);
      setStatus('idle');
      setFormError('Network error. Please check your connection and try again.');
    });
  };

  return (
    <section id="contact-form" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Contact info */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-6">
                <Mail size={14} className="text-brand-green" />
                <span>Contact Sourcing Desk</span>
              </span>

              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal leading-tight">
                Tell us what you need—get pricing logs in 24 hours.
              </h2>
              
              <p className="text-gray-500 text-sm sm:text-base font-light leading-relaxed mt-5 max-w-md">
                We'll prepare specific grade sheets, current FOB/CIF pricing estimates, packing container capacities, and custom shipping timelines adapted directly to your destination port.
              </p>

              {/* Specific detail list */}
              <div className="mt-10 space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-green/10 text-brand-green rounded-xl shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-charcoal leading-none">Global Sourcing Desk</h4>
                    <a href="mailto:arudrarapu@gmail.com" className="text-xs sm:text-sm text-[#9C6B3F] font-semibold hover:underline mt-1.5 inline-block">
                      arudrarapu@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-green/10 text-brand-green rounded-xl shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-charcoal leading-none">Commercial HQ</h4>
                    <p className="text-xs sm:text-sm text-gray-500 font-light mt-1.5">
                      Plot 135, Gokul plots,<br />
                      KPHB, Hyderabad, India
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Interactive Sourcing Form */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand-cream border border-brand-gold/40 rounded-[2.5rem] p-10 text-center space-y-4 shadow-sm"
              >
                <span className="inline-flex justify-center text-emerald-600 mb-2 animate-bounce">
                  <CheckCircle2 size={56} />
                </span>
                <h3 className="font-heading text-3xl font-bold text-brand-charcoal">Inquiry Cataloged!</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. We've compiled your B2B sourcing ticket for <strong>{company || 'your team'}</strong>. Our Indian agricultural exports coordinator will process this and email a complete commercial quotation with logistics logs within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-xs text-brand-green font-bold border border-brand-green px-4 py-2 rounded-xl hover:bg-brand-green hover:text-white transition-all cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#F8F6F2] border border-gray-100 rounded-[2.5rem] p-8 sm:p-10 shadow-xs space-y-5">
                
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfName">
                      Full Name
                    </label>
                    <input 
                      id="cfName" 
                      type="text" 
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfEmail">
                      Email Address
                    </label>
                    <input 
                      id="cfEmail" 
                      type="email" 
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfCompany">
                      Company Name
                    </label>
                    <input 
                      id="cfCompany" 
                      type="text" 
                      required
                      placeholder="Corporate Name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfProduct">
                      Product Group Interests
                    </label>
                    <select 
                      id="cfProduct"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none"
                    >
                      <option>Raagi Biscuits</option>
                      <option>Home Mage Choccklates</option>
                      <option>Raagi Puri</option>
                      <option>HomeMade cakes</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfMarket">
                      Address to Delivery
                    </label>
                    <input 
                      id="cfMarket" 
                      type="text" 
                      required
                      placeholder="e.g. Address/House location"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfVolume">
                      Enter Product Details
                    </label>
                    <input 
                      id="cfVolume" 
                      type="text" 
                      required
                      placeholder="e.g. Raagi biscuits, chocklates etc.."
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-brand-charcoal uppercase block" htmlFor="cfMessage">
                    Inquiry Details / Spec Requirements
                  </label>
                  <textarea 
                    id="cfMessage" 
                    rows={4} 
                    placeholder="Specify packing sizes (e.g. 25kg PP bags), special moisture index requirements, preferred shipping incoterms (FOB/CIF), etc."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20 font-mono"
                  />
                </div>

                {formError && (
                  <div className="bg-red-50 text-red-600 text-xs p-3.5 rounded-xl border border-red-200">
                    {formError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2">
                  <p className="text-[10px] text-gray-400 font-light max-w-xs">
                    By submitting, you consent to secure commercial callbacks regarding this sourcing inquiry list.
                  </p>
                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className="bg-brand-green hover:bg-[#23473d] text-white text-xs font-bold px-8 py-3.5 rounded-full transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-wait shrink-0 w-full sm:w-auto"
                  >
                    {status === 'loading' ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <span>Send Sourcing Ticket</span>
                        <Send size={12} />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
