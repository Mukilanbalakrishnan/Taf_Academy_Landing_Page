import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '@/data/courses';
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Shield,
  ShieldCheck,
  Landmark,
  Briefcase,
  FileCheck2,
  Building2,
  Award,
  Train,
  Compass,
  MonitorPlay,
  Sparkles,
  Star,
  MapPin,
  Flame,
} from 'lucide-react';

interface CoursesListProps {
  onOpenEnquiry: (courseName?: string) => void;
}

const CARD_THEMES = [
  {
    headerGradient: 'from-[#F56B35] via-[#E9502E] to-[#C93B2A]',
    accentText: 'text-[#A63D22]',
    buttonClass: 'bg-[#B9472A] hover:bg-[#98371F]',
  },
  {
    headerGradient: 'from-[#D72F63] via-[#B71D50] to-[#801A48]',
    accentText: 'text-[#9E174A]',
    buttonClass: 'bg-[#A8174A] hover:bg-[#80123C]',
  },
  {
    headerGradient: 'from-[#873ABD] via-[#692A9D] to-[#451D72]',
    accentText: 'text-[#5E287F]',
    buttonClass: 'bg-[#61298A] hover:bg-[#481E69]',
  },
  {
    headerGradient: 'from-[#337C9A] via-[#246580] to-[#17465F]',
    accentText: 'text-[#1D5A70]',
    buttonClass: 'bg-[#205C72] hover:bg-[#164658]',
  },
  {
    headerGradient: 'from-[#2E6692] via-[#194C74] to-[#0B3154]',
    accentText: 'text-[#174A70]',
    buttonClass: 'bg-[#17486C] hover:bg-[#103451]',
  },
  {
    headerGradient: 'from-[#2E8B83] via-[#21766F] to-[#155651]',
    accentText: 'text-[#1A625C]',
    buttonClass: 'bg-[#1B655E] hover:bg-[#144A45]',
  },
  {
    headerGradient: 'from-[#B84A54] via-[#963541] to-[#702A38]',
    accentText: 'text-[#8D303D]',
    buttonClass: 'bg-[#8E3440] hover:bg-[#6D2731]',
  },
  {
    headerGradient: 'from-[#607A89] via-[#455F70] to-[#2B4253]',
    accentText: 'text-[#405A69]',
    buttonClass: 'bg-[#3F5A69] hover:bg-[#2C414E]',
  },
  {
    headerGradient: 'from-[#B89138] via-[#92702B] to-[#634B21]',
    accentText: 'text-[#77591F]',
    buttonClass: 'bg-[#785B22] hover:bg-[#5B451A]',
  },
  {
    headerGradient: 'from-[#496FAE] via-[#31558E] to-[#203A69]',
    accentText: 'text-[#2C4E85]',
    buttonClass: 'bg-[#2C4D81] hover:bg-[#20385D]',
  },
  {
    headerGradient: 'from-[#43866E] via-[#306B58] to-[#1D4A3F]',
    accentText: 'text-[#285D4C]',
    buttonClass: 'bg-[#2A604E] hover:bg-[#1E473A]',
  },
  {
    headerGradient: 'from-[#4F70B0] via-[#3B578F] to-[#273C6B]',
    accentText: 'text-[#314B82]',
    buttonClass: 'bg-[#304A7D] hover:bg-[#22365D]',
  },
];

const getCourseIcon = (courseId: string) => {
  switch (courseId) {
    case 'tnpsc-group-1':
      return Landmark;
    case 'tnpsc-group-2':
      return Briefcase;
    case 'tnpsc-group-4':
      return FileCheck2;
    case 'tnsurb-si':
      return Shield;
    case 'tnsurb-pc':
      return ShieldCheck;
    case 'banking':
      return Building2;
    case 'ssc':
      return Award;
    case 'rrb':
      return Train;
    case 'upsc':
      return Compass;
    case 'junior-ias':
      return GraduationCap;
    case 'trb':
      return BookOpen;
    case 'online':
      return MonitorPlay;
    default:
      return GraduationCap;
  }
};

const COURSE_TRACK_LABELS: Record<string, string> = {
  'tnpsc-group-1': 'Premier State Service • Level 10',
  'tnpsc-group-2': 'High Vacancy • Direct Entry',
  'tnpsc-group-4': 'Most Popular • Mass Recruitment',
  'tnsurb-si': 'Pride of Uniform • Statewide',
  'tnsurb-pc': 'Mass Enrolment • Direct Entry',
  banking: 'National Careers • Banking',
  ssc: 'Central Ministries • Group B/C',
  rrb: 'Indian Railways • Recruitment',
  upsc: 'Apex Civil Service • National',
  'junior-ias': 'School & College • Foundation',
  trb: 'Education Cadre • Teaching',
  online: 'Flexible Learning • Digital',
};

const formatLearningMode = (mode: string) => {
  const normalized = mode.toLowerCase();
  if (normalized.includes('classroom') || normalized.includes('offline')) return 'Classroom';
  if (normalized.includes('hostel') || normalized.includes('residential')) return 'Hostel Facility';
  if (normalized.includes('weekend')) return 'Weekend Batches';
  if (normalized.includes('online') || normalized.includes('digital')) return 'Live Online';
  if (normalized.includes('crash') || normalized.includes('fast-track') || normalized.includes('intensive')) return 'Crash Course';
  if (normalized.includes('test series') || normalized.includes('omr')) return 'Daily OMR Drills';
  if (normalized.includes('recorded') || normalized.includes('self-paced')) return 'Master Study Kits';
  return mode;
};

export const CoursesList: React.FC<CoursesListProps> = ({ onOpenEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = [
    { id: 'ALL', label: 'All Programs', icon: <Sparkles className="h-3.5 w-3.5" /> },
    { id: 'TNPSC', label: 'TNPSC (Group 1, 2, 4)', icon: <Landmark className="h-3.5 w-3.5" /> },
    { id: 'TNSURB', label: 'TNUSRB (Police SI & PC)', icon: <Shield className="h-3.5 w-3.5" /> },
    { id: 'UPSC', label: 'UPSC & Junior IAS', icon: <Compass className="h-3.5 w-3.5" /> },
    { id: 'BANKING', label: 'Banking (IBPS/SBI)', icon: <Building2 className="h-3.5 w-3.5" /> },
    { id: 'SSC', label: 'SSC Ministries', icon: <Award className="h-3.5 w-3.5" /> },
    { id: 'RRB', label: 'RRB Railways', icon: <Train className="h-3.5 w-3.5" /> },
    { id: 'TRB', label: 'TRB Teachers', icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: 'ONLINE', label: 'Online Batches', icon: <MonitorPlay className="h-3.5 w-3.5" /> },
  ];

  const filtered = COURSES.filter((c) => {
    if (selectedCategory === 'ALL') return true;
    return c.category === selectedCategory;
  });

  return (
    <main className="min-h-screen w-full bg-[#F8FAFC] text-[#0B2358]">
      <section className="relative isolate flex min-h-[260px] items-center overflow-hidden border-b border-[#E5EAF2] bg-[#F8FAFC] px-4 py-10 sm:min-h-[300px] sm:px-6 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full select-none banner-image-fade md:w-1/2 lg:w-[600px]"
        >
          <img
            src="/images/careers-banner.jpg"
            alt=""
            decoding="sync"
            className="h-full w-full object-contain object-right opacity-100"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 courses-banner-mobile-fade md:hidden"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl md:w-[65%]">
              <h1 className="font-serif text-2xl font-bold uppercase tracking-tight text-[#0B2358] sm:text-3xl lg:text-[2rem]">
                Choose Your Path to Public Service
                <Sparkles aria-hidden="true" className="ml-2 inline h-5 w-5 text-[#E6B422] sm:h-6 sm:w-6" />
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#596273] sm:text-base">
                State-of-the-art civil service coaching with Tamil Nadu&apos;s most successful mentorship ecosystem.
              </p>
            </div>

            <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-3 self-start rounded-full border border-[#E5EAF2] bg-white/90 px-4 py-3 text-xs text-[#26344D] shadow-sm md:self-center">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Star aria-hidden="true" className="h-4 w-4 fill-[#E6B422] text-[#E6B422]" />
                <strong className="text-[#0B2358]">4.8/5 Rated</strong>
                <span>(25,000+ Aspirants)</span>
              </span>
              <span aria-hidden="true" className="h-5 border-l border-[#E5EAF2]" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#A62626]" />
                <strong className="font-semibold text-[#0B2358]">92 District Hubs</strong>
              </span>
            </div>
          </header>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div
          aria-label="Filter programs"
          className="-mx-4 mb-8 overflow-x-auto px-4 scrollbar-none sm:mx-0 sm:rounded-full sm:border sm:border-[#E5EAF2] sm:bg-white/75 sm:p-1.5"
          role="tablist"
        >
          <div className="flex w-max min-w-full items-center gap-1">
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-2 text-[10px] font-bold transition-colors ${
                    isActive
                      ? 'border-[#0B2358] bg-[#0B2358] text-white shadow-sm'
                      : 'border-transparent bg-white text-[#334155] hover:border-[#CBD5E1] hover:bg-[#F4F7FC] sm:bg-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-[#F5D778]' : 'text-[#A62626]'}>{category.icon}</span>
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const courseIndex = COURSES.indexOf(course);
            const theme = CARD_THEMES[courseIndex % CARD_THEMES.length];
            const CourseIcon = getCourseIcon(course.id);
            const stepNum = String(courseIndex + 1).padStart(2, '0');
            const trackLabel = COURSE_TRACK_LABELS[course.id] ?? course.badge ?? course.category;

            return (
              <article
                key={course.id}
                aria-labelledby={`course-title-${course.id}`}
                className="group flex min-h-[430px] flex-col overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-[0_8px_24px_-14px_rgba(11,35,88,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-18px_rgba(11,35,88,0.42)]"
              >
                <div className={`relative h-[124px] overflow-hidden bg-gradient-to-br ${theme.headerGradient} px-4 pt-4`}>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.38) 49%, rgba(255,255,255,0.38) 50%, transparent 51%), linear-gradient(-45deg, transparent 48%, rgba(255,255,255,0.28) 49%, rgba(255,255,255,0.28) 50%, transparent 51%)',
                      backgroundSize: '34px 34px',
                    }}
                  />
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <span className="inline-flex max-w-[calc(100%-3.5rem)] items-center rounded-full border border-white/35 bg-white/15 px-2.5 py-1 text-[9px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-[10px]">
                      {trackLabel}
                    </span>
                    <span
                      aria-label={`Program ${stepNum}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFF1B6] bg-gradient-to-br from-[#FFF2BD] via-[#E6B422] to-[#B98619] font-serif text-xs font-bold text-[#5B4214] shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_2px_5px_rgba(0,0,0,0.22)]"
                    >
                      {stepNum}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5">
                  <div className="relative z-10 -mt-9 mb-3 flex justify-center">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl border-[3px] border-[#F0D8A5] bg-gradient-to-br from-[#FFF9E9] to-white shadow-[0_6px_16px_-8px_rgba(11,35,88,0.45)] transition-transform duration-300 group-hover:-translate-y-0.5">
                      <CourseIcon aria-hidden="true" className={`h-8 w-8 ${theme.accentText}`} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h2
                    id={`course-title-${course.id}`}
                    className="min-h-[3.25rem] text-center font-serif text-lg font-bold leading-snug text-[#0B2358] sm:text-xl"
                  >
                    <Link to={course.route} className="hover:text-[#A62626]">
                      {course.name}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-center text-xs leading-relaxed text-[#596273]">
                    {course.shortDescription}
                  </p>

                  <div className="mt-3 flex min-h-[2.75rem] flex-wrap content-start items-center justify-center gap-1.5">
                    {course.learningModes.slice(0, 3).map((mode) => (
                      <span
                        key={mode}
                        className="rounded-full border border-[#E5EAF2] bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold text-[#465064]"
                      >
                        {formatLearningMode(mode)}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex min-h-[58px] items-start gap-2 rounded-xl border border-[#E5EAF2] bg-[#F4F7FC] px-3 py-2.5 text-left">
                    <Flame aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B94B2D]" />
                    <p className="line-clamp-2 text-[10px] leading-relaxed text-[#57462E]">
                      {course.batchesInfo}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E5EAF2] pt-4">
                    <Link
                      to={course.route}
                      className={`inline-flex items-center gap-1 text-xs font-bold ${theme.accentText} transition-colors hover:text-[#0B2358]`}
                    >
                      <span>View Curriculum</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(course.name)}
                      className={`rounded-full px-4 py-2 text-[11px] font-bold text-white shadow-sm transition-colors ${theme.buttonClass}`}
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E5EAF2] bg-white/75 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-[#0B2358] sm:text-2xl">
              Need personalized guidance on exam eligibility?
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#596273]">
              Our academic counselors can review your age, degree, and study background to suggest the right program.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="shrink-0 rounded-full bg-[#0B2358] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#A62626]"
          >
            Speak With an Advisor
          </button>
        </section>
      </div>
    </main>
  );
};
