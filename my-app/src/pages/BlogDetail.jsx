import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/finoraContent';
import { Button } from '../components/Button';

export function BlogDetail() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="bg-[#FAFBFD] py-24 text-center px-4">
        <h1 className="font-display text-3xl font-bold text-[#081B4B]">Article Not Found</h1>
        <p className="mt-3 text-slate-600">The requested editorial article could not be located.</p>
        <div className="mt-6">
          <Button variant="primary" to="/blogs">
            Return to Journal
          </Button>
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="bg-[#FAFBFD] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052CC] hover:text-[#081B4B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Finora Journal
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#E6F1FF] px-3 py-1 font-semibold text-[#0052CC]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono-num text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="text-slate-500">{post.publishedAt}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#081B4B]">
          {post.title}
        </h1>

        <div className="mt-6 flex items-center gap-3 pb-8 border-b border-[#081B4B]/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#081B4B] text-white">
            <User className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#081B4B]">{post.author}</div>
            <div className="text-xs text-slate-500">{post.authorRole}</div>
          </div>
        </div>

        <div className="mt-8 space-y-6 text-base sm:text-lg leading-relaxed text-slate-700">
          <p className="font-medium text-[#081B4B] text-lg sm:text-xl leading-relaxed">
            {post.excerpt}
          </p>
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Related Articles */}
        <div className="mt-16 pt-10 border-t border-[#081B4B]/10">
          <h2 className="font-display text-xl font-bold text-[#081B4B] mb-6">Related Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blogs/${item.slug}`}
                className="rounded-2xl bg-white p-5 border border-[#081B4B]/10 hover:border-[#006EFF]/40 transition-all"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#006EFF]">
                  {item.category}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#081B4B]">
                  {item.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0052CC]">
                  Read article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
