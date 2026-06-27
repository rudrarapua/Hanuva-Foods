import { useState } from 'react';
import { BLOGS } from '../data';
import { BlogArticle } from '../types';
import { BookOpen, Search, ChevronRight, X, Clock, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Blogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const categories = ['All', 'Procurement', 'Exports', 'Packaging'];

  const filteredBlogs = BLOGS.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-24 bg-brand-cream relative" id="recent-blogs">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Title with search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-xs font-bold text-brand-green tracking-widest uppercase mb-4">
              <BookOpen size={14} className="text-brand-green" />
              <span>Recent Insights</span>
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-charcoal">
              Insights for importers &amp; procurement teams
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-light leading-relaxed mt-4">
              Explore professional insights covering shipping document requirements, container logistics strategies, and pre-shipment quality checks.
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="w-full md:w-80 relative">
            <input 
              type="text"
              placeholder="Search guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/20"
            />
            <Search className="absolute left-3.5 top-3.5 text-gray-400" size={16} />
          </div>
        </div>

        {/* Category Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-green text-white shadow-xs'
                  : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blogs Listing */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-16 bg-white border rounded-3xl text-gray-400 text-sm">
            No matching articles found. Please try another search keyword.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((article) => (
              <article 
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Article thumbnail */}
                  <div className="relative h-48 sm:h-52 overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <span className="absolute bottom-4 left-4 bg-brand-green text-white font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                      {article.category}
                    </span>
                  </div>

                  {/* Text details */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 text-[10px] text-gray-400 font-medium mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-brand-charcoal group-hover:text-brand-green transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed mt-3 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Read more footer action */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                  <div className="text-xs font-bold text-brand-green inline-flex items-center gap-1 group-hover:text-brand-charcoal transition-colors">
                    <span>Read Article</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>

      {/* FULL ARTICLE VIEW DIALOG */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Card */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden z-10 border border-[#E8D9B5]/40 max-h-[85vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 cursor-pointer z-20"
              >
                <X size={20} />
              </button>

              <div className="pt-4">
                <span className="text-[10px] font-bold tracking-widest uppercase text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-md">
                  {selectedArticle.category}
                </span>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-charcoal mt-4 leading-tight">
                  {selectedArticle.title}
                </h3>

                <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mt-3 pb-4 border-b">
                  <span>Published: {selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <div className="relative h-60 w-full overflow-hidden rounded-2xl my-6 border border-gray-100 shadow-inner">
                  <img 
                    src={selectedArticle.image} 
                    alt={selectedArticle.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="prose max-w-none">
                  <p className="text-brand-charcoal font-medium text-sm leading-relaxed italic mb-4 bg-brand-cream/50 p-4 rounded-xl border-l-4 border-brand-gold">
                    "{selectedArticle.excerpt}"
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed font-light whitespace-pre-line">
                    {selectedArticle.content}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
