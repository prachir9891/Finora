import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Clock, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/finoraContent';
import { SectionHeading } from '../components/SectionHeading';
import { EmptyState } from '../components/UIPrimitives';
import { Button } from '../components/Button';

export function Blogs() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...new Set(BLOG_POSTS.map((p) => p.category))],
    []
  );

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <div className="bg-[#FAFBFD] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#081B4B]/10">
          <SectionHeading
            eyebrow="Finora Journal"
            title="Insights on EMI Security &amp; Retail Finance."
            description="Practical playbooks for smartphone retailers, regional distributors, and fintech architects."
          />

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-[#081B4B]/12 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#006EFF] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#081B4B] text-white'
                  : 'bg-white text-slate-600 border border-[#081B4B]/10 hover:border-[#006EFF]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              title="No matching articles found"
              description="Try clearing your search filter or switching to another category."
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Featured Editorial Card */}
            {featured && (
              <Link
                to={`/blogs/${featured.slug}`}
                className="group block rounded-[2rem] bg-gradient-to-br from-[#081B4B] to-[#0E2B70] p-7 sm:p-11 text-white shadow-[0_24px_60px_-20px_rgba(8,27,75,0.45)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-[#FF8F1F] px-3 py-1 font-bold text-white uppercase">
                    Featured
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-slate-200">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-num text-slate-300">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl sm:text-4xl font-bold leading-tight max-w-3xl group-hover:text-[#FFB03A] transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {featured.excerpt}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs">
                  <div className="inline-flex items-center gap-2 text-slate-200">
                    <User className="h-4 w-4 text-[#2E8BFF]" />
                    <span className="font-semibold">{featured.author}</span>
                    <span className="text-slate-400">· {featured.publishedAt}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FFB03A]">
                    Read Full Article <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )}

            {/* Remaining Editorial Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blogs/${post.slug}`}
                    className="group flex flex-col justify-between rounded-3xl bg-white p-6 border border-[#081B4B]/8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  >
                    <div>
                      <div className="h-2 w-16 rounded-full bg-gradient-to-r from-[#006EFF] to-[#FF8F1F] mb-5" />
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full bg-[#E6F1FF] px-3 py-1 font-semibold text-[#0052CC]">
                          {post.category}
                        </span>
                        <span className="font-mono-num text-slate-400">{post.readTime}</span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-[#081B4B] group-hover:text-[#006EFF] transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{post.publishedAt}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#006EFF]">
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
