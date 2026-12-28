import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQ_CATEGORIES } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { Accordion, EmptyState } from '../components/UIPrimitives';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';

export function FAQ() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const q = search.trim().toLowerCase();

  const categoryNames = ['All', ...FAQ_CATEGORIES.map((c) => c.category)];

  const filteredCategories = FAQ_CATEGORIES.filter(
    (cat) => activeCategory === 'All' || cat.category === activeCategory
  )
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="bg-[#FAFBFD] finora-mesh-light py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            align="center"
            eyebrow="Help &amp; Documentation"
            title="Frequently Asked Questions"
            description="Clear answers on onboarding, Android device provisioning, automated EMI enforcement, and API integrations."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="relative mt-8 max-w-md mx-auto">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter questions..."
              aria-label="Filter FAQ questions"
              className="w-full rounded-xl border border-[#081B4B]/12 bg-white pl-10 pr-4 py-3 text-sm shadow-sm focus:border-[#006EFF] focus:outline-none transition-shadow"
            />
          </div>

          {/* Animated Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {categoryNames.map((catName) => {
              const active = activeCategory === catName;
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => setActiveCategory(catName)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-slate-600 border border-[#081B4B]/10 hover:border-[#006EFF]/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#081B4B]"
                    />
                  )}
                  <span className="relative z-10">{catName}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-10">
          <AnimatePresence mode="wait">
            {filteredCategories.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <EmptyState
                  title="No matching questions"
                  description="Try another keyword or reach out directly to our support team."
                  action={
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSearch('');
                        setActiveCategory('All');
                      }}
                    >
                      Clear Filter
                    </Button>
                  }
                />
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory + q}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-10"
              >
                {filteredCategories.map((cat, idx) => (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="h-4 w-4 text-[#FF8F1F]" />
                      <h2 className="font-display text-xl font-bold text-[#081B4B]">
                        {cat.category}
                      </h2>
                    </div>
                    <Accordion items={cat.items} defaultOpen={0} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
