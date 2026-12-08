import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  ArrowRight,
  Star,
  ShieldCheck,
  MapPin,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface LeaderboardAchiever {
  id: string;
  rankBadge: string;
  rankNumber: string;
  name: string;
  post: string;
  exam: string;
  campus: string;
  score: string;
  scoreLabel: string;
  photoUrl: string;
  starsCount: number;
  rightCapBg: string;
  batch: string;
}

export const RankShowcaseSection: React.FC = () => {
  const leaderboardData: LeaderboardAchiever[] = [
    {
      id: 'rank-1',
      rankBadge: '1st Rank',
      rankNumber: '1st',
      name: 'R. Vigneshwaran',
      post: 'Sub-Inspector of Police (Taluk)',
      exam: 'TNSURB SI',
      campus: 'Thanjavur Residential Hostel',
      score: '300',
      scoreLabel: 'Score',
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      starsCount: 3,
      rightCapBg: 'bg-[#102A78]',
      batch: 'Batch 2022',
    },
    {
      id: 'rank-2',
      rankBadge: '2nd Rank',
      rankNumber: '2nd',
      name: 'K. Saravanakumar',
      post: 'Junior Assistant (Commercial Tax)',
      exam: 'TNPSC Group 4',
      campus: 'Madurai Branch Center',
      score: '294',
      scoreLabel: 'Score',
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      starsCount: 3,
      rightCapBg: 'bg-[#174A9C]',
      batch: 'Batch 2023',
    },
    {
      id: 'rank-3',
      rankBadge: '3rd Rank',
      rankNumber: '3rd',
      name: 'S. Karthikeyan',
      post: 'Deputy Collector (Civil Services)',
      exam: 'TNPSC Group 1',
      campus: 'Tenkasi Residential Campus',
      score: '288',
      scoreLabel: 'Score',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      starsCount: 2,
      rightCapBg: 'bg-[#0284C7]',
      batch: 'Batch 2023',
    },
    {
      id: 'rank-4',
      rankBadge: '4th Rank',
      rankNumber: '4th',
      name: 'P. Priya Dharshini',
      post: 'Sub-Registrar Grade II',
      exam: 'TNPSC Group 2',
      campus: 'Tirunelveli Branch Center',
      score: '278',
      scoreLabel: 'Score',
      photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      starsCount: 2,
      rightCapBg: 'bg-[#0D9488]',
      batch: 'Batch 2022',
    },
    {
      id: 'rank-5',
      rankBadge: '5th Rank',
      rankNumber: '5th',
      name: 'M. Deepa Lakshmi',
      post: 'Deputy Superintendent of Police (DSP)',
      exam: 'TNPSC Group 1',
      campus: 'Madurai Center',
      score: '270',
      scoreLabel: 'Score',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      starsCount: 2,
      rightCapBg: 'bg-[#059669]',
      batch: 'Batch 2023',
    },
  ];

  const AUTO_ADVANCE_MS = 6500;
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const [selectedId, setSelectedId] = useState<string>(leaderboardData[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const currentIndex = Math.max(
    0,
    leaderboardData.findIndex((a) => a.id === selectedId)
  );
  const featured = leaderboardData[currentIndex] || leaderboardData[0];
  const prevAchiever =
    leaderboardData[(currentIndex - 1 + leaderboardData.length) % leaderboardData.length];
  const nextAchiever =
    leaderboardData[(currentIndex + 1) % leaderboardData.length];

  useEffect(() => {
    if (!isInView || isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSelectedId((prevId) => {
        const idx = leaderboardData.findIndex((a) => a.id === prevId);
        const nextIdx = (idx + 1) % leaderboardData.length;
        return leaderboardData[nextIdx].id;
      });
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isInView, isPaused, prefersReducedMotion, selectedId]);

  const rankMedalStyle = (rankNumber: string) => {
    if (rankNumber === '1st') return 'bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] text-[#92400E] border-[#F59E0B]/40';
    if (rankNumber === '2nd') return 'bg-gradient-to-br from-slate-100 to-slate-200 text-[#1E293B] border-slate-300';
    if (rankNumber === '3rd') return 'bg-gradient-to-br from-orange-50 to-amber-100 text-[#9A3412] border-orange-300/60';
    return 'bg-[#F0F5FD] text-[#102A78] border-[#174A9C]/15';
  };

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-white via-[#F8FAFD] to-white text-[#26344D] py-14 sm:py-18 px-4 sm:px-8 lg:px-12 border-b border-[#E5EAF2] relative overflow-hidden"
    >
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-100/45 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-[1360px] mx-auto space-y-8 sm:space-y-10">
        
        {/* Section Header: Styled like Reference */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#174A9C]">
              <Award className="w-4 h-4 text-[#E31B23]" />
              <span>Statewide Hall of Fame</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#102A78] tracking-tight uppercase">
              Top State Rank Leaderboard
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium">
              Tamil Nadu's Highest State Rank Holders & Government Officers Engineered by TAF IAS Academy.
            </p>
          </div>

          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          >
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#102A78] to-[#174A9C] hover:from-[#174A9C] hover:to-[#102A78] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_10px_24px_-8px_rgba(16,42,120,0.45)] hover:shadow-[0_14px_28px_-8px_rgba(16,42,120,0.55)] shrink-0 cursor-pointer group"
            >
              <span>Full Rank List</span>
              <ArrowRight className="w-4 h-4 text-[#FFDE59] group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ----------------- LEADERBOARD LAYOUT (Centered Top Champion Stage + Compact Bottom 5-Card Selector) ----------------- */}
        <div
          className="space-y-8 pt-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          
          {/* TOP STAGE: Left Previous Ranker + Center Featured TAF Profile Card + Right Next Ranker */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center max-w-[1260px] mx-auto">
            
            {/* LEFT FLANK: Previous Ranker Preview Card (Fills left negative space) */}
            <div className="hidden lg:flex lg:col-span-3 justify-end">
              <AnimatePresence mode="wait">
                <motion.button
                  key={`prev-${prevAchiever.id}`}
                  type="button"
                  onClick={() => setSelectedId(prevAchiever.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5, x: -3, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden w-full max-w-[270px] bg-gradient-to-b from-[#F4F8FF] via-white to-white rounded-2xl p-5 border border-[#D4E0F2] hover:border-[#174A9C]/50 shadow-[0_12px_30px_-14px_rgba(16,42,120,0.16)] hover:shadow-[0_18px_38px_-12px_rgba(16,42,120,0.24)] text-center flex flex-col items-center gap-3 cursor-pointer group transition-colors opacity-90 hover:opacity-100"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#102A78] via-[#174A9C] to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="w-full flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    <span className="inline-flex items-center gap-1 text-[#174A9C] group-hover:-translate-x-1 transition-transform">
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-black ${rankMedalStyle(prevAchiever.rankNumber)}`}>
                      {prevAchiever.rankBadge}
                    </span>
                  </div>

                  <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-b from-blue-100 to-white border-2 border-[#174A9C]/20 shadow-md overflow-hidden">
                    <img
                      src={prevAchiever.photoUrl}
                      alt={prevAchiever.name}
                      className="w-full h-full object-cover object-top rounded-full group-hover:scale-108 transition-transform duration-300"
                    />
                  </div>

                  <div className="space-y-0.5 w-full">
                    <h4 className="font-serif text-sm font-bold text-[#102A78] truncate">
                      {prevAchiever.name}
                    </h4>
                    <p className="text-[11px] text-[#64748B] font-medium truncate">
                      {prevAchiever.post}
                    </p>
                  </div>

                  <div className="w-full pt-2.5 border-t border-[#E5EAF2] flex items-center justify-between text-[11px]">
                    <span className="font-mono font-semibold text-[#64748B]">{prevAchiever.exam}</span>
                    <span className="font-black text-[#102A78] bg-[#EFF5FF] px-2 py-0.5 rounded-md tabular-nums">
                      {prevAchiever.score} pts
                    </span>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* TOP CENTER: Featured TAF Profile Spotlight Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="w-full max-w-[440px] bg-white rounded-3xl shadow-[0_26px_60px_-18px_rgba(16,42,120,0.28)] border border-[#D4E0F2] relative flex flex-col items-center justify-between text-center group overflow-visible">
                
                {/* Top Protruding Tab ("1st Rank" / Selected Rank) */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`badge-${featured.id}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.92 }}
                      transition={{ duration: 0.22 }}
                      className="px-6 py-1.5 rounded-full bg-gradient-to-r from-[#102A78] via-[#174A9C] to-[#102A78] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_8px_20px_-4px_rgba(16,42,120,0.5)] border-2 border-white flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <Crown className="w-3.5 h-3.5 text-[#FFDE59]" />
                      <span>{featured.rankBadge}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* ROYAL NAVY HEADER BANNER (Overlap Stage for Portrait) */}
                <div className="relative w-full h-[126px] rounded-t-3xl bg-gradient-to-br from-[#0A1A44] via-[#102A78] to-[#174A9C] overflow-hidden px-5 pt-5">
                  {/* Top TAF Tricolor Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r from-[#E31B23] via-[#E6B422] to-[#38BDF8]"
                  />

                  {/* Subtle Radial Gold Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-36 bg-[#E6B422]/20 rounded-full blur-2xl"
                  />

                  {/* Subtle Light Sheen Sweep on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />

                  {/* Top-Left TAF IAS Academy Crest Pill + Top-Right Exam Pill */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="bg-white/95 px-2.5 py-1 rounded-lg shadow-xs flex items-center">
                      <img
                        src="/images/taf-logo.png"
                        alt="TAF IAS Academy"
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/15 backdrop-blur-xs text-[#FFDE59] border border-[#FFDE59]/35">
                      {featured.exam}
                    </span>
                  </div>
                </div>

                {/* Subtle TAF Shield & Torch Crest Watermark in Lower Body */}
                <svg
                  viewBox="0 0 80 86"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-28 right-5 w-24 h-24 text-[#102A78] opacity-[0.045]"
                >
                  <path
                    d="M40 2 L74 15 L74 51 C74 70 40 81 40 81 C40 81 6 70 6 51 L6 15 Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M40 8 L68 19 L68 49 C68 65 40 74 40 74 C40 74 12 65 12 49 L12 19 Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <path d="M38 57 L42 57 L44 38 L36 38 Z" fill="currentColor" />
                  <path d="M40 19 C44 25 46 29 43 32 C41 34 39 34 37 32 C34 29 36 25 40 19 Z" fill="currentColor" />
                  <path
                    d="M23 45 C21 38 23 29 29 23 M23 45 C21 52 25 59 31 64"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M57 45 C59 38 57 29 51 23 M57 45 C59 52 55 59 49 64"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={featured.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 w-full flex flex-col items-center justify-between flex-1 px-6 sm:px-7 pb-6 -mt-16"
                  >
                    {/* Overlapping Circular Avatar with Pulsing Halo & Rotating Gold Laurel Ring */}
                    <div className="relative mb-3.5 flex items-center justify-center">
                      <motion.div
                        aria-hidden="true"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scale: [1, 1.07, 1], opacity: [0.35, 0.65, 0.35] }
                        }
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -inset-3 rounded-full bg-[#E6B422]/25 blur-md pointer-events-none"
                      />
                      <motion.div
                        aria-hidden="true"
                        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                        className="absolute -inset-2.5 rounded-full border-2 border-dashed border-[#E6B422]/80 pointer-events-none"
                      />
                      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1.5 bg-gradient-to-b from-white via-[#DBEAFE] to-[#FEF3C7] shadow-[0_14px_32px_-8px_rgba(16,42,120,0.35)] border-[3px] border-white overflow-hidden mx-auto">
                        <img
                          src={featured.photoUrl}
                          alt={featured.name}
                          className="w-full h-full object-cover object-top rounded-full transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* 3 Gold Stars + Batch */}
                    <div className="flex items-center justify-center gap-2 mb-2.5">
                      <div className="flex items-center gap-1 text-[#E6B422]">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0, rotate: -15 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ delay: i * 0.07, duration: 0.28, ease: 'backOut' }}
                          >
                            <Star
                              className={`w-5 h-5 ${
                                i < featured.starsCount
                                  ? 'fill-[#E6B422] text-[#E6B422] drop-shadow-[0_2px_4px_rgba(230,180,34,0.4)]'
                                  : 'text-slate-300 fill-slate-200'
                              }`}
                            />
                          </motion.div>
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-[#92400E] border border-amber-200/80">
                        {featured.batch}
                      </span>
                    </div>

                    {/* Achiever Name & Designation */}
                    <div className="space-y-1.5 mb-5">
                      <h3 className="font-serif text-xl sm:text-2xl font-black text-[#102A78] tracking-tight">
                        {featured.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-[#475569] flex items-center justify-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#E31B23] shrink-0" />
                        <span>{featured.post}</span>
                      </p>
                      <p className="text-[11px] font-semibold text-[#174A9C] flex items-center justify-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#174A9C] shrink-0" />
                        <span>{featured.campus}</span>
                      </p>
                    </div>

                    {/* Bottom Royal Navy & Gold Score Pedestal */}
                    <div className="relative overflow-hidden w-full bg-gradient-to-r from-[#0B1E48] via-[#102A78] to-[#174A9C] rounded-2xl p-4 border border-[#174A9C] shadow-[0_12px_26px_-10px_rgba(16,42,120,0.45)] text-white">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#E31B23] via-[#E6B422] to-[#38BDF8]"
                      />
                      <div className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-none tabular-nums">
                        {featured.score}
                      </div>
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFDE59] mt-1.5">
                        Points / {featured.scoreLabel}
                      </div>

                      {/* Auto-Advance Progress Indicator */}
                      {isInView && !prefersReducedMotion && !isPaused && (
                        <motion.span
                          key={`progress-${featured.id}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-[#FFDE59] via-[#E6B422] to-[#E31B23]"
                        />
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>
            </motion.div>

            {/* RIGHT FLANK: Next Ranker Preview Card (Fills right negative space) */}
            <div className="hidden lg:flex lg:col-span-3 justify-start">
              <AnimatePresence mode="wait">
                <motion.button
                  key={`next-${nextAchiever.id}`}
                  type="button"
                  onClick={() => setSelectedId(nextAchiever.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: 16 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5, x: 3, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden w-full max-w-[270px] bg-gradient-to-b from-[#F4F8FF] via-white to-white rounded-2xl p-5 border border-[#D4E0F2] hover:border-[#174A9C]/50 shadow-[0_12px_30px_-14px_rgba(16,42,120,0.16)] hover:shadow-[0_18px_38px_-12px_rgba(16,42,120,0.24)] text-center flex flex-col items-center gap-3 cursor-pointer group transition-colors opacity-90 hover:opacity-100"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-l from-[#102A78] via-[#174A9C] to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="w-full flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-black ${rankMedalStyle(nextAchiever.rankNumber)}`}>
                      {nextAchiever.rankBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#174A9C] group-hover:translate-x-1 transition-transform">
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-b from-blue-100 to-white border-2 border-[#174A9C]/20 shadow-md overflow-hidden">
                    <img
                      src={nextAchiever.photoUrl}
                      alt={nextAchiever.name}
                      className="w-full h-full object-cover object-top rounded-full group-hover:scale-108 transition-transform duration-300"
                    />
                  </div>

                  <div className="space-y-0.5 w-full">
                    <h4 className="font-serif text-sm font-bold text-[#102A78] truncate">
                      {nextAchiever.name}
                    </h4>
                    <p className="text-[11px] text-[#64748B] font-medium truncate">
                      {nextAchiever.post}
                    </p>
                  </div>

                  <div className="w-full pt-2.5 border-t border-[#E5EAF2] flex items-center justify-between text-[11px]">
                    <span className="font-mono font-semibold text-[#64748B]">{nextAchiever.exam}</span>
                    <span className="font-black text-[#102A78] bg-[#EFF5FF] px-2 py-0.5 rounded-md tabular-nums">
                      {nextAchiever.score} pts
                    </span>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>

          </div>

          {/* BOTTOM: Compact Reduced-Width Row of 5 Rank Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 max-w-[1260px] mx-auto">
            {leaderboardData.map((item, idx) => {
              const isSelected = item.id === selectedId;

              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  onClick={() => setSelectedId(item.id)}
                  className={`relative rounded-2xl border transition-all duration-200 flex flex-col justify-between p-3.5 cursor-pointer group select-none ${
                    isSelected
                      ? 'border-transparent bg-gradient-to-b from-[#EFF5FF] via-white to-white shadow-[0_14px_30px_-10px_rgba(16,42,120,0.24)]'
                      : 'bg-white border-[#E5EAF2] shadow-xs hover:border-[#174A9C]/40 hover:bg-[#F8FAFD] hover:shadow-md'
                  }`}
                >
                  {/* Animated Shared Active Border Highlight */}
                  {isSelected && (
                    <motion.span
                      layoutId="leaderboard-active-ring"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#174A9C] ring-4 ring-[#174A9C]/10"
                    />
                  )}

                  {/* Top Row: Rank Medal + Score Badge */}
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-sans text-xs font-black px-2.5 py-1 rounded-full border shadow-2xs transition-transform duration-200 group-hover:scale-105 ${rankMedalStyle(
                        item.rankNumber
                      )}`}
                    >
                      {item.rankNumber}
                    </span>

                    <div
                      className={`relative overflow-hidden ${item.rightCapBg} text-white px-2.5 py-1 rounded-lg text-center shadow-xs flex items-center gap-1.5`}
                    >
                      <span className="text-[9px] font-bold uppercase tracking-wider opacity-85">
                        Score
                      </span>
                      <span className="text-xs font-black tabular-nums">
                        {item.score}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Avatar + Name + Post */}
                  <div className="relative z-10 flex items-center gap-2.5 text-left min-w-0 mb-2.5">
                    <div
                      className={`w-11 h-11 rounded-full border-2 shadow-sm overflow-hidden shrink-0 bg-slate-100 transition-all duration-200 ${
                        isSelected
                          ? 'border-[#174A9C] ring-2 ring-[#174A9C]/20'
                          : 'border-white group-hover:border-[#174A9C]/40'
                      }`}
                    >
                      <img
                        src={item.photoUrl}
                        alt={item.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-serif text-sm font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors truncate">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-[#64748B] font-medium truncate">
                        {item.post}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Row: Stars + Batch */}
                  <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[#E5EAF2]/80">
                    <div className="flex items-center gap-0.5 text-[#E6B422]">
                      {[...Array(3)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < item.starsCount
                              ? 'fill-[#E6B422] text-[#E6B422]'
                              : 'text-slate-200 fill-slate-100'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#64748B] font-mono font-semibold">
                      {item.batch}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
