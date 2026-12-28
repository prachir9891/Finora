import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Store,
  Building2,
  Landmark,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { ARCHITECTURE_STATS, COMMERCE_PILLARS, BLOG_POSTS } from '../data/finoraContent';
import { Button } from '../components/Button';
import { HeroVisual3D } from '../components/HeroVisual3D';
import { BentoFeatures } from '../components/BentoFeatures';
import { WorkflowTimeline } from '../components/WorkflowTimeline';
import { ProductShowcase } from '../components/ProductShowcase';
import { AppDownloadSection } from '../components/AppDownloadSection';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

const PILLAR_ICONS = {
  retailer: Store,
  distributor: Building2,
  nbfc: Landmark,
};

export function Home() {
  const [activePillar, setActivePillar] = useState('retailer');
  const pillar = COMMERCE_PILLARS[activePillar];

  return (
    <div>
      {/* 1. Light Editorial Hero with Interactive Dual-Deck Simulator */}
      <section className="relative overflow-hidden finora-mesh-light finora-dot-grid pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#081B4B] shadow-sm border border-[#081B4B]/10">
                <ShieldCheck className="h-4 w-4 text-[#006EFF]" />
                <span>Finora Smart EMI Security Solution</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF8F1F]" />
                <span className="text-[#0052CC]">Capital-Grade Control</span>
              </div>

              <h1 className="mt-6 font-display hero-headline font-bold text-[#081B4B]">
                Turn Every Device Sale Into{' '}
                <span className="bg-gradient-to-r from-[#006EFF] via-[#0052CC] to-[#FF8F1F] bg-clip-text text-transparent">
                  Protected Revenue.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-slate-600 max-w-2xl">
                Finora pairs hardware-bound enrollment with intelligent billing automation—empowering electronics stores, regional supply networks, and credit desks to grow installment sales without collection friction.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" to="/contact">
                  Book Live Sandbox
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button variant="secondary" size="lg" to="/features">
                  Inspect Platform Modules
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 pt-8 border-t border-[#081B4B]/10">
                {ARCHITECTURE_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono-num text-xl sm:text-2xl font-bold text-[#081B4B]">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-[#0052CC] mt-0.5">{stat.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroVisual3D />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Modular Platform Architecture */}
      <BentoFeatures />

      {/* 3. 4-Phase Interactive Credit Loop */}
      <WorkflowTimeline />

      {/* 4. Three-Pillar Commerce Audience Switcher */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#081B4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Built for Three Commerce Tiers"
                title="Tailored governance for storefronts, distributors, and lenders."
                description="Switch between roles to explore how Finora streamlines credit operations at every layer."
              />
              <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#F3F6FB] p-1.5 border border-[#081B4B]/8 self-start">
                {Object.values(COMMERCE_PILLARS).map((item) => {
                  const Icon = PILLAR_ICONS[item.id] || Store;
                  const active = activePillar === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePillar(item.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#081B4B] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#081B4B] hover:bg-white/70'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="mt-10 rounded-[2rem] bg-[#F3F6FB] p-6 sm:p-10 border border-[#081B4B]/8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#006EFF]">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#081B4B]">
                    {pillar.headline}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button variant="primary" size="md" to={pillar.ctaTo}>
                      {pillar.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button variant="secondary" size="md" to="/contact">
                      Speak With Sales
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pillar.bullets.map((b) => (
                    <div
                      key={b.title}
                      className="finora-shimmer rounded-2xl bg-white p-5 border border-[#081B4B]/8 shadow-sm hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#FF8F1F]" />
                      <h4 className="mt-3 font-display text-base font-bold text-[#081B4B]">
                        {b.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Workspace Showcase */}
      <ProductShowcase />

      {/* 6. Editorial Insights */}
      <section className="py-20 sm:py-24 bg-[#F3F6FB] border-y border-[#081B4B]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Finora Journal"
              title="Field notes on retail finance and mobile governance."
            />
            <Button variant="secondary" size="md" to="/blogs">
              <BookOpen className="h-4 w-4" />
              All Articles
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blogs/${post.slug}`}
                className="finora-shimmer group flex flex-col justify-between rounded-3xl bg-white p-6 border border-[#081B4B]/8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#E8F2FF] px-3 py-1 font-semibold text-[#0052CC]">
                      {post.category}
                    </span>
                    <span className="font-mono-num text-slate-400">{post.readTime}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#081B4B] group-hover:text-[#006EFF] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#081B4B]">
                  <span>{post.publishedAt}</span>
                  <span className="inline-flex items-center gap-1 text-[#006EFF]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Light-Mode App Launch Section */}
      <AppDownloadSection />
    </div>
  );
}
