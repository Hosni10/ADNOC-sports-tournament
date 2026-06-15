import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../data/data';

function FAQItem({ q, a, isOpen, onClick }) {
  return (
    <motion.div
      className="glass-dark rounded-xl overflow-hidden cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.005 }}
    >
      <div className="p-4 flex items-start gap-3">
        <motion.div
          className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold text-sm flex-shrink-0 mt-0.5"
          animate={{ rotate: isOpen ? 45 : 0 }}
        >
          +
        </motion.div>
        <div className="flex-1">
          <div className="text-white font-medium text-sm">{q}</div>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="text-slate-300 text-sm mt-3 leading-relaxed border-t border-white/10 pt-3">
                  {a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  const [openItem, setOpenItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState(FAQS[0].category);
  const [search, setSearch] = useState('');

  const categories = FAQS.map(f => f.category);

  const searchResults = search
    ? FAQS.flatMap(f => f.questions.filter(q =>
        q.q.toLowerCase().includes(search.toLowerCase()) ||
        q.a.toLowerCase().includes(search.toLowerCase())
      ).map(q => ({ ...q, category: f.category })))
    : null;

  const displayFAQs = search
    ? searchResults
    : FAQS.find(f => f.category === activeCategory)?.questions || [];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-navy-light to-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #A78BFA 0%, transparent 60%)' }} />
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="tag bg-groups-g1/20 text-groups-g1 mb-4 inline-block">Support</span>
            <h1 className="section-title text-white mb-4">
              FAQ & <span className="gold-text">Support</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Find answers to the most common questions about the ADNOC Sports Tournament 2026. Can't find what you need? Contact us directly.
            </p>

            {/* Search */}
            <div className="relative mt-8">
              <input
                type="text"
                placeholder="Search questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pl-12 text-white placeholder-slate-600 text-lg focus:outline-none focus:border-gold/50 transition-all"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl">🔍</span>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >✕</button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories sidebar */}
            {!search && (
              <div className="lg:col-span-1">
                <div className="space-y-2 lg:sticky lg:top-24">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setOpenItem(null); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === cat
                          ? 'bg-gold/10 text-gold border border-gold/20'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {cat}
                      <span className="float-right text-slate-600">
                        {FAQS.find(f => f.category === cat)?.questions.length}
                      </span>
                    </button>
                  ))}

                  {/* Need more help */}
                  <div className="glass-dark rounded-2xl p-5 mt-6">
                    <h4 className="font-display font-bold text-white mb-3">Need More Help?</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-300">
                        <span>📞</span> +971-2-XXX-0001
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <span>📧</span> sports2026@adnoc.ae
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <span>📍</span> Hall 7 Help Desk
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="text-slate-500 text-xs">Support Hours</div>
                      <div className="text-white text-sm font-medium mt-1">June 22–27: 7AM – 8PM</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Items */}
            <div className={!search ? 'lg:col-span-3' : 'lg:col-span-4'}>
              {search && (
                <div className="mb-6">
                  <div className="text-slate-brand text-sm">
                    {displayFAQs?.length || 0} results for "{search}"
                  </div>
                </div>
              )}

              {!search && (
                <h2 className="font-display font-bold text-xl text-white mb-6">{activeCategory}</h2>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={search || activeCategory}
                  className="space-y-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {displayFAQs && displayFAQs.length > 0 ? displayFAQs.map((item, i) => (
                    <FAQItem
                      key={i}
                      q={item.q}
                      a={item.a}
                      isOpen={openItem === `${activeCategory}-${i}`}
                      onClick={() => setOpenItem(prev => prev === `${activeCategory}-${i}` ? null : `${activeCategory}-${i}`)}
                    />
                  )) : (
                    <div className="text-center py-12 text-slate-600">
                      <div className="text-4xl mb-3">🤔</div>
                      <div>No questions found for "{search}"</div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility section */}
      <section className="section-padding bg-navy-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              ♿ Accessibility & <span className="gold-text">Inclusion</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: '♿', title: 'Physical Accessibility',
                  points: ['Wheelchair access at all entry points', 'Elevator access between floors', 'Accessible restrooms in all halls', 'Designated accessible seating areas'],
                  color: '#10B981',
                },
                {
                  icon: '👁️', title: 'Visual & Hearing',
                  points: ['Large print materials available', 'Hearing loop systems in Hall 7', 'Sign language interpreters available', 'High-contrast displays'],
                  color: '#0891B2',
                },
                {
                  icon: '🌐', title: 'Language Support',
                  points: ['Arabic and English throughout', 'Bilingual staff available', 'Materials in multiple languages', 'Translation assistance on request'],
                  color: '#A78BFA',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="glass-dark rounded-2xl p-6"
                  style={{ borderTop: `3px solid ${item.color}` }}
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-display font-bold text-white mb-3">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                        <span style={{ color: item.color }}>✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
