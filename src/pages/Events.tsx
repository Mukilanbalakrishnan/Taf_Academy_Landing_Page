  // import React, { useState } from 'react';
  // import { motion, useReducedMotion } from 'framer-motion';
  // import { Breadcrumb } from '@/components/common/Breadcrumb';
  // import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
  // import { ACADEMY_EVENTS, AcademyEvent } from '@/data/events';
  // import {
  //   Calendar,
  //   MapPin,
  //   Image as ImageIcon,
  //   CheckCircle2,
  //   X,
  //   ArrowRight,
  //   ChevronUp,
  //   ChevronDown,
  // } from 'lucide-react';

  // export const Events: React.FC = () => {
  //   const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'Functions' | 'Achiever Program' | 'Institutional Seminars'>('ALL');
  //   const [selectedGalleryEvent, setSelectedGalleryEvent] = useState<AcademyEvent | null>(null);
  //   const [activeThumbs, setActiveThumbs] = useState<Record<string, string>>({});
  //   const prefersReducedMotion = useReducedMotion();

  //   const filteredEvents = ACADEMY_EVENTS.filter((e) => {
  //     if (selectedCategory === 'ALL') return true;
  //     return e.category === selectedCategory;
  //   });

  //   return (
  //     <div className="w-full bg-[#F8FAFD]">
  //       {/* Banner */}
  //       <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] via-[#F4F7FC] to-[#F8FAFD] text-[#26344D] py-14 sm:py-16 lg:min-h-[340px] flex items-center px-4 sm:px-6 border-b border-[#E5EAF2]">
  //         <div
  //           aria-hidden="true"
  //           className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%] lg:w-[64%] banner-image-fade select-none"
  //         >
  //           <img
  //             src="/images/events-banner.jpg"
  //             alt=""
  //             decoding="sync"
  //             className="w-full h-full object-contain object-right opacity-100"
  //           />
  //         </div>
  //         <div
  //           aria-hidden="true"
  //           className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FC]/92 via-[#F4F7FC]/70 to-transparent md:hidden"
  //         />

  //         <div className="relative z-10 w-full max-w-7xl mx-auto space-y-4 text-left">
  //           <Breadcrumb
  //             items={[{ label: 'Events & Functions' }]}
  //           />
  //           <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
  //             <Calendar className="w-4 h-4 text-[#E31B23]" />
  //             <span>Academy Life & Institutional Conclaves</span>
  //           </div>
  //           <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
  //             Academy Functions & Achiever Programs
  //           </h1>
  //           <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
  //             Commemorating 18 years of institutional excellence, celebrating state rank-holders, and conducting statewide public civil service guidance summits.
  //           </p>
  //         </div>
  //       </section>

  //       {/* Main Content Area */}
  //       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">

  //         {/* Centered Category Filter */}
  //         <div className="flex justify-center">
  //           <ResponsiveCategoryFilter
  //             options={[
  //               { id: 'ALL', label: 'All Conclaves & Events' },
  //               { id: 'Functions', label: 'Institutional Functions & Celebrations' },
  //               { id: 'Achiever Program', label: 'Student Felicitation & Achiever Programs' },
  //               { id: 'Institutional Seminars', label: 'Statewide Guidance Seminars' },
  //             ]}
  //             value={selectedCategory}
  //             onChange={(val) => setSelectedCategory(val as any)}
  //             ariaLabel="Filter events category"
  //           />
  //         </div>

  //         {/* Numbered Editorial Events Showcase */}
  //         <div className="space-y-10">
  //           {filteredEvents.map((evt, index) => {
  //             const activeCover = activeThumbs[evt.id] || evt.coverImage;
  //             const allPhotos = [evt.coverImage, ...evt.gallery];
  //             const indexLabel = String(index + 1).padStart(2, '0');

  //             return (
  //               <motion.article
  //                 key={evt.id}
  //                 id={evt.category === 'Functions' ? 'functions' : 'achievers'}
  //                 initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
  //                 whileInView={{ opacity: 1, y: 0 }}
  //                 viewport={{ once: true, amount: 0.15 }}
  //                 transition={{
  //                   duration: 0.5,
  //                   delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.2),
  //                   ease: [0.22, 1, 0.36, 1],
  //                 }}
  //                 className="space-y-8 text-left group"
  //               >
  //                 {/* 12-Column Editorial Spread */}
  //                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

  //                   {/* Left Photo + Floating Vertical Thumbnail Dock (5 Cols) */}
  //                   <div className="lg:col-span-5 relative sm:pr-7">
  //                     <div
  //                       onClick={() => setSelectedGalleryEvent(evt)}
  //                       className="relative h-72 sm:h-80 rounded-3xl overflow-hidden bg-white shadow-[0_18px_40px_-16px_rgba(16,42,120,0.2)] border border-slate-200/70 cursor-pointer"
  //                     >
  //                       <img
  //                         src={activeCover}
  //                         alt={evt.title}
  //                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
  //                       />
  //                       <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
  //                         <span className="px-3 py-1 rounded-full bg-[#102A78]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
  //                           {evt.category}
  //                         </span>
  //                         {evt.badge && (
  //                           <span className="px-3 py-1 rounded-full bg-[#E6B422] text-[#102A78] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
  //                             {evt.badge}
  //                           </span>
  //                         )}
  //                       </div>
  //                     </div>

  //                     {/* Floating Vertical Glassmorphic Thumbnail Dock (Desktop/Tablet) */}
  //                     {evt.gallery.length > 0 && (
  //                       <div className="hidden sm:flex flex-col items-center gap-1.5 absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/85 backdrop-blur-md p-2 rounded-2xl shadow-[0_14px_34px_-10px_rgba(15,23,42,0.22)] border border-white">
  //                         <ChevronUp className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
  //                         {allPhotos.slice(0, 3).map((thumb, idx) => {
  //                           const isCurrent = activeCover === thumb;
  //                           return (
  //                             <button
  //                               key={idx}
  //                               type="button"
  //                               onClick={() =>
  //                                 setActiveThumbs((prev) => ({ ...prev, [evt.id]: thumb }))
  //                               }
  //                               className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
  //                                 isCurrent
  //                                   ? 'border-[#102A78] scale-105 shadow-sm'
  //                                   : 'border-white hover:border-[#174A9C]/60 opacity-85 hover:opacity-100'
  //                               }`}
  //                               title="Preview photo"
  //                             >
  //                               <img src={thumb} alt="Gallery thumbnail" className="w-full h-full object-cover" />
  //                             </button>
  //                           );
  //                         })}
  //                         <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
  //                       </div>
  //                     )}

  //                     {/* Mobile Horizontal Thumbnails Fallback */}
  //                     {evt.gallery.length > 0 && (
  //                       <div className="grid grid-cols-4 gap-2 mt-3 sm:hidden">
  //                         {evt.gallery.map((thumb, idx) => (
  //                           <button
  //                             key={idx}
  //                             type="button"
  //                             onClick={() => setSelectedGalleryEvent(evt)}
  //                             className="h-14 rounded-xl overflow-hidden border border-slate-200 hover:border-[#102A78] transition-colors cursor-pointer bg-white"
  //                           >
  //                             <img src={thumb} alt="Gallery thumbnail" className="w-full h-full object-cover" />
  //                           </button>
  //                         ))}
  //                       </div>
  //                     )}
  //                   </div>

  //                   {/* Right Event Narrative (7 Cols) */}
  //                   <div className="lg:col-span-7 space-y-4">
  //                     <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#102A78] font-bold uppercase tracking-wider">
  //                       <span>{evt.dateLabel}</span>
  //                       <span className="text-slate-400">•</span>
  //                       <div className="flex items-center gap-1 text-[#E31B23] font-semibold">
  //                         <MapPin className="w-3.5 h-3.5 shrink-0" />
  //                         <span>{evt.location}</span>
  //                       </div>
  //                     </div>

  //                     <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-tight">
  //                       {evt.title}
  //                     </h3>

  //                     <p className="text-sm text-[#26344D] leading-relaxed">
  //                       {evt.description}
  //                     </p>

  //                     {evt.chiefGuestsOrHost && (
  //                       <div className="bg-white p-3.5 rounded-r-xl border border-slate-200/80 border-l-4 border-l-[#E31B23] text-xs text-[#26344D] shadow-2xs">
  //                         <strong className="text-[#102A78]">Presided By / Special Guests:</strong> {evt.chiefGuestsOrHost}
  //                       </div>
  //                     )}

  //                     {/* Conclave Highlights */}
  //                     <div className="space-y-2 pt-1">
  //                       <span className="text-[11px] font-bold text-[#102A78] uppercase tracking-wider">
  //                         Conclave Highlights:
  //                       </span>
  //                       <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#64748B]">
  //                         {evt.highlights.map((h) => (
  //                           <li key={h} className="flex items-start gap-2">
  //                             <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
  //                             <span>{h}</span>
  //                           </li>
  //                         ))}
  //                       </ul>
  //                     </div>

  //                     <div className="pt-2">
  //                       <button
  //                         type="button"
  //                         onClick={() => setSelectedGalleryEvent(evt)}
  //                         className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs group/btn"
  //                       >
  //                         <ImageIcon className="w-4 h-4" />
  //                         <span>View Event Gallery ({evt.gallery.length + 1} Photos)</span>
  //                         <ArrowRight className="w-3.5 h-3.5 text-[#FFDE59] group-hover/btn:translate-x-1 transition-transform" />
  //                       </button>
  //                     </div>
  //                   </div>
  //                 </div>

  //                 {/* Numbered Divider Row (01, 02, 03...) */}
  //                 <div className="flex items-center gap-6 pt-2">
  //                   <span className="font-serif text-4xl sm:text-5xl font-black text-slate-300/90 leading-none select-none tabular-nums">
  //                     {indexLabel}
  //                   </span>
  //                   <div className="h-px flex-1 bg-slate-200/90" />
  //                 </div>
  //               </motion.article>
  //             );
  //           })}
  //         </div>

  //       </div>

  //       {/* Gallery Modal */}
  //       {selectedGalleryEvent && (
  //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
  //           <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative border border-[#E5EAF2] shadow-2xl">
  //             <button
  //               onClick={() => setSelectedGalleryEvent(null)}
  //               className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors"
  //             >
  //               <X className="w-5 h-5" />
  //             </button>

  //             <div className="text-left space-y-1">
  //               <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider">
  //                 {selectedGalleryEvent.category} Photo Gallery
  //               </span>
  //               <h3 className="font-serif text-2xl font-bold text-[#102A78]">
  //                 {selectedGalleryEvent.title}
  //               </h3>
  //               <p className="text-xs text-[#64748B]">
  //                 {selectedGalleryEvent.location}
  //               </p>
  //             </div>

  //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
  //               <div className="sm:col-span-2 h-72 rounded-2xl overflow-hidden bg-[#F4F7FC]">
  //                 <img
  //                   src={selectedGalleryEvent.coverImage}
  //                   alt={selectedGalleryEvent.title}
  //                   className="w-full h-full object-cover"
  //                 />
  //               </div>
  //               {selectedGalleryEvent.gallery.map((img, i) => (
  //                 <div key={i} className="h-52 rounded-2xl overflow-hidden bg-[#F4F7FC]">
  //                   <img src={img} alt={`Event shot ${i + 1}`} className="w-full h-full object-cover" />
  //                 </div>
  //               ))}
  //             </div>

  //             <div className="pt-2 flex justify-end">
  //               <button
  //                 onClick={() => setSelectedGalleryEvent(null)}
  //                 className="px-6 py-2.5 rounded-xl bg-[#102A78] text-white text-xs font-bold uppercase tracking-wider"
  //               >
  //                 Close Gallery
  //               </button>
  //             </div>
  //           </div>
  //         </div>
  //       )}
  //     </div>
  //   );
  // };

  import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
import { ACADEMY_EVENTS, AcademyEvent } from '@/data/events';
import {
  Calendar,
  MapPin,
  Image as ImageIcon,
  CheckCircle2,
  X,
  ArrowRight,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

export const Events: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'Functions' | 'Achiever Program' | 'Institutional Seminars'>('ALL');
  const [selectedGalleryEvent, setSelectedGalleryEvent] = useState<AcademyEvent | null>(null);
  const [activeThumbs, setActiveThumbs] = useState<Record<string, string>>({});
  const [thumbOffsets, setThumbOffsets] = useState<Record<string, number>>({});
  const prefersReducedMotion = useReducedMotion();

  const filteredEvents = ACADEMY_EVENTS.filter((e) => {
    if (selectedCategory === 'ALL') return true;
    return e.category === selectedCategory;
  });

  const handleStepThumb = (evtId: string, photos: string[], direction: -1 | 1) => {
    if (photos.length === 0) return;
    const currentOffset = thumbOffsets[evtId] || 0;
    const nextOffset = (currentOffset + direction + photos.length) % photos.length;
    setThumbOffsets((prev) => ({ ...prev, [evtId]: nextOffset }));
    setActiveThumbs((prev) => ({ ...prev, [evtId]: photos[nextOffset] }));
  };

  return (
    <div className="w-full bg-[#F8FAFD]">
      {/* Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FC] via-[#F4F7FC] to-[#F8FAFD] text-[#26344D] py-14 sm:py-16 lg:min-h-[340px] flex items-center px-4 sm:px-6 border-b border-[#E5EAF2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%] lg:w-[64%] banner-image-fade select-none"
        >
          <img
            src="/images/events-banner.jpg"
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
            items={[{ label: 'Events & Functions' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <Calendar className="w-4 h-4 text-[#E31B23]" />
            <span>Academy Life & Institutional Conclaves</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
            Academy Functions & Achiever Programs
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Commemorating 18 years of institutional excellence, celebrating state rank-holders, and conducting statewide public civil service guidance summits.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">

        {/* Centered Category Filter */}
        <div className="flex justify-center">
          <ResponsiveCategoryFilter
            options={[
              { id: 'ALL', label: 'All Conclaves & Events' },
              { id: 'Functions', label: 'Institutional Functions & Celebrations' },
              { id: 'Achiever Program', label: 'Student Felicitation & Achiever Programs' },
              { id: 'Institutional Seminars', label: 'Statewide Guidance Seminars' },
            ]}
            value={selectedCategory}
            onChange={(val) => setSelectedCategory(val as any)}
            ariaLabel="Filter events category"
          />
        </div>

        {/* Numbered Editorial Events Showcase */}
        <div className="space-y-10">
          {filteredEvents.map((evt, index) => {
            const activeCover = activeThumbs[evt.id] || evt.coverImage;
            const allPhotos = [evt.coverImage, ...evt.gallery];
            const offset = thumbOffsets[evt.id] || 0;
            const visibleThumbs = allPhotos.map((_, i) => allPhotos[(offset + i) % allPhotos.length]).slice(0, 3);
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={evt.id}
                id={evt.category === 'Functions' ? 'functions' : 'achievers'}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-8 text-left group"
              >
                {/* 12-Column Editorial Spread */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

                  {/* Left Photo + Floating Vertical Thumbnail Dock (5 Cols) */}
                  <div className="lg:col-span-5 relative sm:pr-7">
                    <div
                      onClick={() => setSelectedGalleryEvent(evt)}
                      className="relative h-72 sm:h-80 rounded-3xl overflow-hidden bg-white shadow-[0_18px_40px_-16px_rgba(16,42,120,0.2)] border border-slate-200/70 cursor-pointer"
                    >
                      <img
                        src={activeCover}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#102A78]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
                          {evt.category}
                        </span>
                        {evt.badge && (
                          <span className="px-3 py-1 rounded-full bg-[#E6B422] text-[#102A78] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                            {evt.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Floating Vertical Glassmorphic Thumbnail Dock (Desktop/Tablet) */}
                    {evt.gallery.length > 0 && (
                      <div className="hidden sm:flex flex-col items-center gap-1.5 absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/85 backdrop-blur-md p-2 rounded-2xl shadow-[0_14px_34px_-10px_rgba(15,23,42,0.22)] border border-white">
                        <button
                          type="button"
                          onClick={() => handleStepThumb(evt.id, allPhotos, -1)}
                          className="p-0.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#102A78] transition-colors cursor-pointer"
                          aria-label="Previous event photo"
                          title="Previous photo"
                        >
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        {visibleThumbs.map((thumb, idx) => {
                          const isCurrent = activeCover === thumb;
                          return (
                            <button
                              key={`${thumb}-${idx}`}
                              type="button"
                              onClick={() =>
                                setActiveThumbs((prev) => ({ ...prev, [evt.id]: thumb }))
                              }
                              className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                                isCurrent
                                  ? 'border-[#102A78] scale-105 shadow-sm'
                                  : 'border-white hover:border-[#174A9C]/60 opacity-85 hover:opacity-100'
                              }`}
                              title="Preview photo"
                            >
                              <img src={thumb} alt="Gallery thumbnail" className="w-full h-full object-cover" />
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => handleStepThumb(evt.id, allPhotos, 1)}
                          className="p-0.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-[#102A78] transition-colors cursor-pointer"
                          aria-label="Next event photo"
                          title="Next photo"
                        >
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    {/* Mobile Horizontal Thumbnails Fallback */}
                    {evt.gallery.length > 0 && (
                      <div className="grid grid-cols-4 gap-2 mt-3 sm:hidden">
                        {evt.gallery.map((thumb, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedGalleryEvent(evt)}
                            className="h-14 rounded-xl overflow-hidden border border-slate-200 hover:border-[#102A78] transition-colors cursor-pointer bg-white"
                          >
                            <img src={thumb} alt="Gallery thumbnail" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Event Narrative (7 Cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#102A78] font-bold uppercase tracking-wider">
                      <span>{evt.dateLabel}</span>
                      <span className="text-slate-400">•</span>
                      <div className="flex items-center gap-1 text-[#E31B23] font-semibold">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{evt.location}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-tight">
                      {evt.title}
                    </h3>

                    <p className="text-sm text-[#26344D] leading-relaxed">
                      {evt.description}
                    </p>

                    {evt.chiefGuestsOrHost && (
                      <div className="bg-white p-3.5 rounded-r-xl border border-slate-200/80 border-l-4 border-l-[#E31B23] text-xs text-[#26344D] shadow-2xs">
                        <strong className="text-[#102A78]">Presided By / Special Guests:</strong> {evt.chiefGuestsOrHost}
                      </div>
                    )}

                    {/* Conclave Highlights */}
                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] font-bold text-[#102A78] uppercase tracking-wider">
                        Conclave Highlights:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#64748B]">
                        {evt.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedGalleryEvent(evt)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs group/btn"
                      >
                        <ImageIcon className="w-4 h-4" />
                        <span>View Event Gallery ({evt.gallery.length + 1} Photos)</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#FFDE59] group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Numbered Divider Row (01, 02, 03...) */}
                <div className="flex items-center gap-6 pt-2">
                  <span className="font-serif text-4xl sm:text-5xl font-black text-slate-300/90 leading-none select-none tabular-nums">
                    {indexLabel}
                  </span>
                  <div className="h-px flex-1 bg-slate-200/90" />
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>

      {/* Gallery Modal */}
      {selectedGalleryEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative border border-[#E5EAF2] shadow-2xl">
            <button
              onClick={() => setSelectedGalleryEvent(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-left space-y-1">
              <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider">
                {selectedGalleryEvent.category} Photo Gallery
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#102A78]">
                {selectedGalleryEvent.title}
              </h3>
              <p className="text-xs text-[#64748B]">
                {selectedGalleryEvent.location}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 h-72 rounded-2xl overflow-hidden bg-[#F4F7FC]">
                <img
                  src={selectedGalleryEvent.coverImage}
                  alt={selectedGalleryEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {selectedGalleryEvent.gallery.map((img, i) => (
                <div key={i} className="h-52 rounded-2xl overflow-hidden bg-[#F4F7FC]">
                  <img src={img} alt={`Event shot ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedGalleryEvent(null)}
                className="px-6 py-2.5 rounded-xl bg-[#102A78] text-white text-xs font-bold uppercase tracking-wider"
              >
                Close Gallery
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};