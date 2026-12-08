import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ACADEMY_EVENTS, AcademyEvent } from '@/data/events';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';

interface EventVisualConfig {
  bgGradient: string;
  blobColor: string;
  pillBg: string;
  pillText: string;
  auraColor: string;
}

const EVENT_CONFIGS: Record<string, EventVisualConfig> = {
  '18th-year-celebration': {
    bgGradient: 'from-blue-50/90 via-sky-100/60 to-indigo-50/80',
    blobColor: 'bg-blue-400/20',
    pillBg: 'bg-blue-600/10 text-blue-800 border-blue-200/60',
    pillText: 'Historic Milestone',
    auraColor: 'from-blue-200/40 via-sky-200/20 to-transparent',
  },
  'state-achievers-felicitation': {
    bgGradient: 'from-amber-50/90 via-yellow-100/60 to-orange-50/80',
    blobColor: 'bg-amber-400/20',
    pillBg: 'bg-amber-600/10 text-amber-900 border-amber-200/60',
    pillText: 'Annual Mega Event',
    auraColor: 'from-amber-200/40 via-yellow-200/20 to-transparent',
  },
  'tnusrb-stars-parade': {
    bgGradient: 'from-emerald-50/90 via-teal-100/60 to-cyan-50/80',
    blobColor: 'bg-emerald-400/20',
    pillBg: 'bg-emerald-600/10 text-emerald-900 border-emerald-200/60',
    pillText: 'Uniform Service Honour',
    auraColor: 'from-emerald-200/40 via-teal-200/20 to-transparent',
  },
  'civil-services-orientation': {
    bgGradient: 'from-purple-50/90 via-violet-100/60 to-fuchsia-50/80',
    blobColor: 'bg-purple-400/20',
    pillBg: 'bg-purple-600/10 text-purple-900 border-purple-200/60',
    pillText: 'Statewide Guidance',
    auraColor: 'from-purple-200/40 via-violet-200/20 to-transparent',
  },
  'alumni-conclave': {
    bgGradient: 'from-rose-50/90 via-pink-100/60 to-orange-50/80',
    blobColor: 'bg-rose-400/20',
    pillBg: 'bg-rose-600/10 text-rose-900 border-rose-200/60',
    pillText: 'Officer Mentorship',
    auraColor: 'from-rose-200/40 via-pink-200/20 to-transparent',
  },
  'samacheer-syllabus-workshop': {
    bgGradient: 'from-teal-50/90 via-cyan-100/60 to-emerald-50/80',
    blobColor: 'bg-teal-400/20',
    pillBg: 'bg-teal-600/10 text-teal-900 border-teal-200/60',
    pillText: 'Academic Blueprint',
    auraColor: 'from-teal-200/40 via-cyan-200/20 to-transparent',
  },
};

export const EventsPreviewSection: React.FC = () => {
  const AUTO_ADVANCE_MS = 5500;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Expanded event dataset matching reference cards
  const allEvents: (AcademyEvent & { visualConfig: EventVisualConfig })[] = [
    {
      ...ACADEMY_EVENTS[0],
      visualConfig: EVENT_CONFIGS['18th-year-celebration'],
    },
    {
      ...ACADEMY_EVENTS[1],
      visualConfig: EVENT_CONFIGS['state-achievers-felicitation'],
    },
    {
      ...ACADEMY_EVENTS[2],
      visualConfig: EVENT_CONFIGS['tnusrb-stars-parade'],
    },
    {
      ...ACADEMY_EVENTS[3],
      visualConfig: EVENT_CONFIGS['civil-services-orientation'],
    },
    {
      id: 'alumni-conclave',
      title: 'Bureaucrats & Alumni Mentorship Conclave',
      category: 'Functions',
      badge: 'Alumni Network',
      dateLabel: 'Annual Alumni Gathering',
      location: 'Madurai & Chennai Convention Centers',
      summary: 'Serving IAS, IPS, DSP and Sub-Collector alumni return to mentor current batch aspirants.',
      description: 'An elite congregation of our successful alumni serving in state and central cadres.',
      coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
      gallery: [],
      highlights: ['Mentorship by serving officers', 'Panel on public administration'],
      visualConfig: EVENT_CONFIGS['alumni-conclave'],
    },
    {
      id: 'samacheer-syllabus-workshop',
      title: 'Samacheer Kalvi Mastery & Book-Back Blueprint',
      category: 'Institutional Seminars',
      badge: 'Academic Excellence',
      dateLabel: 'Special Subject Workshop',
      location: 'Statewide Regional Hubs',
      summary: 'Comprehensive line-by-line strategy session decoding TN State Board school textbooks for maximum marks.',
      description: 'Faculty masterclasses guiding students through core syllabus topics.',
      coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=80',
      gallery: [],
      highlights: ['Textbook analysis', 'Question pattern decoding'],
      visualConfig: EVENT_CONFIGS['samacheer-syllabus-workshop'],
    },
  ];

  const categories = ['All', 'Functions', 'Achiever Program', 'Institutional Seminars'];

  // Display 5 flagship events when 'All' is selected for perfect 5-card arch
  const filteredEvents =
    selectedCategory === 'All'
      ? allEvents.slice(0, 5)
      : allEvents.filter((evt) => evt.category === selectedCategory);

  const total = filteredEvents.length;
  const safeActiveIndex = total > 0 ? activeIndex % total : 0;

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Auto-advance after comfortable reading time when section is in view
  useEffect(() => {
    if (!isInView || isPaused || prefersReducedMotion || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isInView, isPaused, prefersReducedMotion, total, safeActiveIndex]);

  // Compute signed circular offset from activeIndex (-2, -1, 0, +1, +2)
  const getDepthOffset = (index: number) => {
    if (total <= 1) return 0;
    let diff = index - safeActiveIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getDepthTransform = (offset: number) => {
    const abs = Math.abs(offset);
    if (abs === 0) {
      return { x: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 30 };
    }
    const isDesktop = viewportWidth >= 1024;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
    const step1 = isDesktop ? 285 : isTablet ? 205 : 42;
    const step2 = isDesktop ? 495 : isTablet ? 345 : 70;

    if (abs === 1) {
      return {
        x: offset * step1,
        scale: isDesktop ? 0.85 : isTablet ? 0.84 : 0.88,
        rotateY: offset * -14,
        opacity: isDesktop || isTablet ? 0.9 : 0.45,
        zIndex: 20,
      };
    }
    if (abs === 2) {
      return {
        x: (offset > 0 ? 1 : -1) * step2,
        scale: isDesktop ? 0.72 : 0.7,
        rotateY: offset * -22,
        opacity: isDesktop ? 0.62 : isTablet ? 0.4 : 0,
        zIndex: 10,
      };
    }
    return {
      x: offset * 240,
      scale: 0.6,
      rotateY: 0,
      opacity: 0,
      zIndex: 0,
    };
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#FAF9F6] pt-14 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E5EAF2] select-none relative overflow-hidden"
      id="academy-events"
    >
      {/* ----------------- ORGANIC BACKGROUND SHAPE BLOBS (Matching Reference) ----------------- */}
      
      {/* Left Huge Royal Blue Organic Disc (Matching Blue Circle in Reference) */}
      <div className="absolute -left-28 sm:-left-36 top-1/4 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] rounded-full bg-[#3B82F6]/25 pointer-events-none z-0 blur-xl" />

      {/* Top-Right Vibrant Lime / Emerald Blob (Matching Green Blob in Reference) */}
      <div className="absolute -top-16 -right-20 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-[#22C55E]/20 pointer-events-none z-0 blur-2xl" />

      {/* Bottom-Right Soft Rose / Coral Curve (Matching Pink Curve in Reference) */}
      <div className="absolute -bottom-16 right-1/4 w-[320px] sm:w-[400px] h-[200px] rounded-t-full bg-[#F43F5E]/15 pointer-events-none z-0 blur-2xl" />

      <div className="w-full max-w-[1520px] mx-auto space-y-6 sm:space-y-8 relative z-10">
        
        {/* Section Header: Clean & Editorial */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#174A9C]">
              <Calendar className="w-4 h-4 text-[#E31B23]" />
              <span>Campus Life & Conclaves</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#102A78] tracking-tight">
              Academy Events & Felicitations
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium">
              Historic convocations, officer gold medal ceremonies, and grassroots guidance summits across Tamil Nadu.
            </p>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer group"
          >
            <span>View All Events</span>
            <ArrowRight className="w-4 h-4 text-[#FFDE59] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* ----------------- TOP TOOLBAR: CATEGORY FILTER & NAVIGATION ARROWS ----------------- */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 py-3 border-y border-[#E2E8F0]/70">
          
          {/* Category Filter (Dropdown on Mobile, Pill Row on Desktop) */}
          <ResponsiveCategoryFilter
            options={categories.map((cat) => ({ id: cat, label: cat }))}
            value={selectedCategory}
            onChange={(val) => {
              setSelectedCategory(val);
              setActiveIndex(0);
            }}
            ariaLabel="Filter academy events"
            variant="soft"
          />

          {/* Carousel Navigation (< > Arrows + Slide Counter) */}
          <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
            <span className="text-xs font-bold text-[#102A78] px-2 tabular-nums">
              {safeActiveIndex + 1} / {total}
            </span>
            <motion.button
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={handlePrev}
              disabled={total <= 1}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 bg-white hover:bg-[#102A78] text-[#102A78] hover:text-white flex items-center justify-center shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-40"
              title="Previous Events"
              aria-label="Previous Events"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              onClick={handleNext}
              disabled={total <= 1}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 bg-white hover:bg-[#102A78] text-[#102A78] hover:text-white flex items-center justify-center shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-40"
              title="Next Events"
              aria-label="Next Events"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* ----------------- 3D DEPTH CAROUSEL STAGE (Centered Large Active Card + Flanking Depth Cards) ----------------- */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(e) => {
            setIsPaused(true);
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            setIsPaused(false);
            if (touchStartX.current === null) return;
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (diff > 45) handleNext();
            else if (diff < -45) handlePrev();
            touchStartX.current = null;
          }}
          className="relative w-full h-[490px] sm:h-[520px] flex items-center justify-center [perspective:1200px] overflow-visible pt-2"
        >
          {/* Floating Left Previous Button */}
          {total > 1 && (
            <motion.button
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={handlePrev}
              aria-label="Previous Event"
              className="hidden sm:flex absolute left-1 md:left-4 lg:left-6 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-[#102A78] text-[#102A78] hover:text-white border border-[#DCE5F2] shadow-lg items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
          )}

          {/* Depth Cards */}
          {filteredEvents.map((evt, index) => {
            const config = evt.visualConfig;
            const offset = getDepthOffset(index);
            const depth = getDepthTransform(offset);
            const isCenter = offset === 0;

            return (
              <motion.div
                key={evt.id}
                initial={false}
                animate={{
                  x: depth.x,
                  scale: depth.scale,
                  rotateY: prefersReducedMotion ? 0 : depth.rotateY,
                  opacity: depth.opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{ zIndex: depth.zIndex }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                className={`absolute w-[305px] sm:w-[375px] md:w-[410px] lg:w-[430px] h-[460px] sm:h-[485px] rounded-[2.2rem] bg-white p-5 sm:p-6 border transition-[box-shadow,border-color] duration-300 flex flex-col justify-between overflow-hidden group ${
                  isCenter
                    ? 'border-[#174A9C]/25 shadow-[0_28px_64px_-18px_rgba(16,42,120,0.28)] ring-1 ring-[#174A9C]/10 cursor-default'
                    : 'border-black/5 shadow-xl cursor-pointer hover:border-[#174A9C]/35'
                }`}
              >
                {/* ----------------- TOP PREVIEW BOX (Pastel Gradient with Floating Pills & Glow) ----------------- */}
                <div
                  className={`w-full h-[210px] sm:h-[225px] rounded-2xl bg-gradient-to-br ${config.bgGradient} p-4 relative overflow-hidden flex flex-col justify-between border border-black/5`}
                >
                  {/* Subtle Ambient Aura */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-tr ${config.auraColor} pointer-events-none`}
                  />

                  {/* Top Floating Tags Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[#102A78] border border-white/60 shadow-2xs">
                      {evt.category}
                    </span>

                    <div className="flex items-center gap-1 text-[10px] font-semibold text-[#64748B] bg-white/85 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/50">
                      <MapPin className="w-3 h-3 text-[#174A9C] shrink-0" />
                      <span className="truncate max-w-[110px]">
                        {evt.location.split(',')[0].split('&')[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Center Content: Realistic Image with Soft Glass Frame */}
                  <div className="relative z-10 my-auto flex items-center justify-center">
                    <div className="w-full h-28 sm:h-32 rounded-xl overflow-hidden shadow-md relative group-hover:scale-[1.03] transition-transform duration-300">
                      <img
                        src={evt.coverImage}
                        alt={evt.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 text-[10px] font-bold text-white tracking-wide truncate pr-2">
                        {evt.dateLabel}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Highlight Tag */}
                  <div className="relative z-10 flex justify-end">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border shadow-2xs ${config.pillBg}`}
                    >
                      {config.pillText}
                    </span>
                  </div>
                </div>

                {/* ----------------- BOTTOM EDITORIAL TYPOGRAPHY ----------------- */}
                <div className="flex-1 flex flex-col justify-between pt-4">
                  <div className="space-y-1.5 text-left">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#102A78] leading-snug group-hover:text-[#174A9C] transition-colors line-clamp-2">
                      {evt.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-medium leading-relaxed line-clamp-2">
                      {evt.summary}
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <Link
                      to="/events"
                      className="text-xs font-bold text-[#102A78] group-hover:text-[#E31B23] inline-flex items-center gap-1.5 transition-colors group/link"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>

                    {!isCenter && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#174A9C]/70">
                        Click to focus
                      </span>
                    )}
                  </div>
                </div>

                {/* Auto-Advance Reading Progress Bar on Active Center Card */}
                {isCenter && isInView && !prefersReducedMotion && !isPaused && total > 1 && (
                  <motion.span
                    key={`event-progress-${evt.id}-${safeActiveIndex}`}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.5px] origin-left bg-gradient-to-r from-[#102A78] via-[#E6B422] to-[#E31B23]"
                  />
                )}
              </motion.div>
            );
          })}

          {/* Floating Right Next Button */}
          {total > 1 && (
            <motion.button
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              onClick={handleNext}
              aria-label="Next Event"
              className="hidden sm:flex absolute right-1 md:right-4 lg:right-6 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-[#102A78] text-[#102A78] hover:text-white border border-[#DCE5F2] shadow-lg items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          )}
        </div>

        {/* Bottom Indicator Dots */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-2 pt-1">
            {filteredEvents.map((evt, idx) => {
              const isActive = idx === safeActiveIndex;
              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${evt.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#102A78]'
                      : 'w-2 bg-[#CBD5E1] hover:bg-[#174A9C]/60'
                  }`}
                />
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
