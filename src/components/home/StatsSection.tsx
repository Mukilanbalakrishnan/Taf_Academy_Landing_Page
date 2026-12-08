import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, Building, Calendar, GraduationCap } from 'lucide-react';
import { NETWORK_SUMMARY } from '@/data/branches';

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  formatCommas?: boolean;
}

const CountUp: React.FC<CounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  duration = 1800,
  formatCommas = true,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);

      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, target, duration, prefersReducedMotion]);

  const formattedNumber = formatCommas
    ? count.toLocaleString('en-IN')
    : count.toString();

  return (
    <span ref={ref} className="tabular-nums font-extrabold tracking-tight">
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
};

/** Subtle TAF IAS Academy shield & torch crest watermark */
const TafCrestWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 86"
    fill="none"
    aria-hidden="true"
    className={className}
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
    <path d="M34 38 L46 38 L44 33 L36 33 Z" fill="currentColor" />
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
    <polygon
      points="40,64 41.8,68.5 46.5,68.5 42.8,71.3 44.2,75.8 40,73 35.8,75.8 37.2,71.3 33.5,68.5 38.2,68.5"
      fill="currentColor"
    />
  </svg>
);

export const StatsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const stats = [
    {
      icon: Award,
      target: 16000,
      suffix: '+',
      formatCommas: true,
      label: 'Officer Selections',
      highlight: 'TNPSC & Uniform Services',
      iconColor: 'text-[#E31B23]',
      iconBg: 'bg-gradient-to-br from-red-50 to-rose-100/80 border-red-200/70',
      iconGlow: 'group-hover:shadow-[0_6px_18px_-4px_rgba(227,27,35,0.35)]',
      cardTint: 'from-white via-white to-red-50/45',
      cornerGlow: 'bg-[#E31B23]/10',
      accentBar: 'from-[#E31B23] via-[#E6B422] to-[#102A78]',
      dividerGradient: 'from-[#E31B23] via-[#E31B23]/40 to-transparent',
      hoverBorder: 'hover:border-[#E31B23]/35',
      hoverShadow: 'hover:shadow-[0_20px_40px_-15px_rgba(227,27,35,0.20)]',
      crestColor: 'text-[#E31B23]',
      dotColor: 'bg-[#E31B23]',
    },
    {
      icon: Building,
      target: NETWORK_SUMMARY.claimedCount || 92,
      suffix: '',
      formatCommas: false,
      label: 'Regional Branches',
      badge: 'Statewide',
      iconColor: 'text-[#102A78]',
      iconBg: 'bg-gradient-to-br from-blue-50 to-indigo-100/80 border-blue-200/70',
      iconGlow: 'group-hover:shadow-[0_6px_18px_-4px_rgba(16,42,120,0.35)]',
      cardTint: 'from-white via-white to-blue-50/55',
      cornerGlow: 'bg-[#102A78]/10',
      accentBar: 'from-[#102A78] via-[#174A9C] to-[#E6B422]',
      dividerGradient: 'from-[#102A78] via-[#174A9C]/40 to-transparent',
      hoverBorder: 'hover:border-[#102A78]/40',
      hoverShadow: 'hover:shadow-[0_20px_40px_-15px_rgba(16,42,120,0.22)]',
      crestColor: 'text-[#102A78]',
      dotColor: 'bg-[#102A78]',
    },
    {
      icon: Calendar,
      target: 2009,
      suffix: '',
      formatCommas: false,
      label: 'Founded in Tenkasi',
      highlight: '15+ Years of Excellence',
      iconColor: 'text-[#B88E12]',
      iconBg: 'bg-gradient-to-br from-amber-50 to-yellow-100/80 border-amber-200/80',
      iconGlow: 'group-hover:shadow-[0_6px_18px_-4px_rgba(230,180,34,0.40)]',
      cardTint: 'from-white via-white to-amber-50/55',
      cornerGlow: 'bg-[#E6B422]/15',
      accentBar: 'from-[#E6B422] via-[#102A78] to-[#E31B23]',
      dividerGradient: 'from-[#E6B422] via-[#B88E12]/40 to-transparent',
      hoverBorder: 'hover:border-[#E6B422]/50',
      hoverShadow: 'hover:shadow-[0_20px_40px_-15px_rgba(184,142,18,0.24)]',
      crestColor: 'text-[#B88E12]',
      dotColor: 'bg-[#E6B422]',
    },
    {
      icon: GraduationCap,
      target: 8500,
      suffix: '+',
      formatCommas: true,
      label: 'Uniform Services Ranks',
      badge: 'Top Ranks',
      iconColor: 'text-[#174A9C]',
      iconBg: 'bg-gradient-to-br from-indigo-50 to-blue-100/80 border-indigo-200/70',
      iconGlow: 'group-hover:shadow-[0_6px_18px_-4px_rgba(23,74,156,0.35)]',
      cardTint: 'from-white via-white to-indigo-50/50',
      cornerGlow: 'bg-[#174A9C]/10',
      accentBar: 'from-[#174A9C] via-[#E31B23] to-[#E6B422]',
      dividerGradient: 'from-[#174A9C] via-[#174A9C]/40 to-transparent',
      hoverBorder: 'hover:border-[#174A9C]/40',
      hoverShadow: 'hover:shadow-[0_20px_40px_-15px_rgba(23,74,156,0.22)]',
      crestColor: 'text-[#174A9C]',
      dotColor: 'bg-[#174A9C]',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF4FB] via-[#F4F7FC] to-[#F8FAFD] text-[#26344D] py-8 sm:py-11 px-4 sm:px-8 lg:px-12 border-b border-[#E5EAF2]">
      {/* Subtle Architectural Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,42,120,0.04),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(227,27,35,0.035),transparent_45%)]"
      />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-left">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.015 }}
                className={`relative overflow-hidden bg-gradient-to-br ${stat.cardTint} border border-[#DCE4F0] ${stat.hoverBorder} rounded-2xl p-5 sm:p-6 transition-[border-color,box-shadow] duration-300 shadow-[0_8px_24px_-12px_rgba(16,42,120,0.12)] ${stat.hoverShadow} group flex flex-col justify-between`}
              >
                {/* TAF IAS Academy Brand Accent Top Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r ${stat.accentBar} opacity-90`}
                />

                {/* Inner Architectural Frame on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[5px] rounded-[13px] border border-[#102A78]/[0.05] group-hover:border-[#102A78]/[0.12] transition-colors duration-300"
                />

                {/* Soft Corner Radial Aura */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full ${stat.cornerGlow} blur-2xl opacity-70 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`}
                />

                {/* Subtle Light Sheen Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/70 to-transparent"
                />

                {/* TAF IAS Academy Crest Watermark */}
                <TafCrestWatermark
                  className={`pointer-events-none absolute right-2 bottom-1 w-20 h-20 sm:w-24 sm:h-24 ${stat.crestColor} opacity-[0.08] group-hover:opacity-[0.15] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ease-out`}
                />

                {/* Top Row: Layered Icon Medallion & Tag */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border ${stat.iconBg} ${stat.iconColor} ${stat.iconGlow} flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 ease-out`}
                  >
                    <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                  </div>
                  {stat.badge && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-[#102A78] border border-[#102A78]/15 shadow-2xs group-hover:bg-[#102A78] group-hover:text-white group-hover:border-[#102A78] transition-colors duration-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E6B422] animate-pulse" />
                      {stat.badge}
                    </span>
                  )}
                  {stat.highlight && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/80 border border-[#E5EAF2] text-[#475569] group-hover:text-[#102A78] group-hover:border-[#102A78]/20 transition-colors duration-300 text-right">
                      <span className={`w-1.5 h-1.5 rounded-full ${stat.dotColor} shrink-0`} />
                      {stat.highlight}
                    </span>
                  )}
                </div>

                {/* Animated Metric */}
                <div className="relative z-10 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#102A78] leading-none transition-transform duration-300 origin-left group-hover:translate-x-0.5">
                  <CountUp
                    target={stat.target}
                    suffix={stat.suffix}
                    formatCommas={stat.formatCommas}
                    duration={1800}
                  />
                </div>

                {/* Signature Animated Accent Rule */}
                <div className="relative z-10 mt-3 mb-2.5 h-[2.5px] w-full overflow-hidden rounded-full bg-[#E5EAF2]/70">
                  <div
                    className={`h-full w-1/3 group-hover:w-full bg-gradient-to-r ${stat.dividerGradient} rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  />
                </div>

                {/* Punchy Label */}
                <div className="relative z-10 flex items-center gap-2 font-sans text-xs sm:text-[13px] font-bold text-[#26344D] uppercase tracking-wider">
                  <span className="inline-block w-0 group-hover:w-3 h-[2px] bg-[#E31B23] rounded-full transition-all duration-300" />
                  <span>{stat.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
