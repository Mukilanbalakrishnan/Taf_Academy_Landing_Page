import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MobileSliderControls } from '@/components/common/MobileSliderControls';
import {
  MapPin,
  Phone,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { BRANCHES, type Branch } from '@/data/branches';
import { getBranchBanner, getBranchSpecialty } from '@/data/branchBanners';

export const CentersPreviewSection: React.FC = () => {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isManualMode, setIsManualMode] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isHoveringCards, setIsHoveringCards] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isWheelScrolling, setIsWheelScrolling] = useState(false);
  const [isTrackFocused, setIsTrackFocused] = useState(false);
  const centersSliderRef = useRef<HTMLDivElement | null>(null);
  const marqueeViewportRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);
  const wheelTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const stopAutoGlide = () => {
    if (animationFrameRef.current === null) return;
    cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = null;
  };

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { rootMargin: '-80px 0px -20% 0px', threshold: 0.25 },
    );
    observer.observe(header);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (centersSliderRef.current) {
      centersSliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [page, searchQuery]);

  useEffect(() => {
    if (!isManualMode || searchQuery.trim() || isSearchFocused || isHoveringCards || isDragging || isTrackFocused) {
      return;
    }

    const resumeTimeout = setTimeout(() => setIsManualMode(false), 4000);
    return () => clearTimeout(resumeTimeout);
  }, [isManualMode, page, searchQuery, isSearchFocused, isHoveringCards, isDragging, isTrackFocused]);

  // Sort flagship priority branches first when search is empty
  const priorityOrder = [
    'tenkasi',
    'thanjavur',
    'salem',
    'madurai',
    'tiruchirappalli',
    'tirunelveli',
    'chennai',
    'coimbatore',
    'dindigul',
    'thoothukudi',
    'kanniyakumari',
    'erode',
    'vellore',
    'virudhunagar',
  ];

  const sortedBranches = [...BRANCHES].sort((a, b) => {
    const aIdx = priorityOrder.findIndex((p) => a.district.toLowerCase().includes(p));
    const bIdx = priorityOrder.findIndex((p) => b.district.toLowerCase().includes(p));
    if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
    if (aIdx !== -1) return -1;
    if (bIdx !== -1) return 1;
    return a.district.localeCompare(b.district);
  });

  const filtered = sortedBranches.filter((b) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      b.district.toLowerCase().includes(q) ||
      b.name.toLowerCase().includes(q) ||
      b.address.toLowerCase().includes(q)
    );
  });

  const pageSize = 4;
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const currentPage = Math.min(page, totalPages - 1);
  const visibleBranches = filtered.slice(currentPage * pageSize, currentPage * pageSize + pageSize);
  const marqueeBranches = sortedBranches;
  const isAutoMode = !isManualMode && searchQuery.trim().length === 0;
  const isGlideActive =
    isAutoMode &&
    isSectionInView &&
    !isSearchFocused &&
    !isHoveringCards &&
    !isDragging &&
    !isWheelScrolling &&
    !isTrackFocused &&
    !prefersReducedMotion;

  useEffect(() => {
    const viewport = marqueeViewportRef.current;
    if (!viewport || !isGlideActive) return;

    let previousTime = 0;
    const originalTrackWidth = viewport.scrollWidth / 2;
    const speed = Math.max(38, sortedBranches.length * 0.55);

    const moveTrack = (time: number) => {
      if (previousTime === 0) previousTime = time;
      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;
      viewport.scrollLeft += (elapsed / 1000) * speed;

      if (viewport.scrollLeft >= originalTrackWidth) {
        viewport.scrollLeft -= originalTrackWidth;
      }

      animationFrameRef.current = requestAnimationFrame(moveTrack);
    };

    animationFrameRef.current = requestAnimationFrame(moveTrack);
    return stopAutoGlide;
  }, [isGlideActive, sortedBranches.length]);

  const startCardDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof HTMLElement && event.target.closest('a, button')) return;

    stopAutoGlide();
    dragStartRef.current = {
      x: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const moveCardDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    event.currentTarget.scrollLeft =
      dragStartRef.current.scrollLeft - (event.clientX - dragStartRef.current.x);
  };

  const endCardDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const pauseForWheelScroll = () => {
    stopAutoGlide();
    setIsWheelScrolling(true);
    if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
    wheelTimeoutRef.current = setTimeout(() => setIsWheelScrolling(false), 900);
  };

  const prevPage = () => {
    stopAutoGlide();
    setIsManualMode(true);
    setPage((p) => (p > 0 ? p - 1 : totalPages - 1));
  };

  const nextPage = () => {
    stopAutoGlide();
    setIsManualMode(true);
    setPage((p) => (p + 1 < totalPages ? p + 1 : 0));
  };

  const renderBranchCard = (branch: Branch, isClone = false) => {
    const specialty = getBranchSpecialty(branch);

    return (
      <article className="group flex min-h-[318px] w-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-lg">
        <div className="relative h-36 w-full shrink-0 overflow-hidden bg-[#F4F7FC]">
          <img
            src={getBranchBanner(branch)}
            alt={`${branch.district} regional landmark illustration`}
            loading={isClone ? 'lazy' : 'eager'}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3 text-left">
            <div className="min-w-0">
              <h3 className="truncate font-serif text-lg font-bold tracking-tight text-[#0B2358]">
                {branch.district}
              </h3>
              <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#64748B]">{specialty}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Admissions Open
              </span>
            </div>
            <span
              role="img"
              aria-label="TAF IAS Academy crest"
              className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#C6A15B]/60"
            >
              <img src="/logo-crest.svg" alt="" className="h-10 w-40 max-w-none object-left" />
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
            <a
              href={`tel:${branch.phone}`}
              tabIndex={isClone ? -1 : undefined}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-bold text-[#0B2358] transition-colors hover:bg-[#EFF6FF]"
              title={branch.phone}
            >
              <Phone className="w-3 h-3 shrink-0" />
              <span className="tabular-nums">{branch.phone.slice(-6)}</span>
            </a>

            <a
              href={branch.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isClone ? -1 : undefined}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-bold text-[#0B2358] transition-colors hover:text-[#102A63]"
            >
              <span>Map ↗</span>
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F4F7FC] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      
      {/* Background Soft Accents */}
      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-80 w-80 rounded-full bg-[#EFF6FF]/70 blur-3xl" />

      <div className="w-full max-w-[1720px] mx-auto space-y-6 sm:space-y-8">
        
        {/* Section Header + Search Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 text-left"
        >
          <div ref={headerRef} className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B2358]">
              <MapPin className="w-4 h-4 text-[#0B2358]" />
              <span>Statewide Network</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#0B2358] tracking-tight">
              92 Regional Branch Centers
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium">
              Tamil Nadu's Largest Classroom & Residential Coaching Network across all 38 districts.
            </p>
          </div>

          {/* Right Controls: Live Search + Pagination + All Branches CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Real-Time Live Search */}
            <div className="relative w-full sm:w-72 lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search any district (e.g. Dindigul, Salem, Thanjavur, Erode, Vellore)..."
                value={searchQuery}
                onFocus={() => {
                  stopAutoGlide();
                  setIsSearchFocused(true);
                }}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  setPage(0);
                  setIsManualMode(val.trim().length > 0);
                }}
                className="w-full pl-9 pr-12 py-2.5 text-xs sm:text-sm rounded-full border border-[#E2E8F0] focus:border-[#0B2358] focus:ring-4 focus:ring-[#0B2358]/10 outline-none bg-[#F8FAFC] focus:bg-white transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setPage(0);
                    setIsManualMode(false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400 hover:text-[#102A78] px-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-2.5">
              {isManualMode && !searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setIsManualMode(false);
                    setPage(0);
                  }}
                  className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#EFF6FF] hover:bg-[#0B2358] text-[#0B2358] hover:text-white border border-[#DBEAFE] transition-colors cursor-pointer"
                  title="Resume infinite auto-glide"
                >
                  Auto-Glide
                </button>
              )}
              <div className="flex items-center gap-1.5 bg-[#F4F7FC] p-1 rounded-full border border-[#E2E8F0]">
                <motion.button
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={prevPage}
                  disabled={totalPages <= 1}
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#0B2358] text-[#0B2358] hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  title="Previous 4 Branches"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <span className="text-xs font-bold text-[#0B2358] px-2 select-none tabular-nums">
                  {currentPage + 1} / {totalPages}
                </span>
                <motion.button
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  onClick={nextPage}
                  disabled={totalPages <= 1}
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#0B2358] text-[#0B2358] hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  title="Next 4 Branches"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/centers"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B2358] hover:bg-[#102A63] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm shrink-0 cursor-pointer group"
                >
                  <span>All 92 Branches</span>
                  <ArrowRight className="w-4 h-4 text-[#FFDE59] group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {isAutoMode ? (
          <div
            ref={marqueeViewportRef}
            className="relative flex cursor-grab touch-pan-x select-none overflow-x-auto overflow-y-hidden py-2 active:cursor-grabbing scrollbar-none [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
            onPointerEnter={() => {
              stopAutoGlide();
              setIsHoveringCards(true);
            }}
            onPointerLeave={() => setIsHoveringCards(false)}
            onPointerDown={startCardDrag}
            onPointerMove={moveCardDrag}
            onPointerUp={endCardDrag}
            onPointerCancel={endCardDrag}
            onWheel={pauseForWheelScroll}
            onFocusCapture={() => {
              stopAutoGlide();
              setIsTrackFocused(true);
            }}
            onBlurCapture={() => setIsTrackFocused(false)}
            aria-label="Branch centers carousel"
          >
            <div className="flex w-max gap-5">
              {[...marqueeBranches, ...marqueeBranches].map((branch, idx) => {
                const isClone = idx >= marqueeBranches.length;

                return (
                  <div
                    key={`${branch.id}-${idx}`}
                    aria-hidden={isClone}
                    className="w-[284px] shrink-0 sm:w-[300px]"
                  >
                    {renderBranchCard(branch, isClone)}
                  </div>
                );
              })}
            </div>
          </div>
        ) : visibleBranches.length > 0 ? (
          <div className="space-y-3">
            <MobileSliderControls
              scrollRef={centersSliderRef}
              total={visibleBranches.length}
              label="Swipe district centers"
              hideAbove="sm"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={`page-${currentPage}-${searchQuery}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                ref={centersSliderRef}
                className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-none gap-0 sm:gap-6 pb-3 pt-1 sm:pb-0 scroll-smooth"
              >
                {visibleBranches.map((branch, idx) => (
                  <motion.div
                    key={branch.id}
                    onPointerEnter={() => setIsHoveringCards(true)}
                    onPointerLeave={() => setIsHoveringCards(false)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="w-full shrink-0 snap-center px-1 sm:w-auto sm:shrink sm:p-0"
                  >
                    {renderBranchCard(branch)}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm font-bold text-[#102A78]">
              No branches found matching "{searchQuery}".
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              Try searching by district name (e.g. Salem, Tenkasi, Dindigul, Thanjavur, Chennai, Madurai).
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
