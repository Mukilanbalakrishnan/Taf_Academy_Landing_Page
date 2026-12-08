import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ModernDropdown } from '@/components/common/ResponsiveCategoryFilter';
import { ACHIEVERS, ACHIEVEMENTS_SUMMARY } from '@/data/achievements';
import {
  Award,
  Star,
  ShieldCheck,
  MapPin,
  GraduationCap,
  Filter,
  Search,
  Trophy,
} from 'lucide-react';

/** Laurel Wreath SVG Crest for each State Rank Row */
const RankLaurelCrest: React.FC<{ rank: string; isTopTier: boolean }> = ({ rank, isTopTier }) => {
  const shortRank = rank.replace(/State\s*Rank\s*/i, '').trim();
  const displayNum = /^\d+$/.test(shortRank) ? shortRank.padStart(2, '0') : shortRank;
  const isNumeric = /^\d+$/.test(shortRank);
  const strokeColor = isTopTier ? '#D97706' : '#64748B';
  const fillLight = isTopTier ? '#FDE68A' : '#CBD5E1';

  return (
    <div className="relative w-24 h-20 flex items-center justify-center shrink-0 select-none">
      <svg viewBox="0 0 110 90" fill="none" className="w-full h-full" aria-hidden="true">
        {/* Left Laurel Branch */}
        <path
          d="M32 72 C16 62, 12 40, 24 20"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[
          'M22 62 C14 58, 13 52, 20 53',
          'M18 51 C10 46, 11 39, 18 41',
          'M18 39 C11 33, 14 26, 20 29',
          'M22 28 C17 21, 22 15, 26 20',
        ].map((d, i) => (
          <path key={i} d={d} fill={fillLight} stroke={strokeColor} strokeWidth="1.2" />
        ))}
        {/* Right Laurel Branch */}
        <path
          d="M78 72 C94 62, 98 40, 86 20"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[
          'M88 62 C96 58, 97 52, 90 53',
          'M92 51 C100 46, 99 39, 92 41',
          'M92 39 C99 33, 96 26, 90 29',
          'M88 28 C93 21, 88 15, 84 20',
        ].map((d, i) => (
          <path key={i} d={d} fill={fillLight} stroke={strokeColor} strokeWidth="1.2" />
        ))}
        {/* Bottom Ribbon */}
        <path
          d="M36 73 Q55 80 74 73 L70 81 Q55 86 40 81 Z"
          fill={isTopTier ? '#F59E0B' : '#94A3B8'}
          opacity="0.85"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center pb-1 text-center">
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] leading-none">
          {isNumeric ? 'State' : 'Merit'}
        </span>
        <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] leading-tight">
          Rank
        </span>
        <span
          className={`font-serif font-black leading-none mt-0.5 ${
            isNumeric ? 'text-xl sm:text-2xl text-[#102A78]' : 'text-[10px] text-[#102A78] max-w-[52px] truncate'
          }`}
        >
          {displayNum}
        </span>
      </div>
    </div>
  );
};

export const Achievements: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState<string>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchName, setSearchName] = useState<string>('');
  const prefersReducedMotion = useReducedMotion();

  const quickTabs = [
    { id: 'ALL', label: 'All', type: 'all' as const },
    { id: 'TNPSC Group 1', label: 'TNPSC Group 1', type: 'exam' as const },
    { id: 'TNPSC Group 2', label: 'TNPSC Group 2', type: 'exam' as const },
    { id: 'TNPSC Group 4', label: 'TNPSC Group 4', type: 'exam' as const },
    { id: 'TNSURB SI', label: 'TNSURB SI', type: 'exam' as const },
    { id: 'State Rank 1-10', label: 'State Rank 01-10', type: 'category' as const },
  ];

  const isQuickTabActive = (tab: (typeof quickTabs)[number]) => {
    if (tab.type === 'all') return selectedExam === 'ALL' && selectedCategory === 'ALL';
    if (tab.type === 'exam') return selectedExam === tab.id;
    return selectedCategory === tab.id;
  };

  const handleQuickTabClick = (tab: (typeof quickTabs)[number]) => {
    if (tab.type === 'all') {
      setSelectedExam('ALL');
      setSelectedCategory('ALL');
    } else if (tab.type === 'exam') {
      setSelectedExam(tab.id);
      setSelectedCategory('ALL');
    } else {
      setSelectedExam('ALL');
      setSelectedCategory(tab.id);
    }
  };

  const filteredAchievers = ACHIEVERS.filter((a) => {
    const matchExam = selectedExam === 'ALL' || a.exam === selectedExam;
    const matchYear = selectedYear === 'ALL' || a.selectionYear.toString() === selectedYear;
    const matchCategory = selectedCategory === 'ALL' || a.category === selectedCategory;
    const matchName = a.name.toLowerCase().includes(searchName.toLowerCase()) ||
                      a.postAllocated.toLowerCase().includes(searchName.toLowerCase()) ||
                      a.branchStudied.toLowerCase().includes(searchName.toLowerCase());
    return matchExam && matchYear && matchCategory && matchName;
  });

  return (
    <div className="w-full bg-white">
      {/* Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] via-[#F4F7FC] to-white text-[#26344D] py-14 sm:py-16 lg:min-h-[340px] flex items-center px-4 sm:px-6 border-b border-[#E5EAF2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%] lg:w-[64%] [mask-image:linear-gradient(to_right,transparent_0%,black_35%,black_100%)] select-none"
        >
          <img
            src="/images/achievements-banner.jpg"
            alt=""
            decoding="sync"
            className="w-full h-full object-contain object-right opacity-100"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FC]/92 via-[#F4F7FC]/70 to-transparent md:hidden"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto space-y-4 text-left">
          <Breadcrumb
            items={[{ label: 'Achievements & Rank List' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102A78] text-white text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <Award className="w-3.5 h-3.5 text-[#FFDE59]" />
            <span>Statewide Hall of Fame</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
            Official Rank List &{' '}
            <span className="text-[#174A9C]">Achievers Showcase</span>
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Honouring 16,000+ candidates who transformed their aspirations into appointment orders across TNPSC, Uniform Services, UPSC, and Central departments.
          </p>
          <div className="w-28 h-[3px] rounded-full bg-gradient-to-r from-[#E6B422] via-[#E6B422]/60 to-transparent" />
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        
        {/* Unified 4-Column Metrics Bar */}
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] overflow-hidden">
          {/* 3px Segmented Top Accent Strip */}
          <div className="grid grid-cols-4 h-[3px]" aria-hidden="true">
            <span className="bg-[#0B2358]" />
            <span className="bg-[#A62626]" />
            <span className="bg-[#D97706]" />
            <span className="bg-[#334155]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-5 sm:p-6 text-left flex flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] pt-1">
                  Total Selections
                </span>
                <span className="w-8 h-8 rounded-full bg-blue-50 text-[#0B2358] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </span>
              </div>
              <div className="font-serif text-3xl font-extrabold text-[#102A78] mt-1">
                {ACHIEVEMENTS_SUMMARY.totalSelections}
              </div>
              <p className="text-[11px] text-[#64748B] mt-1">Government Officers Since 2009</p>
            </div>

            <div className="p-5 sm:p-6 text-left flex flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] pt-1">
                  TNPSC & Police SI
                </span>
                <span className="w-8 h-8 rounded-full bg-red-50 text-[#A62626] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
              <div className="font-serif text-3xl font-extrabold text-[#102A78] mt-1">
                {ACHIEVEMENTS_SUMMARY.tnpscSIsCombined}
              </div>
              <p className="text-[11px] text-[#64748B] mt-1">State Administrative & Uniform Cadre</p>
            </div>

            <div className="p-5 sm:p-6 text-left flex flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] pt-1">
                  Top State Ranks
                </span>
                <span className="w-8 h-8 rounded-full bg-amber-50 text-[#D97706] flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4" />
                </span>
              </div>
              <div className="font-serif text-3xl font-extrabold text-[#102A78] mt-1">
                {ACHIEVEMENTS_SUMMARY.topRankHolders}
              </div>
              <p className="text-[11px] text-[#64748B] mt-1">Ranks 1 to 50 Across Tamil Nadu</p>
            </div>

            <div className="p-5 sm:p-6 text-left flex flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] pt-1">
                  Pedagogical Legacy
                </span>
                <span className="w-8 h-8 rounded-full bg-slate-100 text-[#334155] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </span>
              </div>
              <div className="font-serif text-3xl font-extrabold text-[#102A78] mt-1">
                15+ Years
              </div>
              <p className="text-[11px] text-[#64748B] mt-1">Founded in Tenkasi (August 2009)</p>
            </div>
          </div>
        </div>

        {/* Aligned Filter Rank Holders Toolbar */}
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.12)] p-6 space-y-5 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-[#102A78] flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#102A78]" />
              <span>Filter Rank Holders</span>
            </h2>
            <span className="inline-flex items-center self-start sm:self-auto bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1 rounded-full">
              Showing {filteredAchievers.length} Featured Achievers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* Search */}
            <div>
              <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1.5">
                Search By Name or Post
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="e.g. Karthikeyan / Deputy Collector"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 text-xs rounded-xl border border-slate-200 bg-white focus:border-[#0B2358] focus:ring-2 focus:ring-[#0B2358]/10 outline-none text-[#26344D] transition-all"
                />
              </div>
            </div>

            {/* Exam Select */}
            <div>
              <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1.5">
                Examination
              </label>
              <ModernDropdown
                options={[
                  { id: 'ALL', label: 'All Examinations' },
                  { id: 'TNPSC Group 1', label: 'TNPSC Group 1' },
                  { id: 'TNPSC Group 2', label: 'TNPSC Group 2 / 2A' },
                  { id: 'TNPSC Group 4', label: 'TNPSC Group 4 & VAO' },
                  { id: 'TNSURB SI', label: 'TNSURB Police SI' },
                  { id: 'TNSURB PC', label: 'TNSURB Police Constable' },
                  { id: 'UPSC Civil Services', label: 'UPSC Civil Services' },
                  { id: 'RRB / Banking', label: 'RRB & Banking' },
                ]}
                value={selectedExam}
                onChange={setSelectedExam}
                ariaLabel="Filter by examination"
                compact
              />
            </div>

            {/* Year Select */}
            <div>
              <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1.5">
                Selection Year
              </label>
              <ModernDropdown
                options={[
                  { id: 'ALL', label: 'All Batches' },
                  { id: '2024', label: 'Batch 2024' },
                  { id: '2023', label: 'Batch 2023' },
                  { id: '2022', label: 'Batch 2022' },
                  { id: '2021', label: 'Batch 2021' },
                ]}
                value={selectedYear}
                onChange={setSelectedYear}
                ariaLabel="Filter by selection year"
                compact
              />
            </div>

            {/* Category Select */}
            <div>
              <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1.5">
                Rank Category
              </label>
              <ModernDropdown
                options={[
                  { id: 'ALL', label: 'All Rank Tiers' },
                  { id: 'State Rank 1-10', label: 'State Rank 1 – 10' },
                  { id: 'Top 50', label: 'Top 50 Ranks' },
                  { id: 'Distinguished Selection', label: 'Distinguished Selections' },
                ]}
                value={selectedCategory}
                onChange={setSelectedCategory}
                ariaLabel="Filter by rank category"
                compact
              />
            </div>
          </div>
        </div>

        {/* Quick Exam & Rank Filter Pill Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {quickTabs.map((tab) => {
            const active = isQuickTabActive(tab);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleQuickTabClick(tab)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#102A78] text-white border-[#102A78] shadow-[0_6px_16px_-6px_rgba(16,42,120,0.45)]'
                    : 'bg-white text-[#26344D] border-slate-200 hover:border-[#174A9C]/40 hover:bg-[#F4F7FC] hover:text-[#102A78]'
                }`}
              >
                {tab.type === 'all' && <Trophy className="w-3.5 h-3.5 text-[#FFDE59]" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Honor-Roll Achievers List */}
        {filteredAchievers.length > 0 && (
          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_12px_36px_-16px_rgba(15,23,42,0.12)] overflow-hidden">
            <div className="divide-y divide-slate-200/80">
              {filteredAchievers.map((achiever, idx) => {
                const isTopTier =
                  achiever.category === 'State Rank 1-10' ||
                  /State Rank\s*[1-5]\b/i.test(achiever.rank);

                return (
                  <motion.div
                    key={achiever.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="p-5 sm:p-6 hover:bg-[#F8FAFD] transition-colors duration-200 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-7 text-left group"
                  >
                    {/* Left Group: Laurel Rank Crest + Portrait + Name/Post/Center */}
                    <div className="flex items-center gap-4 sm:gap-5 lg:w-[42%] shrink-0">
                      <RankLaurelCrest rank={achiever.rank} isTopTier={isTopTier} />

                      <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden bg-[#F4F7FC] border border-slate-200/80 shadow-xs shrink-0">
                        <img
                          src={achiever.photoUrl}
                          alt={achiever.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors truncate">
                          {achiever.name}
                        </h3>
                        <div className="text-xs font-bold text-[#E31B23] flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                          <span className="line-clamp-1">{achiever.postAllocated}</span>
                        </div>
                        <div className="text-xs text-[#64748B] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#174A9C] shrink-0" />
                          <span className="truncate">{achiever.branchStudied}</span>
                        </div>
                      </div>
                    </div>

                    {/* Middle: Quote / Testimonial Snippet */}
                    <div className="flex-1 lg:border-l lg:border-slate-200/80 lg:pl-6 flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl leading-none text-[#102A78]/25 select-none -mt-1 shrink-0"
                      >
                        &ldquo;
                      </span>
                      <p className="text-xs sm:text-sm text-[#26344D] italic leading-relaxed">
                        {achiever.testimonialSnippet
                          ? `"${achiever.testimonialSnippet}"`
                          : `"Selected through dedicated preparation and mentorship at ${achiever.branchStudied}."`}
                      </p>
                    </div>

                    {/* Right: Exam Pill + Batch */}
                    <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-2 lg:w-36 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EFF5FF] text-[#102A78] border border-[#DCE5F2] text-xs font-bold whitespace-nowrap">
                        {achiever.exam}
                      </span>
                      <span className="text-xs font-bold text-[#102A78] border-b-2 border-[#174A9C] pb-0.5 whitespace-nowrap">
                        Batch {achiever.selectionYear}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Navy Accent Footer Strip */}
            <div className="bg-gradient-to-r from-[#0B1E48] via-[#102A78] to-[#174A9C] text-white text-center py-3 px-4 text-xs font-semibold tracking-wide">
              TAF IAS Academy &ndash; A Legacy of Success
            </div>
          </div>
        )}

        {filteredAchievers.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-gray-200">
            <Award className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-navy-950">No Achievers Found</h3>
            <p className="text-xs text-gray-500">Try adjusting your filters or search keywords.</p>
          </div>
        )}

      </div>
    </div>
  );
};
