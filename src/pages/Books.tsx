// import React, { useState } from 'react';
// import { Breadcrumb } from '@/components/common/Breadcrumb';
// import { PageBanner } from '@/components/common/PageBanner';
// import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
// import { BOOKS, PUBLISHER_INFO, Book } from '@/data/books';
// import {
//   BookOpen,
//   Star,
//   CheckCircle2,
//   FileText,
//   Search,
//   ArrowRight,
//   Sparkles,
//   Phone,
//   X,
//   Package,
// } from 'lucide-react';
// import { OFFICIAL_CONTACT } from '@/data/contact';

// interface BooksPageProps {
//   onOpenEnquiry: (courseName?: string, centerName?: string) => void;
// }

// export const Books: React.FC<BooksPageProps> = ({ onOpenEnquiry }) => {
//   const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
//   const [selectedBookModal, setSelectedBookModal] = useState<Book | null>(null);

//   const categories = [
//     { id: 'ALL', label: 'All Publications' },
//     { id: 'General Tamil', label: 'General Tamil Masterwork' },
//     { id: 'TNPSC', label: 'TNPSC Unit 8 & 9 Guides' },
//     { id: 'TNSURB', label: 'TNSURB Police SI & PC' },
//     { id: 'Question Banks', label: 'Bilingual Question Banks' },
//     { id: 'Samacheer Kalvi', label: 'Samacheer Kalvi Extractions' },
//   ];

//   const filteredBooks = BOOKS.filter((b) => {
//     if (selectedCategory === 'ALL') return true;
//     return b.category === selectedCategory;
//   });

//   return (
//     <div className="w-full bg-[#FAF8F5]">
//       {/* Banner */}
//       <PageBanner imageSrc="/images/books-banner.jpg" imageLayout="achievement">
//           <Breadcrumb
//             items={[{ label: 'Books & Publications' }]}
//           />
//           <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
//             <BookOpen className="w-4 h-4 text-[#E31B23]" />
//             <span>Aamu Publication • Official TAF Books</span>
//           </div>
//           <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
//             Competitive Books & Study Materials
//           </h1>
//           <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
//             Engineered exclusively by TAF IAS Academy faculty, featuring line-by-line Samacheer Kalvi school syllabus mastery, bilingual questions, and verified answer keys.
//           </p>
//       </PageBanner>

//       {/* Main Content Area */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        
//         {/* Publisher Authority Box */}
//         <div className="bg-[#F4F7FC] rounded-3xl p-6 sm:p-8 border border-[#E5EAF2] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 text-left">
//           <div className="space-y-2 max-w-3xl">
//             <span className="text-[10px] uppercase font-bold text-[#102A78] tracking-wider">
//               Publishing House Profile
//             </span>
//             <h2 className="font-serif text-2xl font-bold text-[#102A78]">
//               {PUBLISHER_INFO.name}
//             </h2>
//             <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
//               {PUBLISHER_INFO.description} Distributed through all 92 TAF IAS Academy branches and official publication dispatch desks.
//             </p>
//           </div>

//           <div className="flex flex-col sm:flex-row gap-3 shrink-0">
//             <a
//               href={OFFICIAL_CONTACT.whatsapp.link}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-xs"
//             >
//               <Package className="w-4 h-4" />
//               <span>Book Courier Enquiry</span>
//             </a>
//           </div>
//         </div>

//         {/* Categories Filter (Dropdown on Mobile, Pill Row on Desktop) */}
//         <ResponsiveCategoryFilter
//           options={categories}
//           value={selectedCategory}
//           onChange={setSelectedCategory}
//           ariaLabel="Filter book category"
//         />

//         {/* Official Study Compendium: 2-Column Featured + Numbered List */}
//         {filteredBooks.length > 0 && (() => {
//           const featuredBook = filteredBooks[0];
//           const remainingBooks = filteredBooks.slice(1);

//           return (
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start text-left">
//               {/* LEFT: Featured Book Showcase (5 Cols) */}
//               <div className="lg:col-span-5 space-y-5">
//                 <div className="relative rounded-3xl bg-[#EFECE6] p-8 sm:p-10 flex items-center justify-center overflow-hidden border border-[#E5E0D5] group">
//                   <div className="relative w-52 sm:w-60 h-72 sm:h-80 rounded-2xl overflow-hidden shadow-[0_24px_48px_-14px_rgba(16,42,120,0.32)] -rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-all duration-500 bg-white">
//                     <img
//                       src={featuredBook.coverImage}
//                       alt={featuredBook.title}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex gap-4 items-start">
//                   <span className="hidden sm:block text-[10px] font-mono font-bold uppercase tracking-widest text-[#64748B] [writing-mode:vertical-rl] rotate-180 shrink-0 pt-1">
//                     {featuredBook.edition} • {featuredBook.pages} Pages
//                   </span>

//                   <div className="space-y-3 flex-1">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A78] leading-snug">
//                         {featuredBook.title}
//                       </h3>
//                       {featuredBook.isBestSeller && (
//                         <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#E31B23] text-white text-[10px] font-extrabold uppercase tracking-wider">
//                           <Star className="w-3 h-3 fill-current" />
//                           Best Seller
//                         </span>
//                       )}
//                     </div>

//                     {featuredBook.tamilTitle && (
//                       <p className="text-xs font-serif text-[#26344D]/85">
//                         {featuredBook.tamilTitle}
//                       </p>
//                     )}

//                     <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-3">
//                       {featuredBook.description}
//                     </p>

//                     <div className="pt-2 flex flex-wrap items-center gap-4">
//                       <button
//                         type="button"
//                         onClick={() => onOpenEnquiry(`Book: ${featuredBook.title}`)}
//                         className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
//                       >
//                         <span>Book Dispatch Enquiry</span>
//                         <ArrowRight className="w-3.5 h-3.5 text-[#FFDE59]" />
//                       </button>

//                       <button
//                         type="button"
//                         onClick={() => setSelectedBookModal(featuredBook)}
//                         className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A78] hover:text-[#174A9C] cursor-pointer"
//                       >
//                         <BookOpen className="w-3.5 h-3.5" />
//                         <span>Preview Index</span>
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* RIGHT: Numbered Compendium List (7 Cols) */}
//               <div className="lg:col-span-7 divide-y divide-slate-200/80">
//                 {(remainingBooks.length > 0 ? remainingBooks : [featuredBook]).map((book, idx) => {
//                   const num = String(idx + 1).padStart(2, '0');
//                   return (
//                     <div
//                       key={book.id}
//                       className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 items-start group"
//                     >
//                       <span className="font-serif text-3xl sm:text-4xl font-black text-slate-300 leading-none select-none tabular-nums shrink-0 pt-1">
//                         {num}
//                       </span>

//                       <div className="w-20 h-28 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm shrink-0">
//                         <img
//                           src={book.coverImage}
//                           alt={book.title}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                         />
//                       </div>

//                       <div className="flex-1 space-y-2 min-w-0">
//                         <h3 className="font-serif text-lg sm:text-xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-snug">
//                           {book.title}
//                         </h3>

//                         <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#64748B]">
//                           <span>{book.edition}</span>
//                           <span>•</span>
//                           <span>{book.pages} Pages</span>
//                           <span>•</span>
//                           <span>{book.medium} Medium</span>
//                           {book.isBestSeller && (
//                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] text-[10px] font-extrabold uppercase">
//                               <Star className="w-2.5 h-2.5 fill-current" />
//                               Best Seller
//                             </span>
//                           )}
//                         </div>

//                         {book.tamilTitle && (
//                           <p className="text-xs font-serif text-[#26344D]/80">
//                             {book.tamilTitle}
//                           </p>
//                         )}

//                         <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">
//                           {book.description}
//                         </p>

//                         <div className="pt-1 flex items-center justify-between gap-4">
//                           <button
//                             type="button"
//                             onClick={() => setSelectedBookModal(book)}
//                             className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102A78] hover:text-[#174A9C] cursor-pointer"
//                           >
//                             <BookOpen className="w-3.5 h-3.5" />
//                             <span>Preview Index</span>
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() => onOpenEnquiry(`Book: ${book.title}`)}
//                             className="inline-flex items-center gap-1 text-xs font-bold text-[#102A78] hover:text-[#E31B23] transition-colors cursor-pointer"
//                           >
//                             <span>Enquire</span>
//                             <ArrowRight className="w-3.5 h-3.5" />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           );
//         })()}

//       </div>

//       {/* Book Index Modal */}
//       {selectedBookModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
//           <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative border border-[#E5EAF2] text-left shadow-2xl">
//             <button
//               onClick={() => setSelectedBookModal(null)}
//               className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             <div className="space-y-1">
//               <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider">
//                 {selectedBookModal.publisher}
//               </span>
//               <h3 className="font-serif text-2xl font-bold text-[#102A78]">
//                 {selectedBookModal.title}
//               </h3>
//               {selectedBookModal.tamilTitle && (
//                 <p className="text-sm font-serif text-[#26344D]/80">
//                   {selectedBookModal.tamilTitle}
//                 </p>
//               )}
//             </div>

//             <div className="space-y-3">
//               <h4 className="font-serif text-lg font-bold text-[#102A78]">
//                 Topics & Chapters Covered:
//               </h4>
//               <ul className="space-y-2 text-xs text-[#26344D]">
//                 {selectedBookModal.topicsCovered.map((topic, i) => (
//                   <li key={i} className="flex items-start gap-2.5 bg-[#F4F7FC] p-3 rounded-xl border border-[#E5EAF2]">
//                     <CheckCircle2 className="w-4 h-4 text-[#102A78] shrink-0 mt-0.5" />
//                     <span>{topic}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="space-y-2">
//               <h4 className="font-serif text-base font-bold text-[#102A78]">
//                 Book Features:
//               </h4>
//               <ul className="space-y-1.5 text-xs text-[#64748B]">
//                 {selectedBookModal.features.map((feat, i) => (
//                   <li key={i} className="flex items-center gap-2">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#102A78]" />
//                     <span>{feat}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="pt-4 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-3">
//               <a
//                 href={OFFICIAL_CONTACT.whatsapp.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors text-center shadow-xs"
//               >
//                 Inquire on WhatsApp
//               </a>
//               <button
//                 onClick={() => {
//                   setSelectedBookModal(null);
//                   onOpenEnquiry(`Book: ${selectedBookModal.title}`);
//                 }}
//                 className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
//               >
//                 Order / Reserve at Branch
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };



import React, { useState, useMemo } from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { PageBanner } from '@/components/common/PageBanner';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
import { BOOKS, PUBLISHER_INFO, Book } from '@/data/books';
import {
  BookOpen,
  Star,
  CheckCircle2,
  Search,
  Package,
  X,
  RotateCcw,
  Phone,
  Layers,
  Eye,
} from 'lucide-react';
import { OFFICIAL_CONTACT } from '@/data/contact';

interface BooksPageProps {
  onOpenEnquiry: (courseName?: string, centerName?: string) => void;
}

export const Books: React.FC<BooksPageProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedMedium, setSelectedMedium] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBookModal, setSelectedBookModal] = useState<Book | null>(null);

  const categories = [
    { id: 'ALL', label: 'All Books' },
    { id: 'TNPSC', label: 'TNPSC Group 1 & 2' },
    { id: 'Samacheer Kalvi', label: 'TNPSC Group 4 & VAO' },
    { id: 'TNSURB', label: 'TNUSRB Police & SI' },
    { id: 'General Tamil', label: 'General Tamil' },
    { id: 'Question Banks', label: 'Test Banks & Solved Papers' },
  ];

  const mediumTabs = [
    { id: 'ALL', label: 'All Books' },
    { id: 'Tamil', label: 'Tamil Medium' },
    { id: 'English', label: 'English Medium' },
  ];

  const hasActiveFilters =
    selectedCategory !== 'ALL' ||
    selectedMedium !== 'ALL' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSelectedMedium('ALL');
    setSearchQuery('');
  };

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS.filter((b) => {
      const matchesCategory =
        selectedCategory === 'ALL' || b.category === selectedCategory;

      const matchesMedium =
        selectedMedium === 'ALL' ||
        b.medium.toLowerCase().includes(selectedMedium.toLowerCase()) ||
        b.medium.toLowerCase().includes('bilingual');

      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.tamilTitle && b.tamilTitle.toLowerCase().includes(q)) ||
        b.description.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);

      return matchesCategory && matchesMedium && matchesSearch;
    });
  }, [selectedCategory, selectedMedium, searchQuery]);

  const comboBooks = useMemo(() => {
    const flagged = filteredBooks.filter((b) => b.isBestSeller);
    return (flagged.length >= 3 ? flagged : filteredBooks).slice(0, 3);
  }, [filteredBooks]);

  const catalogueBooks = useMemo(() => {
    const comboIds = new Set(comboBooks.map((b) => b.id));
    const remaining = filteredBooks.filter((b) => !comboIds.has(b.id));
    return remaining.length > 0 ? remaining : filteredBooks;
  }, [filteredBooks, comboBooks]);

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* Banner — Untouched */}
      <PageBanner imageSrc="/images/books-banner.jpg" imageLayout="achievement">
        <Breadcrumb items={[{ label: 'Books & Publications' }]} />
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
          <BookOpen className="w-4 h-4 text-[#E31B23]" />
          <span>Aamu Publication • Syllabus-Mapped Study Materials</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
          Official TAF Study Materials &amp; Books
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
          {PUBLISHER_INFO.description}
        </p>
      </PageBanner>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10 text-left">
        {/* 4-Column Trust Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-white border border-slate-200/90 p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#102A78] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0B2358]">
                6th–12th Samacheer Kalvi
              </div>
              <div className="text-[11px] text-[#64748B]">
                Line-by-Line Syllabus Extraction
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200/90 p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#102A78] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0B2358]">
                {PUBLISHER_INFO.name}
              </div>
              <div className="text-[11px] text-[#64748B]">
                TNPSC, TNUSRB &amp; Competitive Guides
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200/90 p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#102A78] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0B2358]">
                Updated Editions
              </div>
              <div className="text-[11px] text-[#64748B]">
                Includes Latest Pattern &amp; PYQs
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200/90 p-4 flex items-center gap-3.5 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#102A78] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0B2358]">
                Statewide Availability
              </div>
              <div className="text-[11px] text-[#64748B]">
                Branch Pickup or Courier Dispatch
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B2358]">
                Explore Study Materials &amp; Combo Kits
              </h2>
              <p className="text-xs text-[#64748B]">
                Showing {filteredBooks.length} verified publication titles
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {mediumTabs.map((tab) => {
                const active = selectedMedium === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedMedium(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B2358] text-white'
                        : 'bg-slate-100 text-[#334155] hover:bg-slate-200/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            <div className="md:col-span-4">
              <ResponsiveCategoryFilter
                options={categories}
                value={selectedCategory}
                onChange={setSelectedCategory}
                ariaLabel="Filter book category"
              />
            </div>

            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search books by subject, title, exam, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:border-[#0B2358] focus:ring-2 focus:ring-[#0B2358]/10 outline-none text-[#26344D]"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#102A78] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              ) : (
                <a
                  href={OFFICIAL_CONTACT.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Courier</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Complete Exam Combo Kits Section */}
        {comboBooks.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2358]">
              Complete Exam Combo Kits
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {comboBooks.map((kit, idx) => (
                <div
                  key={kit.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-20 h-26 shrink-0">
                      <div className="absolute top-1.5 left-1.5 w-full h-full rounded-lg bg-[#0B2358]/15 border border-[#0B2358]/20" />
                      <div className="relative w-full h-full rounded-lg overflow-hidden border border-slate-200 bg-white shadow-xs">
                        <img
                          src={kit.coverImage}
                          alt={kit.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0B2358] leading-snug">
                        {kit.title}
                      </h3>
                      <p className="text-[11px] text-[#64748B] line-clamp-2 leading-relaxed">
                        {kit.pages} Pages • {kit.edition} • {kit.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-bold">
                          {idx === 0 ? (
                            <>
                              <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                              BESTSELLER
                            </>
                          ) : (
                            kit.category
                          )}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#334155] text-[10px] font-semibold">
                          {kit.medium} Medium
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedBookModal(kit)}
                      className="h-9 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-[#0B2358] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview Index</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(`Combo / Book: ${kit.title}`)}
                      className="h-9 px-3 rounded-lg bg-[#0B2358] hover:bg-[#174A9C] text-white text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      Order Combo / Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Individual Book Catalogue Section */}
        {catalogueBooks.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2358]">
              Individual Book Catalogue
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {catalogueBooks.map((book) => (
                <div
                  key={book.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-18 h-24 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-2xs">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B2358] group-hover:text-[#174A9C] transition-colors leading-snug">
                        {book.title}
                      </h3>
                      <p className="text-[11px] font-medium text-[#64748B]">
                        {book.edition} • {book.pages} Pages • {book.medium} Medium
                      </p>
                      {book.tamilTitle && (
                        <p className="text-[11px] font-serif text-[#26344D]/80 truncate">
                          {book.tamilTitle}
                        </p>
                      )}
                      <p className="text-[11px] text-[#64748B] line-clamp-2 leading-relaxed pt-0.5">
                        {book.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedBookModal(book)}
                      className="h-9 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-[#0B2358] text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      Preview Index
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(`Book: ${book.title}`)}
                      className="h-9 px-3 rounded-lg bg-[#0B2358] hover:bg-[#174A9C] text-white text-xs font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      Enquire / Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {filteredBooks.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center space-y-3 border border-slate-200">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-[#102A78]">No Books Found</h3>
            <p className="text-xs text-[#64748B]">
              Try adjusting your search keywords, medium, or category.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 px-4 py-2 rounded-lg bg-[#0B2358] text-white text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* Bottom Navy Publication Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-[#0B2358] via-[#102A78] to-[#0B2358] text-white px-6 py-8 sm:px-10 sm:py-9 border-t-2 border-amber-400 shadow-md text-center space-y-4">
          <div className="space-y-1 max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Get Your Books Delivered to Your Doorstep or Collect From Nearest Branch
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90">
              Available across TAF IAS Academy branches and official publication dispatch desks across Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={OFFICIAL_CONTACT.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Order via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry('Aamu Publication Complete Book Set')}
              className="px-5 py-2.5 rounded-lg bg-[#FFDE59] hover:bg-amber-300 text-[#0B2358] font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Reserve Book Set
            </button>

            <a
              href={`tel:${OFFICIAL_CONTACT.phones.primary}`}
              className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/25 inline-flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Publication Desk: {OFFICIAL_CONTACT.phones.primary}</span>
            </a>
          </div>
        </section>
      </div>

      {/* Book Index Modal */}
      {selectedBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative border border-[#E5EAF2] text-left shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedBookModal(null)}
              aria-label="Close book index modal"
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider">
                {selectedBookModal.publisher}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#102A78]">
                {selectedBookModal.title}
              </h3>
              {selectedBookModal.tamilTitle && (
                <p className="text-sm font-serif text-[#26344D]/80">
                  {selectedBookModal.tamilTitle}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="font-serif text-lg font-bold text-[#102A78]">
                Topics &amp; Chapters Covered:
              </h4>
              <ul className="space-y-2 text-xs text-[#26344D]">
                {selectedBookModal.topicsCovered.map((topic, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 bg-[#F4F7FC] p-3 rounded-xl border border-[#E5EAF2]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#102A78] shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-serif text-base font-bold text-[#102A78]">
                Book Features:
              </h4>
              <ul className="space-y-1.5 text-xs text-[#64748B]">
                {selectedBookModal.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#102A78]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={OFFICIAL_CONTACT.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors text-center shadow-xs"
              >
                Inquire on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSelectedBookModal(null);
                  onOpenEnquiry(`Book: ${selectedBookModal.title}`);
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
              >
                Order / Reserve at Branch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};