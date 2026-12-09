// import React from 'react';
// import { useParams, Link, Navigate } from 'react-router-dom';
// import { Breadcrumb } from '@/components/common/Breadcrumb';
// import { BLOG_POSTS } from '@/data/blogs';
// import {
//   Calendar,
//   Clock,
//   User,
//   ArrowLeft,
//   Share2,
//   Tag,
//   BookOpen,
//   ArrowRight,
//   ShieldCheck,
// } from 'lucide-react';
// import { OFFICIAL_CONTACT } from '@/data/contact';

// export const BlogDetail: React.FC<{ onOpenEnquiry: (courseName?: string) => void }> = ({ onOpenEnquiry }) => {
//   const { slug } = useParams<{ slug: string }>();

//   const post = BLOG_POSTS.find((p) => p.slug === slug);

//   if (!post) {
//     return <Navigate to="/blog" replace />;
//   }

//   const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

//   return (
//     <div className="w-full bg-white">
//       {/* Article Header */}
//       <section className="bg-[#F4F7FC] text-[#26344D] py-16 px-4 sm:px-6 border-b border-[#E5EAF2]">
//         <div className="max-w-4xl mx-auto space-y-6 text-left">
//           <Breadcrumb
//             items={[
//               { label: 'Blog', href: '/blog' },
//               { label: post.category, href: '/blog' },
//               { label: post.title },
//             ]}
//           />

//           <div className="flex items-center gap-3">
//             <span className="px-3 py-1 rounded-full bg-white text-[#102A78] text-xs font-bold uppercase tracking-wider border border-[#E5EAF2] shadow-2xs">
//               {post.category}
//             </span>
//             <span className="text-xs text-[#64748B] font-mono flex items-center gap-1">
//               <Clock className="w-3.5 h-3.5" />
//               {post.readTime}
//             </span>
//           </div>

//           <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78] leading-tight">
//             {post.title}
//           </h1>

//           <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5EAF2] text-xs text-[#64748B]">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-white border border-[#E5EAF2] flex items-center justify-center font-bold text-[#102A78] shadow-2xs">
//                 <User className="w-5 h-5 text-[#102A78]" />
//               </div>
//               <div>
//                 <div className="font-bold text-[#102A78] text-sm">{post.author}</div>
//                 <div className="text-[#64748B] text-[11px]">{post.authorRole}</div>
//               </div>
//             </div>

//             <div className="flex items-center gap-4 text-[#64748B] font-mono">
//               <span>Published: {post.date}</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Article Content */}
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-12 text-left">

//         {/* Cover Photo */}
//         <div className="h-80 sm:h-96 rounded-3xl overflow-hidden shadow-md border border-[#E5EAF2]">
//           <img
//             src={post.coverImage}
//             alt={post.title}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Narrative Paragraphs */}
//         <div className="bg-[#F4F7FC] rounded-3xl p-8 sm:p-12 border border-[#E5EAF2] shadow-2xs space-y-6 text-[#26344D] leading-relaxed text-base sm:text-lg">
//           {post.content.map((paragraph, index) => (
//             <p key={index} className="leading-relaxed">
//               {paragraph}
//             </p>
//           ))}

//           {/* Tags */}
//           <div className="pt-6 border-t border-[#E5EAF2] flex flex-wrap items-center gap-2">
//             <Tag className="w-4 h-4 text-[#102A78]" />
//             <span className="text-xs font-bold text-[#102A78] uppercase tracking-wider mr-2">Topic Tags:</span>
//             {post.tags.map((tag) => (
//               <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white text-[#102A78] border border-[#E5EAF2] font-medium shadow-2xs">
//                 #{tag}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Counselling Callout */}
//         <div className="bg-[#F4F7FC] text-[#26344D] rounded-3xl p-8 border border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
//           <div className="space-y-2">
//             <h3 className="font-serif text-2xl font-bold text-[#102A78]">
//               Want expert faculty feedback on your preparation?
//             </h3>
//             <p className="text-xs text-[#64748B]">
//               Register for free mock evaluation and guidance across our 92 centers.
//             </p>
//           </div>
//           <button
//             onClick={() => onOpenEnquiry(post.category)}
//             className="px-6 py-3.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer shadow-sm"
//           >
//             Request Free Counselling
//           </button>
//         </div>

//         {/* Related Guides */}
//         {related.length > 0 && (
//           <div className="space-y-6 pt-6 border-t border-[#E5EAF2]">
//             <h3 className="font-serif text-2xl font-bold text-[#102A78]">
//               Related Strategic Guides
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {related.map((rel) => (
//                 <div key={rel.id} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-gold-500/50 shadow-xs flex flex-col justify-between space-y-3">
//                   <div>
//                     <span className="text-[10px] uppercase font-bold text-gold-700">{rel.category}</span>
//                     <h4 className="font-serif text-lg font-bold text-navy-950 mt-1">
//                       <Link to={`/blog/${rel.slug}`}>{rel.title}</Link>
//                     </h4>
//                     <p className="text-xs text-gray-600 line-clamp-2 mt-1">{rel.excerpt}</p>
//                   </div>
//                   <Link to={`/blog/${rel.slug}`} className="text-xs font-bold text-navy-950 hover:text-gold-700 flex items-center gap-1 pt-2 border-t border-gray-100">
//                     <span>Read Guide</span>
//                     <ArrowRight className="w-3.5 h-3.5" />
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };


import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { BLOG_POSTS } from '@/data/blogs';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  Tag,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Bookmark,
  CheckCircle2,
  Building2,
  Sparkles,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { OFFICIAL_CONTACT } from '@/data/contact';

export const BlogDetail: React.FC<{ onOpenEnquiry: (courseName?: string) => void }> = ({ onOpenEnquiry }) => {
  const { slug } = useParams<{ slug: string }>();
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getTagStyle = (index: number) => {
    if (index % 4 === 0) return 'bg-blue-50 text-blue-700 border-blue-200/80';
    if (index % 4 === 1) return 'bg-emerald-50 text-emerald-700 border-emerald-200/80';
    if (index % 4 === 2) return 'bg-amber-50 text-amber-800 border-amber-200/80';
    return 'bg-purple-50 text-purple-700 border-purple-200/80';
  };

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Compact Editorial Header */}
      <section className="bg-white text-[#26344D] pt-8 pb-7 px-4 sm:px-6 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-4 text-left">
          <Breadcrumb
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.category, href: '/blog' },
              { label: post.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B] font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Published on {post.date}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {post.readTime}
            </span>
            <span>•</span>
            <span>Written by <strong className="text-[#102A78] font-semibold">{post.author}</strong></span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-sans font-semibold bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Strategy
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0F172A] leading-tight max-w-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-sm sm:text-base text-[#475569] max-w-4xl leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Main Content & Balanced Sidebar Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

          {/* LEFT COLUMN: Hero Image + Structured Article Body (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Cover Photo */}
            <div className="h-64 sm:h-80 lg:h-[360px] rounded-2xl overflow-hidden relative bg-slate-100 border border-slate-200/80 shadow-xs">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3.5 left-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#B93829] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                  <BookOpen className="w-3 h-3" />
                  {post.category}
                </span>
              </div>
              <div className="absolute bottom-3.5 right-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#0F172A] text-[11px] font-semibold border border-slate-200/80 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified TAF Study Guide
                </span>
              </div>
            </div>

            {/* Structured Article Card */}
            <article className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs space-y-6">
              {/* Compact Metadata Strip */}
              <div className="pb-4 border-b border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs font-semibold text-[#102A78]">
                <span>{post.category}</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span>{post.readTime}</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span>{post.authorRole}</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span>92 TAF Centers</span>
              </div>

              {/* Narrative Paragraphs with Highlighted Key Callout */}
              <div className="space-y-5 text-[#26344D] leading-relaxed text-[15px] sm:text-base">
                {post.content.map((paragraph, index) => {
                  const colonIdx = paragraph.indexOf(':');
                  const hasLeadHeading = colonIdx > 0 && colonIdx < 55;
                  const headingPart = hasLeadHeading ? paragraph.slice(0, colonIdx) : null;
                  const bodyPart = hasLeadHeading ? paragraph.slice(colonIdx + 1).trim() : paragraph;

                  if (index === 1) {
                    return (
                      <div
                        key={index}
                        className="bg-[#F4F7FC] border-l-4 border-[#102A78] rounded-r-xl p-4 sm:p-5 text-sm sm:text-[15px] text-[#1E293B]"
                      >
                        {headingPart && (
                          <span className="font-bold text-[#102A78] block mb-1">
                            {headingPart}
                          </span>
                        )}
                        <p className="leading-relaxed">{bodyPart}</p>
                      </div>
                    );
                  }

                  return (
                    <div key={index} className="space-y-1.5">
                      {headingPart && (
                        <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0F172A]">
                          {headingPart}
                        </h2>
                      )}
                      <p className="leading-relaxed text-[#334155]">
                        {bodyPart}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Topic Tags */}
              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-[#102A78]" />
                <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mr-1">
                  Topic Tags:
                </span>
                {post.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${getTagStyle(idx)}`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Recommended Study Plan Summary Box */}
              <div className="bg-[#FAF8F5] rounded-xl p-5 border border-slate-200/80 space-y-2.5">
                <h3 className="font-serif text-base font-bold text-[#0F172A]">
                  Recommended Study Plan
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#102A78] shrink-0" />
                    <span><strong className="text-[#0F172A]">Phase 1:</strong> Daily Concept & Syllabus Revision Drills (2 Hours)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#102A78] shrink-0" />
                    <span><strong className="text-[#0F172A]">Phase 2:</strong> Weekly Full-Length Mock Test & Error Analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#102A78] shrink-0" />
                    <span><strong className="text-[#0F172A]">Phase 3:</strong> One-on-One Faculty Review & Rank Improvement</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN: Editorial Sidebar Rail (4 Cols) */}
          <aside className="lg:col-span-4 space-y-4">
            {/* 1. Article Brief Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B] block">
                Article Brief
              </span>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <span className="text-[11px] text-[#64748B] block">Category</span>
                  <strong className="text-xs font-bold text-[#0F172A] line-clamp-1">{post.category}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-[#64748B] block">Read Time</span>
                  <strong className="text-xs font-bold text-[#0F172A]">{post.readTime}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-[#64748B] block">Published</span>
                  <strong className="text-xs font-bold text-[#0F172A]">{post.date}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-[#64748B] block">Tags Count</span>
                  <strong className="text-xs font-bold text-[#0F172A]">{post.tags.length} Topics</strong>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  className="py-2 px-3 rounded-xl border border-slate-200 hover:border-[#102A78] text-[#0F172A] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#102A78]" />
                  <span>{copied ? 'Link Copied' : 'Share Article'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBookmarked(!bookmarked)}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    bookmarked
                      ? 'bg-[#102A78] border-[#102A78] text-white'
                      : 'border-slate-200 hover:border-[#102A78] text-[#0F172A]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
                </button>
              </div>
            </div>

            {/* 2. Campus Admissions Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                <Building2 className="w-3.5 h-3.5 text-[#102A78]" />
                <span>Campus Admissions</span>
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                Classroom & Residential Coaching across <strong>92 Branches</strong> • Daily Practice Tests & Mentorship.
              </p>
              <button
                type="button"
                onClick={() => onOpenEnquiry(post.category)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                Inquire for Batches
              </button>
            </div>

            {/* 3. Expert Faculty Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B] block">
                Expert Faculty
              </span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#102A78]/10 text-[#102A78] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#0F172A] truncate">{post.author}</div>
                  <div className="text-xs text-[#64748B] truncate">{post.authorRole}</div>
                </div>
              </div>
            </div>

            {/* 4. Key Takeaways / Table of Contents */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B] block">
                Key Sections Covered
              </span>
              <ul className="space-y-2 text-xs text-[#334155]">
                {post.content.slice(0, 5).map((para, idx) => {
                  const title = para.includes(':') && para.indexOf(':') < 55
                    ? para.slice(0, para.indexOf(':'))
                    : `Key Insight 0${idx + 1}`;
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#102A78]">0{idx + 1}.</span>
                      <span className="line-clamp-1">{title}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 5. Academy Guidance & Resources */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                <GraduationCap className="w-3.5 h-3.5 text-[#102A78]" />
                <span>Exam Preparation Support</span>
              </div>
              <ul className="space-y-2 text-xs text-[#334155]">
                <li className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#102A78] shrink-0" />
                  <span>Updated Syllabus & Blueprint Access</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#102A78] shrink-0" />
                  <span>Previous Year Solved Question Banks</span>
                </li>
              </ul>
              <Link
                to="/blog"
                className="w-full py-2 px-3 rounded-xl border border-slate-200 hover:border-[#102A78] text-[#102A78] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Explore All Exam Guides</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Full-Width Navy Counselling Callout Banner */}
        <div className="bg-gradient-to-r from-[#0F256E] via-[#13318E] to-[#1A3FA8] text-white rounded-2xl p-6 sm:p-8 border border-[#1E40AF] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-extrabold uppercase tracking-wider text-blue-100">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Expert Academic Counselling
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Want expert faculty feedback on your preparation?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              Register for free 1-on-1 strategy sessions, study blueprints, and mock evaluation across our 92 centers.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
            <button
              onClick={() => onOpenEnquiry(post.category)}
              className="px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold tracking-wide inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              <span>Request Free Counselling</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-blue-200/80">
              No obligations • Free of cost • Offline & Online
            </span>
          </div>
        </div>

        {/* Related Strategic Guides */}
        {related.length > 0 && (
          <div className="space-y-5 pt-4 border-t border-slate-200/80">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                  Related Strategic Guides
                </h3>
                <span className="text-xs font-semibold text-[#64748B] bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
                  {related.length} Articles
                </span>
              </div>
              <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Recommended For You
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 border-l-4 border-l-[#102A78] hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-extrabold tracking-wider text-[#102A78] bg-[#F4F7FC] border border-slate-200/80 px-2.5 py-1 rounded-md">
                      <Bookmark className="w-3 h-3" />
                      {rel.category}
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#102A78] transition-colors leading-snug pt-1">
                      <Link to={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                    <p className="text-xs sm:text-sm text-[#475569] line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">
                      By <strong className="text-[#0F172A]">{rel.author}</strong> • {rel.readTime}
                    </span>
                    <Link
                      to={`/blog/${rel.slug}`}
                      className="px-3.5 py-1.5 rounded-full border border-slate-200 group-hover:border-[#102A78] group-hover:bg-[#102A78] group-hover:text-white text-[#102A78] font-bold inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};