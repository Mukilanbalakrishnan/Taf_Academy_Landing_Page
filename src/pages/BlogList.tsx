import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { PageBanner } from '@/components/common/PageBanner';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
import { BLOG_POSTS, BlogPost } from '@/data/blogs';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Sparkles,
  User,
  Tag,
} from 'lucide-react';

export const BlogList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'ALL', label: 'All Articles' },
    { id: 'TNPSC Preparation', label: 'TNPSC Preparation' },
    { id: 'UPSC Preparation', label: 'UPSC Preparation' },
    { id: 'Examination Strategy', label: 'Examination Strategy' },
    { id: 'Government Job Updates', label: 'Police & Government Updates' },
    { id: 'Current Affairs', label: 'Current Affairs & Editorials' },
    { id: 'Student Guidance', label: 'Student Guidance' },
  ];

  const filteredPosts = BLOG_POSTS.filter((p) => {
    const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Banner */}
      <PageBanner imageSrc="/images/blog-banner.jpg" imageLayout="achievement">
          <Breadcrumb
            items={[{ label: 'Blog & Articles' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <BookOpen className="w-4 h-4 text-[#E31B23]" />
            <span>Academic Editorial Desk</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78] max-w-2xl">
            Competitive Examination Insights & Strategy
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Authored by senior faculties and past state rankers — offering actionable preparation roadmaps, high-yield subject blueprints, and mental resilience tips.
          </p>
      </PageBanner>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        
        {/* Search & Underlined Category Tabs */}
        <div className="space-y-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#102A78] tracking-tight">
              TAF Exam Journal &amp; Strategy Desk
            </h2>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search articles, subjects, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 text-xs sm:text-sm rounded-full border border-slate-200 bg-white focus:border-[#102A78] focus:ring-2 focus:ring-[#102A78]/10 outline-none text-[#26344D]"
              />
            </div>
          </div>

          {/* Horizontal Underlined Tabs */}
          <div className="flex items-center gap-5 overflow-x-auto scrollbar-none border-b border-slate-200/90 pb-0.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`pb-2.5 text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#102A78] text-[#102A78]'
                      : 'border-transparent text-[#64748B] hover:text-[#102A78]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Journal Grid */}
        {filteredPosts.length > 0 && (() => {
          const leadPost = filteredPosts[0];
          const secondaryPosts = filteredPosts.slice(1);

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 text-left items-start">
              {/* LEFT: Lead Featured Article (6 Cols) */}
              <article className="lg:col-span-6 space-y-4 group">
                <Link to={`/blog/${leadPost.slug}`} className="block">
                  <div className="h-64 sm:h-72 rounded-2xl overflow-hidden relative bg-white border border-slate-200/70 shadow-sm">
                    <img
                      src={leadPost.coverImage}
                      alt={leadPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded bg-[#A62626] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                        {leadPost.category}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="flex items-center gap-3 text-xs text-[#64748B] font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {leadPost.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {leadPost.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-snug">
                  <Link to={`/blog/${leadPost.slug}`}>
                    {leadPost.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#64748B] leading-relaxed">
                  {leadPost.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {leadPost.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#102A78] border border-slate-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">
                    By <strong className="text-[#102A78]">{leadPost.author}</strong>
                  </span>
                  <Link
                    to={`/blog/${leadPost.slug}`}
                    className="font-bold text-[#102A78] hover:text-[#E31B23] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>

              {/* RIGHT: Stacked Secondary Articles (6 Cols) */}
              <div className="lg:col-span-6 divide-y divide-slate-200/80">
                {secondaryPosts.map((post) => (
                  <article
                    key={post.id}
                    className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 items-start group"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="w-full sm:w-44 h-40 sm:h-36 rounded-2xl overflow-hidden relative bg-white border border-slate-200/70 shadow-2xs shrink-0 block"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#A62626] text-white text-[9px] font-extrabold uppercase tracking-wider">
                        {post.category}
                      </span>
                    </Link>

                    <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#64748B] font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-snug">
                        <Link to={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#102A78] border border-slate-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1 flex items-center justify-between text-[11px]">
                        <span className="text-[#64748B]">
                          By <strong className="text-[#102A78]">{post.author}</strong>
                        </span>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="font-bold text-[#102A78] hover:text-[#E31B23] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
};
