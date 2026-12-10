// import React, { useRef } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   motion,
//   useMotionValue,
//   useSpring,
//   useReducedMotion,
// } from 'framer-motion';
// import { MobileSliderControls } from '@/components/common/MobileSliderControls';
// import {
//   TrendingUp,
//   Lightbulb,
//   Users2,
//   Building2,
//   Clock,
//   ArrowRight,
// } from 'lucide-react';

// interface NoteItem {
//   id: string;
//   title: string;
//   subtitle: string;
//   icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
//   bg: string;
//   iconColor: string;
//   iconBg: string;
//   desktopPos: string;
//   isDark: boolean;
//   zIndex: string;
//   isCenter?: boolean;
// }

// /**
//  * Physics-driven hanging lanyard card pivoting from the top pushpin.
//  * Uses an underdamped spring for smooth pendulum oscillation on hover/click,
//  * layered cleanly inside an ambient sway wrapper so animations never conflict.
//  */
// const LanyardCard: React.FC<{
//   note: NoteItem;
//   idx: number;
//   prefersReducedMotion: boolean | null;
// }> = ({ note, idx, prefersReducedMotion }) => {
//   const Icon = note.icon;
//   const cardRef = useRef<HTMLDivElement | null>(null);
//   const mobileTilt = idx % 2 === 0 ? '-rotate-[1.5deg] lg:rotate-0' : 'rotate-[1.5deg] lg:rotate-0';
//   const swayAngle = idx % 2 === 0 ? 1.25 : -1.25;
//   const swayDuration = 5.6 + idx * 0.55;

//   // Underdamped pendulum spring: smooth, weighty lanyard oscillation
//   const targetRotate = useMotionValue(0);
//   const springRotate = useSpring(targetRotate, {
//     stiffness: 170,
//     damping: 7.5,
//     mass: 1.05,
//   });

//   const givePendulumKick = (clientX?: number) => {
//     if (prefersReducedMotion || !cardRef.current) return;
//     const rect = cardRef.current.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;
//     // Push in the direction of entry (entering from left pushes card right, and vice versa)
//     const dir = clientX !== undefined ? (clientX < centerX ? 1 : -1) : idx % 2 === 0 ? 1 : -1;
//     targetRotate.set(dir * 7.5);
//     // Release back to 0 right after the impulse so the underdamped spring swings naturally
//     requestAnimationFrame(() => {
//       setTimeout(() => {
//         targetRotate.set(0);
//       }, 65);
//     });
//   };

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (prefersReducedMotion || !cardRef.current) return;
//     const rect = cardRef.current.getBoundingClientRect();
//     const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
//     targetRotate.set(relX * -4);
//   };

//   const handleMouseLeave = () => {
//     if (prefersReducedMotion) return;
//     targetRotate.set(0);
//   };

//   return (
//     <div
//       className={`lg:absolute ${note.desktopPos} ${note.zIndex} w-full lg:w-auto shrink-0 snap-center flex justify-center px-4 lg:p-0 hover:z-30`}
//     >
//       {/* Entrance Wrapper */}
//       <motion.div
//         initial={
//           prefersReducedMotion
//             ? false
//             : { opacity: 0, y: 26, rotate: idx % 2 === 0 ? -4 : 4, scale: 0.96 }
//         }
//         whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{
//           duration: 0.65,
//           delay: prefersReducedMotion ? 0 : idx * 0.08,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//         className="relative w-full max-w-[300px] sm:w-[290px] xl:w-[310px]"
//       >
//         {/* Anchored 3D Pushpin / Thumbtack (Stays fixed on the board as the lanyard pivot) */}
//         <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
//           <div className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 via-[#174A9C] to-[#0A1A44] shadow-md border-2 border-white ring-1 ring-black/20 flex items-center justify-center relative">
//             <div className="absolute top-0.5 left-1 w-1.5 h-1.5 rounded-full bg-white/95 blur-[0.4px]" />
//           </div>
//           <div className="w-3.5 h-1 bg-black/35 rounded-full blur-[1px] -mt-0.5" />
//         </div>

//         {/* Layer 1: Gentle Continuous Ambient Sway */}
//         <motion.div
//           style={{ transformOrigin: '50% -10px' }}
//           animate={
//             prefersReducedMotion
//               ? undefined
//               : { rotate: [-swayAngle, swayAngle, -swayAngle] }
//           }
//           transition={{
//             duration: swayDuration,
//             repeat: Infinity,
//             ease: 'easeInOut',
//             delay: idx * 0.4,
//           }}
//         >
//           {/* Layer 2: Interactive Underdamped Spring Lanyard Swing */}
//           <motion.div
//             ref={cardRef}
//             style={{
//               transformOrigin: '50% -10px',
//               rotate: prefersReducedMotion ? 0 : springRotate,
//             }}
//             onMouseEnter={(e) => givePendulumKick(e.clientX)}
//             onMouseMove={handleMouseMove}
//             onMouseLeave={handleMouseLeave}
//             onClick={(e) => givePendulumKick(e.clientX)}
//             whileHover={
//               prefersReducedMotion
//                 ? undefined
//                 : { scale: 1.03, transition: { duration: 0.25, ease: 'easeOut' } }
//             }
//             className={`relative w-full min-h-[195px] sm:min-h-[210px] rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl border border-black/5 flex flex-col items-center justify-center text-center space-y-2.5 cursor-pointer select-none will-change-transform group ${mobileTilt} ${note.bg} ${
//               note.isCenter ? 'ring-2 ring-[#174A9C]/20 shadow-2xl scale-[1.02]' : ''
//             }`}
//           >
//             {/* Card Icon */}
//             <div
//               className={`p-2.5 rounded-xl ${note.iconBg} ${note.iconColor} group-hover:scale-110 transition-transform duration-300`}
//             >
//               <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.2} />
//             </div>

//             {/* Card Title */}
//             <h3
//               className={`font-sans text-sm sm:text-base font-bold leading-snug px-1 ${
//                 note.isDark ? 'text-white' : 'text-[#102A78]'
//               }`}
//             >
//               {note.title}
//             </h3>

//             {/* Card Subtitle */}
//             <p
//               className={`text-xs leading-relaxed max-w-[250px] font-medium ${
//                 note.isDark ? 'text-blue-100/90' : 'text-[#64748B]'
//               }`}
//             >
//               {note.subtitle}
//             </p>
//           </motion.div>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// };

// export const WhyTafSection: React.FC = () => {
//   const notesSliderRef = useRef<HTMLDivElement | null>(null);
//   const prefersReducedMotion = useReducedMotion();
//   const notes: NoteItem[] = [
//     {
//       id: 'result-driven',
//       title: 'Result-Driven Strategies',
//       subtitle: '16,000+ Verified Selections Across TNPSC, Police & Central Services',
//       icon: TrendingUp,
//       bg: 'bg-[#102A78] text-white',
//       iconColor: 'text-[#FFDE59]',
//       iconBg: 'bg-white/10',
//       desktopPos: 'lg:top-2 lg:left-8 xl:left-16 lg:-rotate-[3.5deg]',
//       isDark: true,
//       zIndex: 'z-10',
//     },
//     {
//       id: 'customized-pedagogy',
//       title: 'Customized Solutions For Every Aspirant',
//       subtitle: 'Line-by-Line Samacheer Kalvi Guidebooks & Tailored Test Series',
//       icon: Lightbulb,
//       bg: 'bg-white text-[#102A78]',
//       iconColor: 'text-[#174A9C]',
//       iconBg: 'bg-blue-50',
//       desktopPos: 'lg:top-3 lg:right-6 xl:right-14 lg:rotate-[3.5deg]',
//       isDark: false,
//       zIndex: 'z-10',
//     },
//     {
//       id: 'dedicated-team',
//       title: 'Experienced & Dedicated Faculty',
//       subtitle: 'Mock Interview Boards Guided by Retired IAS, IPS & DSP Officers',
//       icon: Users2,
//       bg: 'bg-white text-[#102A78]',
//       iconColor: 'text-[#E31B23]',
//       iconBg: 'bg-red-50',
//       desktopPos: 'lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[0.5deg]',
//       isDark: false,
//       zIndex: 'z-20',
//       isCenter: true,
//     },
//     {
//       id: 'hometown-branches',
//       title: 'End-to-End Coaching & 92 Centers',
//       subtitle: 'Statewide Presence Across All 38 Districts • Zero Relocation Burden',
//       icon: Building2,
//       bg: 'bg-white text-[#102A78]',
//       iconColor: 'text-[#174A9C]',
//       iconBg: 'bg-blue-50',
//       desktopPos: 'lg:bottom-2 lg:left-12 xl:left-22 lg:-rotate-[2deg]',
//       isDark: false,
//       zIndex: 'z-10',
//     },
//     {
//       id: 'long-term-success',
//       title: 'Focus on Growth & Long-Term Success',
//       subtitle: 'Residential Campus Culture with 24/7 Libraries & Daily Ground Training',
//       icon: Clock,
//       bg: 'bg-[#102A78] text-white',
//       iconColor: 'text-[#FFDE59]',
//       iconBg: 'bg-white/10',
//       desktopPos: 'lg:bottom-1 lg:right-8 xl:right-18 lg:rotate-[4deg]',
//       isDark: true,
//       zIndex: 'z-10',
//     },
//   ];

//   return (
//     <section
//       className="bg-[#F8FAFD] pt-10 sm:pt-14 pb-0 px-4 sm:px-6 lg:px-8 border-b border-[#E5EAF2] select-none relative overflow-hidden"
//       id="why-taf"
//     >
//       {/* ----------------- ATTRACTIVE SIDE SHAPES (Reference Box 2 & Box 3) ----------------- */}
      
//       {/* Left Edge Big Decorative Light Blue Shape (Box 2) - Clearly visible with z-0 */}
//       <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 w-80 lg:w-[440px] h-80 lg:h-[440px] rounded-full bg-[#DCEAF8] pointer-events-none z-0 shadow-sm" />

//       {/* Right Edge Big Decorative Light Blue Shape (Box 3) - Clearly visible with z-0 */}
//       <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-80 lg:w-[420px] h-80 lg:h-[420px] rounded-full bg-[#DCEAF8] pointer-events-none z-0 shadow-sm" />

//       {/* Top-Right Soft Blue Corner Arc behind Paper Airplane */}
//       <div className="absolute top-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 rounded-bl-full bg-[#E5F1FC] pointer-events-none z-0" />

//       {/* ----------------- REALISTIC PHOTOGRAPHIC PLANT (Bottom-Left Corner) ----------------- */}
//       <div className="absolute bottom-0 left-0 w-24 sm:w-56 lg:w-68 pointer-events-none z-0 sm:z-10 select-none opacity-80 sm:opacity-100" aria-hidden="true">
//         <img
//           src="/images/plant-decor.png"
//           alt=""
//           className="w-full h-auto object-contain filter drop-shadow-lg select-none pointer-events-none -translate-x-2 translate-y-1"
//         />
//       </div>

//       {/* ----------------- REALISTIC PHOTOGRAPHIC PLANT (Top-Right Corner) ----------------- */}
//       <div className="absolute -top-4 -right-4 w-24 sm:w-56 lg:w-68 pointer-events-none z-0 sm:z-10 select-none rotate-180 opacity-80 sm:opacity-100" aria-hidden="true">
//         <img
//           src="/images/plant-decor.png"
//           alt=""
//           className="w-full h-auto object-contain filter drop-shadow-lg select-none pointer-events-none"
//         />
//       </div>

//       <div className="w-full max-w-[1360px] mx-auto text-center relative z-10">
        
//         {/* Brand Crest / Logo at Top Center (Matching Reference Top Logo) */}
//         <div className="flex flex-col items-center justify-center mb-2">
//           <img
//             src="/images/taf-logo.png"
//             alt="TAF IAS Academy"
//             className="h-9 sm:h-11 w-auto object-contain drop-shadow-sm"
//           />
//         </div>

//         {/* ----------------- HEADER: "5 REASONS TO CHOOSE US" (With Big Paper Airplane Box 1) ----------------- */}
//         <motion.div
//           initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//           className="relative inline-flex items-center justify-center gap-3 sm:gap-5 mb-6 sm:mb-8"
//         >
          
//           {/* Big Number "5" with dynamic speed accents */}
//           <div className="relative flex items-center justify-center">
//             {/* Speed marks */}
//             <div className="absolute -top-1 -left-4 sm:-left-5 text-[#174A9C] font-black text-lg select-none">
//               \\
//             </div>
//             <span className="font-sans text-6xl sm:text-7xl lg:text-8xl font-black text-[#174A9C] tracking-tighter leading-none">
//               5
//             </span>
//           </div>

//           {/* Heading Stack */}
//           <div className="text-left space-y-0.5">
//             <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-[#102A78] tracking-tight uppercase leading-none">
//               Reasons
//             </h2>
//             <div className="flex items-center gap-2">
//               <span className="text-xs sm:text-sm lg:text-base font-extrabold uppercase tracking-widest text-[#102A78]">
//                 To Choose Us
//               </span>
//               <div className="w-8 sm:w-14 h-0.5 bg-[#174A9C] rounded-full" />
//             </div>
//           </div>

//           {/* PROMINENT PAPER AIRPLANE WITH LOOP TRAIL (Box 1 in Reference) */}
//           <motion.div
//             animate={
//               prefersReducedMotion
//                 ? undefined
//                 : { y: [-3, 3, -3], rotate: [-1.5, 1.5, -1.5] }
//             }
//             transition={{
//               duration: 4.5,
//               repeat: Infinity,
//               ease: 'easeInOut',
//             }}
//             className="hidden md:block absolute -top-8 -right-32 lg:-right-40 pointer-events-none select-none"
//           >
//             <svg width="150" height="100" viewBox="0 0 150 100" fill="none">
//               {/* Looping Dotted Flight Trail */}
//               <motion.path
//                 d="M10 80 C 40 85, 65 70, 55 45 C 45 22, 28 32, 42 54 C 58 75, 95 70, 125 25"
//                 stroke="#0284C7"
//                 strokeWidth="2.2"
//                 strokeDasharray="5 5"
//                 opacity="0.85"
//                 animate={
//                   prefersReducedMotion
//                     ? undefined
//                     : { strokeDashoffset: [0, -20] }
//                 }
//                 transition={{
//                   duration: 2.4,
//                   repeat: Infinity,
//                   ease: 'linear',
//                 }}
//               />
//               {/* 3D Paper Airplane */}
//               <g transform="translate(118, 12) rotate(18)">
//                 {/* Upper Wing */}
//                 <polygon
//                   points="0,0 30,-7 16,16"
//                   fill="#0EA5E9"
//                 />
//                 {/* Center Fold Body */}
//                 <polygon
//                   points="0,0 30,-7 9,7"
//                   fill="#0284C7"
//                 />
//                 {/* Lower Wing */}
//                 <polygon
//                   points="0,0 9,7 5,16"
//                   fill="#0369A1"
//                 />
//                 {/* Bottom shading */}
//                 <polygon
//                   points="9,7 16,16 11,14"
//                   fill="#075985"
//                 />
//               </g>
//             </svg>
//           </motion.div>
//         </motion.div>

//         {/* ----------------- 5 PINNED STICKY NOTES (Mobile Horizontal Slider + Desktop Pinned Corkboard) ----------------- */}
//         <div className="space-y-3 mb-8">
//           <div className="max-w-md mx-auto">
//             <MobileSliderControls
//               scrollRef={notesSliderRef}
//               total={notes.length}
//               label="Swipe 5 reasons"
//               hideAbove="lg"
//             />
//           </div>

//           <div className="relative w-full max-w-[1180px] xl:max-w-[1240px] mx-auto lg:h-[530px] xl:h-[560px] flex items-center justify-center">
//             <div
//               ref={notesSliderRef}
//               className="flex lg:block overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none w-full gap-0 pt-6 pb-5 lg:pt-0 lg:pb-0 scroll-smooth"
//             >
//               {notes.map((note, idx) => (
//                 <LanyardCard
//                   key={note.id}
//                   note={note}
//                   idx={idx}
//                   prefersReducedMotion={prefersReducedMotion}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ----------------- BOTTOM CALL-TO-ACTION PILL ----------------- */}
//         <motion.div
//           initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
//           className="flex justify-center pb-14 sm:pb-16"
//         >
//           <motion.div
//             whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
//             whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
//           >
//             <Link
//               to="/contact"
//               className="px-8 sm:px-12 py-3.5 sm:py-4 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2.5 group cursor-pointer"
//             >
//               <span>Let's Create Strategies That Drive Real Growth.</span>
//               <ArrowRight className="w-4 h-4 text-[#FFDE59] group-hover:translate-x-1.5 transition-transform shrink-0" />
//             </Link>
//           </motion.div>
//         </motion.div>

//       </div>
//     </section>
//   );
// };


import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { MobileSliderControls } from '@/components/common/MobileSliderControls';
import {
  TrendingUp,
  Lightbulb,
  Users2,
  Building2,
  Clock,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileEdit,
  Award,
} from 'lucide-react';

interface NoteItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  bg: string;
  iconColor: string;
  iconBg: string;
  desktopPos: string;
  isDark: boolean;
  zIndex: string;
  isCenter?: boolean;
}

interface JourneyStep {
  step: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badgeBg: string;
  pinColor: string;
  isHighlight?: boolean;
}

/**
- Physics-driven hanging lanyard card pivoting from the top pushpin.
- Uses an underdamped spring for smooth pendulum oscillation on hover/click,
- layered cleanly inside an ambient sway wrapper so animations never conflict.
 */
const LanyardCard: React.FC<{
  note: NoteItem;
  idx: number;
  prefersReducedMotion: boolean | null;
}> = ({ note, idx, prefersReducedMotion }) => {
  const Icon = note.icon;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mobileTilt = idx % 2 === 0 ? '-rotate-[1.5deg] lg:rotate-0' : 'rotate-[1.5deg] lg:rotate-0';
  const swayAngle = idx % 2 === 0 ? 1.25 : -1.25;
  const swayDuration = 5.6 + idx * 0.55;

  // Underdamped pendulum spring: smooth, weighty lanyard oscillation
  const targetRotate = useMotionValue(0);
  const springRotate = useSpring(targetRotate, {
    stiffness: 170,
    damping: 7.5,
    mass: 1.05,
  });

  const givePendulumKick = (clientX?: number) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const dir = clientX !== undefined ? (clientX < centerX ? 1 : -1) : idx % 2 === 0 ? 1 : -1;
    targetRotate.set(dir * 7.5);
    requestAnimationFrame(() => {
      setTimeout(() => {
        targetRotate.set(0);
      }, 65);
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    targetRotate.set(relX * -4);
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion) return;
    targetRotate.set(0);
  };

  return (
    <div
      className={`lg:absolute ${note.desktopPos} ${note.zIndex} w-full lg:w-auto shrink-0 snap-center flex justify-center px-4 lg:p-0 hover:z-30`}
    >
      {/* Entrance Wrapper */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 26, rotate: idx % 2 === 0 ? -4 : 4, scale: 0.96 }
        }
        whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.65,
          delay: prefersReducedMotion ? 0 : idx * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full max-w-[300px] sm:w-[290px] xl:w-[310px]"
      >
        {/* Anchored 3D Pushpin / Thumbtack */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 via-[#174A9C] to-[#0A1A44] shadow-md border-2 border-white ring-1 ring-black/20 flex items-center justify-center relative">
            <div className="absolute top-0.5 left-1 w-1.5 h-1.5 rounded-full bg-white/95 blur-[0.4px]" />
          </div>
          <div className="w-3.5 h-1 bg-black/35 rounded-full blur-[1px] -mt-0.5" />
        </div>

        {/* Layer 1: Gentle Continuous Ambient Sway */}
        <motion.div
          style={{ transformOrigin: '50% -10px' }}
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-swayAngle, swayAngle, -swayAngle] }
          }
          transition={{
            duration: swayDuration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.4,
          }}
        >
          {/* Layer 2: Interactive Underdamped Spring Lanyard Swing */}
          <motion.div
            ref={cardRef}
            style={{
              transformOrigin: '50% -10px',
              rotate: prefersReducedMotion ? 0 : springRotate,
            }}
            onMouseEnter={(e) => givePendulumKick(e.clientX)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={(e) => givePendulumKick(e.clientX)}
            whileHover={
              prefersReducedMotion
                ? undefined
                : { scale: 1.03, transition: { duration: 0.25, ease: 'easeOut' } }
            }
            className={`relative w-full min-h-[195px] sm:min-h-[210px] rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl border border-black/5 flex flex-col items-center justify-center text-center space-y-2.5 cursor-pointer select-none will-change-transform group ${mobileTilt} ${note.bg} ${
              note.isCenter ? 'ring-2 ring-[#174A9C]/20 shadow-2xl scale-[1.02]' : ''
            }`}
          >
            {/* Card Icon */}
            <div
              className={`p-2.5 rounded-xl ${note.iconBg} ${note.iconColor} group-hover:scale-110 transition-transform duration-300`}
            >
              <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2.2} />
            </div>

            {/* Card Title */}
            <h3
              className={`font-sans text-sm sm:text-base font-bold leading-snug px-1 ${
                note.isDark ? 'text-white' : 'text-[#102A78]'
              }`}
            >
              {note.title}
            </h3>

            {/* Card Subtitle */}
            <p
              className={`text-xs leading-relaxed max-w-[250px] font-medium ${
                note.isDark ? 'text-blue-100/90' : 'text-[#64748B]'
              }`}
            >
              {note.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const WhyTafSection: React.FC = () => {
  const notesSliderRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const notes: NoteItem[] = [
    {
      id: 'result-driven',
      title: 'Result-Driven Strategies',
      subtitle: '16,000+ Verified Selections Across TNPSC, Police & Central Services',
      icon: TrendingUp,
      bg: 'bg-[#102A78] text-white',
      iconColor: 'text-[#FFDE59]',
      iconBg: 'bg-white/10',
      desktopPos: 'lg:top-2 lg:left-8 xl:left-16 lg:-rotate-[3.5deg]',
      isDark: true,
      zIndex: 'z-10',
    },
    {
      id: 'customized-pedagogy',
      title: 'Customized Solutions For Every Aspirant',
      subtitle: 'Line-by-Line Samacheer Kalvi Guidebooks & Tailored Test Series',
      icon: Lightbulb,
      bg: 'bg-white text-[#102A78]',
      iconColor: 'text-[#174A9C]',
      iconBg: 'bg-blue-50',
      desktopPos: 'lg:top-3 lg:right-6 xl:right-14 lg:rotate-[3.5deg]',
      isDark: false,
      zIndex: 'z-10',
    },
    {
      id: 'dedicated-team',
      title: 'Experienced & Dedicated Faculty',
      subtitle: 'Mock Interview Boards Guided by Retired IAS, IPS & DSP Officers',
      icon: Users2,
      bg: 'bg-white text-[#102A78]',
      iconColor: 'text-[#E31B23]',
      iconBg: 'bg-red-50',
      desktopPos: 'lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[0.5deg]',
      isDark: false,
      zIndex: 'z-20',
      isCenter: true,
    },
    {
      id: 'hometown-branches',
      title: 'End-to-End Coaching & 92 Centers',
      subtitle: 'Statewide Presence Across All 38 Districts • Zero Relocation Burden',
      icon: Building2,
      bg: 'bg-white text-[#102A78]',
      iconColor: 'text-[#174A9C]',
      iconBg: 'bg-blue-50',
      desktopPos: 'lg:bottom-2 lg:left-12 xl:left-22 lg:-rotate-[2deg]',
      isDark: false,
      zIndex: 'z-10',
    },
    {
      id: 'long-term-success',
      title: 'Focus on Growth & Long-Term Success',
      subtitle: 'Residential Campus Culture with 24/7 Libraries & Daily Ground Training',
      icon: Clock,
      bg: 'bg-[#102A78] text-white',
      iconColor: 'text-[#FFDE59]',
      iconBg: 'bg-white/10',
      desktopPos: 'lg:bottom-1 lg:right-8 xl:right-18 lg:rotate-[4deg]',
      isDark: true,
      zIndex: 'z-10',
    },
  ];

  const journeySteps: JourneyStep[] = [
    {
      step: '01',
      title: 'Foundation & Samacheer Kalvi Basics',
      description:
        'Line-by-line coverage of school syllabus, essential NCERT/Samacheer concepts, and core concept building.',
      icon: BookOpen,
      badgeBg: 'bg-[#174A9C] text-white',
      pinColor: 'from-sky-400 via-[#174A9C] to-[#0A1A44]',
    },
    {
      step: '02',
      title: 'Daily Testing & OMR Practice',
      description:
        'Daily mini-tests, weekly state-level mock exams, comprehensive OMR practice, and performance analytics.',
      icon: ClipboardCheck,
      badgeBg: 'bg-[#174A9C] text-white',
      pinColor: 'from-sky-400 via-[#174A9C] to-[#0A1A44]',
    },
    {
      step: '03',
      title: 'Mains Writing & Physical Prep',
      description:
        'Evaluated answer writing reviews, specialized mock interview drills, and physical ground conditioning for SI/Police.',
      icon: FileEdit,
      badgeBg: 'bg-[#174A9C] text-white',
      pinColor: 'from-sky-400 via-[#174A9C] to-[#0A1A44]',
    },
    {
      step: '04',
      title: 'Final Selection & Mentorship',
      description:
        'Post-exam counseling, continuous interview guidance, and post-selection induction support.',
      icon: Award,
      badgeBg: 'bg-[#FFDE59] text-[#102A78]',
      pinColor: 'from-amber-300 via-amber-500 to-amber-700',
      isHighlight: true,
    },
  ];

  return (
    <section
      className="bg-[#F8FAFD] pt-10 sm:pt-14 pb-14 sm:pb-18 px-4 sm:px-6 lg:px-8 border-b border-[#E5EAF2] select-none relative overflow-hidden"
      id="why-taf"
    >
      {/* ----------------- ATTRACTIVE SIDE SHAPES ----------------- */}
      <div className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-1/3 w-80 lg:w-[440px] h-80 lg:h-[440px] rounded-full bg-[#DCEAF8] pointer-events-none z-0 shadow-sm" />
      <div className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-1/3 w-80 lg:w-[420px] h-80 lg:h-[420px] rounded-full bg-[#DCEAF8] pointer-events-none z-0 shadow-sm" />
      <div className="absolute top-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 rounded-bl-full bg-[#E5F1FC] pointer-events-none z-0" />

      {/* ----------------- REALISTIC PHOTOGRAPHIC PLANTS ----------------- */}
      <div
        className="absolute bottom-0 left-0 w-24 sm:w-56 lg:w-68 pointer-events-none z-0 sm:z-10 select-none opacity-80 sm:opacity-100"
        aria-hidden="true"
      >
        <img
          src="/images/plant-decor.png"
          alt=""
          className="w-full h-auto object-contain filter drop-shadow-lg select-none pointer-events-none -translate-x-2 translate-y-1"
        />
      </div>

      <div
        className="absolute -top-4 -right-4 w-24 sm:w-56 lg:w-68 pointer-events-none z-0 sm:z-10 select-none rotate-180 opacity-80 sm:opacity-100"
        aria-hidden="true"
      >
        <img
          src="/images/plant-decor.png"
          alt=""
          className="w-full h-auto object-contain filter drop-shadow-lg select-none pointer-events-none"
        />
      </div>

      <div className="w-full max-w-[1360px] mx-auto text-center relative z-10">
        {/* Brand Crest / Logo at Top Center */}
        <div className="flex flex-col items-center justify-center mb-2">
          <img
            src="/images/taf-logo.png"
            alt="TAF IAS Academy"
            className="h-9 sm:h-11 w-auto object-contain drop-shadow-sm"
          />
        </div>

        {/* ----------------- HEADER: "5 REASONS TO CHOOSE US" ----------------- */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-flex items-center justify-center gap-3 sm:gap-5 mb-6 sm:mb-8"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute -top-1 -left-4 sm:-left-5 text-[#174A9C] font-black text-lg select-none">
              \\
            </div>
            <span className="font-sans text-6xl sm:text-7xl lg:text-8xl font-black text-[#174A9C] tracking-tighter leading-none">
              5
            </span>
          </div>

          <div className="text-left space-y-0.5">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-[#102A78] tracking-tight uppercase leading-none">
              Reasons
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm lg:text-base font-extrabold uppercase tracking-widest text-[#102A78]">
                To Choose Us
              </span>
              <div className="w-8 sm:w-14 h-0.5 bg-[#174A9C] rounded-full" />
            </div>
          </div>

          {/* PROMINENT PAPER AIRPLANE WITH LOOP TRAIL */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-3, 3, -3], rotate: [-1.5, 1.5, -1.5] }
            }
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="hidden md:block absolute -top-8 -right-32 lg:-right-40 pointer-events-none select-none"
          >
            <svg width="150" height="100" viewBox="0 0 150 100" fill="none">
              <motion.path
                d="M10 80 C 40 85, 65 70, 55 45 C 45 22, 28 32, 42 54 C 58 75, 95 70, 125 25"
                stroke="#0284C7"
                strokeWidth="2.2"
                strokeDasharray="5 5"
                opacity="0.85"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { strokeDashoffset: [0, -20] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <g transform="translate(118, 12) rotate(18)">
                <polygon points="0,0 30,-7 16,16" fill="#0EA5E9" />
                <polygon points="0,0 30,-7 9,7" fill="#0284C7" />
                <polygon points="0,0 9,7 5,16" fill="#0369A1" />
                <polygon points="9,7 16,16 11,14" fill="#075985" />
              </g>
            </svg>
          </motion.div>
        </motion.div>

        {/* ----------------- 5 PINNED STICKY NOTES ----------------- */}
        <div className="space-y-3 mb-8">
          <div className="max-w-md mx-auto">
            <MobileSliderControls
              scrollRef={notesSliderRef}
              total={notes.length}
              label="Swipe 5 reasons"
              hideAbove="lg"
            />
          </div>

          <div className="relative w-full max-w-[1180px] xl:max-w-[1240px] mx-auto lg:h-[530px] xl:h-[560px] flex items-center justify-center">
            <div
              ref={notesSliderRef}
              className="flex lg:block overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none w-full gap-0 pt-6 pb-5 lg:pt-0 lg:pb-0 scroll-smooth"
            >
              {notes.map((note, idx) => (
                <LanyardCard
                  key={note.id}
                  note={note}
                  idx={idx}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ----------------- BOTTOM CALL-TO-ACTION PILL ----------------- */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center pb-12 sm:pb-14"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          >
            <Link
              to="/contact"
              className="px-8 sm:px-12 py-3.5 sm:py-4 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2.5 group cursor-pointer"
            >
              <span>Let's Create Strategies That Drive Real Growth.</span>
              <ArrowRight className="w-4 h-4 text-[#FFDE59] group-hover:translate-x-1.5 transition-transform shrink-0" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ----------------- OUR 4-STEP PREPARATION JOURNEY ----------------- */}
        <div className="max-w-[1220px] mx-auto pt-4 border-t border-[#E5EAF2]/80">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center mb-8 sm:mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DCEAF8] text-[#174A9C] text-[11px] sm:text-xs font-bold uppercase tracking-widest shadow-xs mb-3">
              How We Shape Success
            </span>
            <h3 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-black text-[#102A78] tracking-tight uppercase">
              Our 4-Step Preparation Journey
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium mt-1.5 max-w-xl">
              A structured roadmap guiding aspirants from foundational concepts to final selection.
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 pt-3">
            {/* Connector Line on Desktop */}
            <div
              className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-[#BFD6EE] pointer-events-none z-0"
              aria-hidden="true"
            />

            {journeySteps.map((item, idx) => {
              const StepIcon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 20, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -4, transition: { duration: 0.2 } }
                  }
                  className={`relative z-10 rounded-2xl p-5 sm:p-6 text-left shadow-md hover:shadow-xl border transition-all flex flex-col justify-between ${
                    item.isHighlight
                      ? 'bg-[#102A78] text-white border-[#102A78]'
                      : 'bg-white text-[#102A78] border-black/5'
                  }`}
                >
                  {/* Top Pushpin */}
                  <div className="absolute -top-3 left-6 flex flex-col items-center pointer-events-none">
                    <div
                      className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.pinColor} shadow-sm border-2 border-white ring-1 ring-black/15 relative`}
                    >
                      <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white/90" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                      <span
                        className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-black tracking-wider ${item.badgeBg}`}
                      >
                        STEP {item.step}
                      </span>
                      <div
                        className={`p-2 rounded-xl ${
                          item.isHighlight
                            ? 'bg-white/10 text-[#FFDE59]'
                            : 'bg-blue-50 text-[#174A9C]'
                        }`}
                      >
                        <StepIcon className="w-5 h-5" strokeWidth={2.2} />
                      </div>
                    </div>

                    <h4
                      className={`font-sans text-base sm:text-[17px] font-bold leading-snug mb-2 ${
                        item.isHighlight ? 'text-white' : 'text-[#102A78]'
                      }`}
                    >
                      {item.title}
                    </h4>

                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed font-medium ${
                        item.isHighlight ? 'text-blue-100/90' : 'text-[#64748B]'
                      }`}
                    >
                      {item.description}
                    </p>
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