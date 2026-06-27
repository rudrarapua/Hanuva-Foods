import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Quote, Star, ArrowLeft, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <>
      {/* Trust Stats Marquee Strip */}
      <section className="py-6 bg-brand-green border-y border-brand-gold/20 overflow-hidden relative">
        <div className="flex w-full items-center relative overflow-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-24 text-brand-gold">
            <div className="flex items-center gap-16 md:gap-24 text-sm md:text-base font-heading tracking-widest uppercase font-bold">
              <span className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-gold" />
                100% Quality Assured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={20} className="text-brand-gold" />
                Zero Artificial Preservatives
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-gold" />
                Reliable Maritime Supply Chain
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={20} className="text-brand-gold" />
                Export Grade Certified
              </span>
            </div>
            {/* Duplicate for infinite loop spacing */}
            <div className="flex items-center gap-16 md:gap-24 text-sm md:text-base font-heading tracking-widest uppercase font-bold" aria-hidden="true">
              <span className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-gold" />
                100% Quality Assured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={20} className="text-brand-gold" />
                Zero Artificial Preservatives
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-gold" />
                Reliable Maritime Supply Chain
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={20} className="text-brand-gold" />
                Export Grade Certified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Main section */}
      <section className="py-24 bg-[#E8D9B5] overflow-hidden relative">
        <div className="absolute inset-0 bg-brand-green/5 pattern-dots bg-[length:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Title & Controls */}
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 text-xs font-bold text-brand-green tracking-widest uppercase mb-6 shadow-xs">
                Testimonials
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal mb-6 leading-tight">
                Global Impact,<br />
                <span className="italic font-light text-brand-green">Local Roots.</span>
              </h2>
              <p className="text-brand-charcoal/70 text-base sm:text-lg mb-10 font-light leading-relaxed max-w-md">
                Don't just take our word for it. Hear from the visionary food importers, procurement directors, and supply chain leads who have scaled their businesses with us.
              </p>
              
              {/* Carousel Buttons */}
              <div className="flex gap-4">
                <button 
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ArrowLeft className="text-brand-green" size={20} />
                </button>
                <button 
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full bg-brand-green text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Testimonial Active Display Card */}
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative">
              <Quote className="text-brand-gold/30 absolute top-8 right-8" size={72} />
              
              {/* Stars rendering */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: activeTestimonial.stars }).map((_, sIdx) => (
                  <Star key={sIdx} className="fill-brand-bronze text-brand-bronze" size={18} />
                ))}
              </div>

              {/* Quote content */}
              <p className="text-lg sm:text-xl font-heading font-medium text-brand-charcoal mb-8 leading-relaxed tracking-tight">
                "{activeTestimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="w-14 h-14 rounded-full bg-brand-cream overflow-hidden border border-brand-gold/50 shrink-0">
                  <img 
                    src={activeTestimonial.avatar} 
                    alt={activeTestimonial.author} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // fallback initials if image fails
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="w-full h-full flex items-center justify-center bg-brand-green text-white font-bold text-sm">
                    {activeTestimonial.author.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-base text-brand-charcoal">{activeTestimonial.author}</h4>
                  <p className="text-xs text-gray-400 font-medium">
                    {activeTestimonial.role}, <span className="text-[#9C6B3F]">{activeTestimonial.company}</span>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ISO/FSSAI Certification Badges strip */}
      <section id="quality" className="py-12 border-y border-brand-gold/40 bg-white/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 opacity-80 transition-all duration-500">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-brand-green/10 rounded-full text-brand-green">
              <ShieldCheck size={24} />
            </span>
            <span className="font-heading text-sm sm:text-base font-bold text-brand-charcoal uppercase tracking-wider">
              ISO 9001:2015 SYSTEM
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="p-2 bg-brand-green/10 rounded-full text-brand-green">
              <ShieldCheck size={24} />
            </span>
            <span className="font-heading text-sm sm:text-base font-bold text-brand-charcoal uppercase tracking-wider">
              FSSAI EXPORT CERTIFIED
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="p-2 bg-brand-green/10 rounded-full text-brand-green">
              <ShieldCheck size={24} />
            </span>
            <span className="font-heading text-sm sm:text-base font-bold text-brand-charcoal uppercase tracking-wider">
              COMMERCIAL EXPORT GRADE
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
