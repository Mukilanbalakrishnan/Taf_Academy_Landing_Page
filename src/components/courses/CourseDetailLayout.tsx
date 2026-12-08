import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ACHIEVERS, ACHIEVEMENTS_SUMMARY } from '@/data/achievements';
import { OFFICIAL_CONTACT } from '@/data/contact';
import { CourseDetail as CourseType } from '@/data/courses';

interface CourseDetailLayoutProps {
  course: CourseType;
  relatedCourses: CourseType[];
  onOpenEnquiry: (courseName?: string) => void;
}

const MODULE_ACCENTS = ['border-l-[#0B2358]', 'border-l-[#DC2626]', 'border-l-indigo-600'];
const HALL_OF_FAME = [
  { exam: 'TNPSC Group 1', ids: ['ach-1', 'ach-2', 'ach-11'] },
  { exam: 'TNPSC Group 2', ids: ['ach-4', 'ach-7'] },
  { exam: 'TNPSC Group 4', ids: ['ach-5', 'ach-8'] },
  { exam: 'TNSURB SI', ids: ['ach-3', 'ach-6'] },
  { exam: 'TNSURB PC', ids: ['ach-9'] },
  { exam: 'UPSC', ids: ['ach-12'] },
  { exam: 'BANKING', ids: ['ach-10'] },
  { exam: 'RRB', ids: ['ach-10'] },
];

const getHallOfFame = (course: CourseType) => {
  const examGroup = HALL_OF_FAME.find(({ exam }) =>
    course.id.includes(exam.toLowerCase().replaceAll(' ', '-').replaceAll('/', '-')),
  );
  const ids = examGroup?.ids ?? [];
  const courseAchievers = ACHIEVERS.filter((achiever) => ids.includes(achiever.id));
  return (courseAchievers.length > 0 ? courseAchievers : ACHIEVERS.slice(0, 3)).slice(0, 3);
};

const getPostTag = (course: CourseType) =>
  course.id === 'tnpsc-group-1' ? 'Group 1 · Level 22' : `${course.category} · Merit Post`;

const getModuleLabel = (course: CourseType, index: number, topicCount: number) => {
  if (course.id === 'tnpsc-group-1') {
    return ['MODULE 01 · 300 MARKS', 'MODULE 02 · 4 PAPERS', 'MODULE 03 · 100 MARKS'][index] ?? `MODULE 0${index + 1}`;
  }
  return `MODULE 0${index + 1} · ${topicCount} TOPICS`;
};

const CourseMotionHub: React.FC<{
  course: CourseType;
  onOpenEnquiry: (courseName?: string) => void;
}> = ({ course, onOpenEnquiry }) => (
  <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
    <h2 className="mb-3 text-center text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2358]">
      TAF Motion & Admission Hub
    </h2>
    <a
      href={OFFICIAL_CONTACT.socialMedia.youtubeMain}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Watch TAF IAS Academy videos on YouTube"
      className="group relative block aspect-video overflow-hidden rounded-xl bg-[#0B2358]"
    >
      <img src={course.heroImage} alt="" className="h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071A43]/90 via-[#071A43]/25 to-[#071A43]/40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-white">
        <img src="/images/taf-logo.png" alt="" className="h-10 w-10 rounded-full border border-white/50 bg-white object-contain p-1 shadow-lg motion-safe:animate-pulse motion-reduce:animate-none" />
        <span className="text-[10px] font-bold uppercase tracking-[0.14em]">TAF Academy Video Preview</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/15 backdrop-blur transition-transform group-hover:scale-110">
          <Play aria-hidden="true" className="ml-0.5 h-4 w-4 fill-current" />
        </span>
      </div>
    </a>
    <div className="mt-3 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-3">
      <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wide text-[#0B2358]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC2626]" />
        </span>
        Admissions Open · Live Batch Enquiries
      </div>
      <p className="mt-1.5 text-[10px] leading-relaxed text-[#475569]">{course.batchesInfo}</p>
    </div>
    <button
      type="button"
      onClick={() => onOpenEnquiry(course.name)}
      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-3 text-[11px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-[#B91C1C]"
    >
      Book Free Demo Class <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
    </button>
  </section>
);

export const CourseDetailLayout: React.FC<CourseDetailLayoutProps> = ({
  course,
  relatedCourses,
  onOpenEnquiry,
}) => {
  const hallOfFame = getHallOfFame(course);
  const additionalFeatures = course.features.slice(4);

  return (
    <main className="w-full bg-[#F8FAFC] text-[#0B2358]">
      <section className="border-b border-[#E2E8F0] bg-[#F4F7FC] px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-5">
          <Breadcrumb
            items={[
              { label: 'Courses', href: '/courses' },
              { label: course.category, href: '/courses' },
              { label: course.name },
            ]}
            className="text-[#64748B]"
          />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#DBEAFE] bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B2358]">
                  {course.category}
                </span>
                {course.badge && (
                  <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B2358]">
                    {course.badge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#B91C1C]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#DC2626] motion-reduce:animate-none" />
                  Admissions Open
                </span>
              </div>
              <h1 className="max-w-4xl font-serif text-3xl font-bold leading-tight tracking-tight text-[#0B2358] sm:text-4xl lg:text-5xl">
                {course.name}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                {course.fullDescription}
              </p>
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {[
                  { icon: Star, text: '4.8/5 Rating (25,000+ Aspirants)' },
                  { icon: ShieldCheck, text: '320+ Officers Commissioned' },
                  { icon: Clock, text: '12–18 Month Integrated Mentorship' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-[10px] font-semibold text-[#334155] shadow-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B2358]">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {text}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(course.name)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B2358] px-5 py-3 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#102A63]"
                >
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  Enroll / Admission Enquiry
                </button>
                <a
                  href={OFFICIAL_CONTACT.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-[11px] font-extrabold uppercase tracking-wide text-[#0B2358] transition-colors hover:bg-[#F8FAFC]"
                >
                  <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-[#16A34A]" />
                  Instant WhatsApp Counselling
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#0B2358]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B2358]">
                      <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                    </span>
                    Designated Government Posts
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">Career pathways and roles aligned with this program.</p>
                </div>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {course.targetPosts.map((post) => (
                  <div key={post} className="flex min-h-[74px] items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0B2358]">
                      <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug text-[#1E293B]">{post}</p>
                      <span className="mt-1 inline-block rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[9px] font-semibold text-[#475569]">
                        {getPostTag(course)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4">
                <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#0B2358]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B2358]">
                    <BookOpen aria-hidden="true" className="h-5 w-5" />
                  </span>
                  Curriculum & Examination Pattern
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">Course modules and topics organized from the published program outline.</p>
              </div>
              <div className="space-y-3">
                {course.curriculumHighlights.map((stage, index) => (
                  <article
                    key={stage.title}
                    className={`rounded-xl border border-[#E2E8F0] border-l-4 ${MODULE_ACCENTS[index % MODULE_ACCENTS.length]} bg-white p-4`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                      <h3 className="font-serif text-base font-bold text-[#1E293B]">{stage.title}</h3>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#0B2358]">
                        {getModuleLabel(course, index, stage.topics.length)}
                      </span>
                    </div>
                    <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {stage.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B2358]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
              <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#0B2358]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B2358]">
                  <GraduationCap aria-hidden="true" className="h-5 w-5" />
                </span>
                Key Classroom & Training Features
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.features.slice(0, 4).map((feature, index) => (
                  <div key={feature} className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B2358]">
                      {index % 2 === 0 ? <BookOpen aria-hidden="true" className="h-4 w-4" /> : <CheckCircle2 aria-hidden="true" className="h-4 w-4" />}
                    </span>
                    <p className="text-xs leading-relaxed text-[#334155]">{feature}</p>
                  </div>
                ))}
              </div>
              {additionalFeatures.length > 0 && (
                <p className="mt-3 rounded-lg bg-[#F8FAFC] px-3 py-2 text-[11px] leading-relaxed text-[#475569]">
                  <strong className="text-[#0B2358]">Additional training: </strong>
                  {additionalFeatures.join(' · ')}
                </p>
              )}
            </section>

            <section className="flex flex-col gap-3 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#0B2358]">Aamu Publication · Course Resource Kit</p>
                <h2 className="mt-1 font-serif text-lg font-bold text-[#0B2358]">Included Study Kit & Question Banks</h2>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#475569]">{course.studyMaterials}</p>
              </div>
              <Link to="/books" className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0B2358] hover:text-[#DC2626]">
                Preview Course Books <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </section>

            {relatedCourses.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-serif text-xl font-bold text-[#0B2358]">Explore Related Competitive Programs</h2>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {relatedCourses.map((related) => (
                    <Link key={related.id} to={related.route} className="group rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-md">
                      <span className="text-[9px] font-extrabold uppercase tracking-wide text-[#64748B]">{related.category}</span>
                      <h3 className="mt-1 font-serif text-sm font-bold text-[#0B2358] group-hover:text-[#DC2626]">{related.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-[#64748B]">{related.shortDescription}</p>
                      <span className="mt-3 inline-flex items-center gap-1 border-t border-[#E2E8F0] pt-2 text-[10px] font-bold text-[#0B2358]">
                        View Program <ArrowRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh_-_7rem)] lg:overflow-y-auto lg:col-span-4">
            <CourseMotionHub course={course} onOpenEnquiry={onOpenEnquiry} />

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
              <h2 className="text-center text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2358]">TAF Learning Methodology</h2>
              <p className="mt-1 text-center text-[10px] text-[#64748B]">A guided cycle from concepts to exam readiness</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { icon: BookOpen, label: 'Learn', detail: 'Faculty-led concepts' },
                  { icon: FileText, label: 'Practice', detail: 'Tests & answer writing' },
                  { icon: Users, label: 'Review', detail: 'Mentor feedback' },
                ].map(({ icon: Icon, label, detail }, index) => (
                  <div key={label} className="text-center">
                    <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] text-[#0B2358]">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <p className="mt-2 text-[10px] font-extrabold text-[#0B2358]">Step {index + 1}: {label}</p>
                    <p className="mt-0.5 text-[9px] leading-relaxed text-[#64748B]">{detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
              <h2 className="text-center font-serif text-base font-bold text-[#0B2358]">TAF Hall of Fame</h2>
              <p className="mt-0.5 text-center text-[10px] text-[#64748B]">Featured academy achievers</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {hallOfFame.map((achiever) => (
                  <div key={achiever.id} className="min-w-0 text-center">
                    <img src={achiever.photoUrl} alt={achiever.name} loading="lazy" className="mx-auto h-12 w-12 rounded-full border-2 border-[#DBEAFE] object-cover" />
                    <p className="mt-1 truncate text-[9px] font-bold text-[#0B2358]">{achiever.name}</p>
                    <p className="truncate text-[8px] text-[#64748B]">{achiever.postAllocated}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[8px] font-bold text-[#0B2358]">{achiever.rank}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h2 className="border-b border-[#E2E8F0] pb-3 font-serif text-lg font-bold text-[#0B2358]">Course Quick Facts</h2>
              <dl className="divide-y divide-[#E2E8F0] text-xs">
                <div className="py-2.5">
                  <dt className="text-[10px] font-semibold text-[#64748B]">Educational Eligibility</dt>
                  <dd className="mt-0.5 font-semibold text-[#1E293B]">{course.eligibility.education}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] font-semibold text-[#64748B]">Age Limit</dt>
                  <dd className="mt-0.5 font-semibold text-[#1E293B]">{course.eligibility.ageLimit}</dd>
                  {course.eligibility.attemptsOrNote && <dd className="mt-1 text-[10px] leading-relaxed text-[#64748B]">{course.eligibility.attemptsOrNote}</dd>}
                </div>
                <div className="py-2.5">
                  <dt className="text-[10px] font-semibold text-[#64748B]">Formats</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {course.learningModes.map((mode) => (
                      <span key={mode} className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-[9px] font-semibold text-[#334155]">{mode}</span>
                    ))}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="flex items-center gap-1.5 text-[10px] font-semibold text-[#64748B]"><Calendar aria-hidden="true" className="h-3 w-3" /> Batch Timing</dt>
                  <dd className="mt-0.5 font-semibold leading-relaxed text-[#1E293B]">{course.batchesInfo}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="flex items-center gap-1.5 text-[10px] font-semibold text-[#64748B]"><MapPin aria-hidden="true" className="h-3 w-3" /> Residential Campuses</dt>
                  <dd className="mt-0.5 text-[#1E293B]">Tenkasi & Thanjavur; availability varies by course and batch.</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => onOpenEnquiry(course.name)}
                className="mt-2 w-full rounded-lg bg-[#0B2358] px-3 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-[#102A63]"
              >
                Apply for Batch / Request Fees <ArrowRight aria-hidden="true" className="ml-1 inline h-3 w-3" />
              </button>
              <Link to="/centers" className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0B2358] transition-colors hover:bg-[#F8FAFC]">
                <MapPin aria-hidden="true" className="h-3 w-3" /> Find Nearest Center (92 Centers)
              </Link>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-[9px] text-[#475569]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-[#0B2358]">
                  <BookOpen aria-hidden="true" className="h-4 w-4" />
                </span>
                Official Publisher: <strong className="text-[#0B2358]">Aamu Publication Study Kits</strong>
              </div>
            </section>
          </aside>
        </div>

        <section className="flex flex-col gap-3 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B2358] shadow-sm">
              <Star aria-hidden="true" className="h-5 w-5" />
            </span>
            <p className="text-sm font-extrabold text-[#0B2358]">
              {ACHIEVEMENTS_SUMMARY.totalSelections} Government Officers Shaped Since {ACHIEVEMENTS_SUMMARY.establishedYear}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/centers" className="rounded-lg border border-[#DBEAFE] bg-white px-3 py-2 text-[10px] font-bold text-[#0B2358] hover:bg-[#F8FAFC]">Explore 92 Centers</Link>
            <Link to="/courses" className="rounded-lg border border-[#DBEAFE] bg-white px-3 py-2 text-[10px] font-bold text-[#0B2358] hover:bg-[#F8FAFC]">View All Courses</Link>
          </div>
        </section>
      </div>
    </main>
  );
};
