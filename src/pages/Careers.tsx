import React, { useMemo, useState } from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { PageBanner } from '@/components/common/PageBanner';
import { ModernDropdown } from '@/components/common/ResponsiveCategoryFilter';
import { CAREER_OPENINGS, CareerOpening } from '@/data/careers';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  BookOpen,
  Building2,
  HeartHandshake,
  Search,
  ChevronDown,
  Bookmark,
  Share2,
  Upload,
} from 'lucide-react';
import { OFFICIAL_CONTACT } from '@/data/contact';

const ROLE_FILTERS = ['All', 'Academic Faculty', 'Content & Research', 'Center Operations'] as const;

export const Careers: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All Locations');
  const [expandedJobs, setExpandedJobs] = useState<Record<string, boolean>>(() =>
    CAREER_OPENINGS[0] ? { [CAREER_OPENINGS[0].id]: true } : {}
  );
  const [savedJobs, setSavedJobs] = useState<Record<string, boolean>>({});
  const [applicantData, setApplicantData] = useState({
    name: '',
    phone: '',
    email: '',
    highestQualification: '',
    experienceYears: '',
    preferredLocation: '',
    coverNote: '',
  });

  const locationOptions = useMemo(() => {
    const locs = Array.from(new Set(CAREER_OPENINGS.map((j) => j.location)));
    return ['All Locations', ...locs].map((loc) => ({ id: loc, label: loc }));
  }, []);

  const filteredOpenings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREER_OPENINGS.filter((job) => {
      const matchesRole = roleFilter === 'All' || job.department === roleFilter;
      const matchesLocation = locationFilter === 'All Locations' || job.location === locationFilter;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q);
      return matchesRole && matchesLocation && matchesQuery;
    });
  }, [searchQuery, roleFilter, locationFilter]);

  const toggleAccordion = (id: string) => {
    setExpandedJobs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSaved = (id: string) => {
    setSavedJobs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (job: CareerOpening) => {
    if (navigator.share) {
      navigator.share({ title: job.title, text: `${job.title} — ${job.location}`, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${job.title} (${job.location}) - ${window.location.href}`).catch(() => {});
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplySubmitted(true);
  };

  return (
    <div className="w-full bg-[#F8FAFC]">
      {/* Banner */}
      <PageBanner imageSrc="/images/careers-banner.jpg" imageLayout="achievement">
          <Breadcrumb items={[{ label: 'Careers at TAF' }]} />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <Briefcase className="w-4 h-4 text-[#E31B23]" />
            <span>Join Our Academic Mission</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78] max-w-2xl">
            Careers at TAF IAS Academy
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-2xl leading-relaxed">
            Be part of Tamil Nadu's most impactful competitive educational institution. We invite dedicated subject educators, research scholars, and branch leadership professionals.
          </p>
      </PageBanner>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10 text-left">
        {/* 1. Value Cards (3-col grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF2] shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] border border-[#E5EAF2] text-[#102A78] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#102A78]">Academic Autonomy</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Design cutting-edge pedagogy with full editorial backing from Aamu Publication and state rank mentors.
              </p>
            </div>
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                Pedagogy
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF2] shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] border border-[#E5EAF2] text-[#102A78] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#102A78]">Statewide Placement</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Opportunities available at our Tenkasi Headquarters, Thanjavur residential campus, and 92 district hub centers.
              </p>
            </div>
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                92 Centers
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF2] shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] border border-[#E5EAF2] text-[#E31B23] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#102A78]">Mission of Impact</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Directly empower rural and first-generation graduate youth to step into prestigious government administrative roles.
              </p>
            </div>
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                Empower Youth
              </span>
            </div>
          </div>
        </div>

        {/* 2. Filter Bar */}
        <div className="bg-white rounded-2xl p-5 border border-[#E5EAF2] shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#102A78]">
                Active Career Openings
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#102A78] text-white text-xs font-bold">
                {filteredOpenings.length}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search role, subject, city..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none text-[#26344D] bg-[#F8FAFC]"
                />
              </div>
              <div className="sm:w-52">
                <ModernDropdown
                  options={locationOptions}
                  value={locationFilter}
                  onChange={setLocationFilter}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#E5EAF2]">
            {ROLE_FILTERS.map((role) => {
              const active = roleFilter === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#102A78] text-white shadow-2xs'
                      : 'bg-[#F4F7FC] text-[#26344D] hover:bg-[#E5EAF2]/70 border border-[#E5EAF2]'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Job Cards (2-col grid) */}
        {filteredOpenings.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-[#E5EAF2] text-center space-y-2">
            <p className="font-serif text-lg font-bold text-[#102A78]">No matching openings found</p>
            <p className="text-xs text-[#64748B]">Try clearing your search or selecting a different role/location filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {filteredOpenings.map((job) => {
              const isOpen = !!expandedJobs[job.id];
              const isSaved = !!savedJobs[job.id];
              return (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-6 border border-[#E5EAF2] hover:border-[#102A78]/30 shadow-xs hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                        {job.department}
                      </span>
                      <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-700 border border-slate-200">
                        {job.employmentType}
                      </span>
                      <span className="text-[11px] text-[#64748B] font-mono">
                        {job.vacanciesCount} Positions
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleSaved(job.id)}
                        aria-label="Bookmark job"
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#102A78] text-white border-[#102A78]'
                            : 'bg-[#F8FAFC] text-[#64748B] border-[#E5EAF2] hover:text-[#102A78]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShare(job)}
                        aria-label="Share job"
                        className="p-1.5 rounded-lg border bg-[#F8FAFC] text-[#64748B] border-[#E5EAF2] hover:text-[#102A78] transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-bold text-[#102A78] leading-snug">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#102A78]" />
                        {job.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#102A78]" />
                        Min Exp: {job.experienceRequired}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#26344D] leading-relaxed">
                    {job.description}
                  </p>

                  {/* Collapsible Accordions */}
                  <div className="border border-[#E5EAF2] rounded-xl overflow-hidden bg-[#F8FAFC]">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(job.id)}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#102A78] hover:bg-[#F4F7FC] transition-colors cursor-pointer"
                    >
                      <span>Key Responsibilities & Qualifications Required</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-2 space-y-3 border-t border-[#E5EAF2] bg-white text-xs">
                        <div className="space-y-1.5">
                          <strong className="text-[#102A78] uppercase tracking-wider block text-[11px]">
                            Key Responsibilities
                          </strong>
                          <ul className="space-y-1 text-[#64748B]">
                            {job.keyResponsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#102A78] shrink-0 mt-1.5" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-1.5 pt-2 border-t border-[#E5EAF2]">
                          <strong className="text-[#102A78] uppercase tracking-wider block text-[11px]">
                            Qualifications Required
                          </strong>
                          <ul className="space-y-1 text-[#64748B]">
                            {job.qualifications.map((q, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedJob(job);
                        setApplySubmitted(false);
                      }}
                      className="w-full py-2.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs"
                    >
                      APPLY NOW
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 4. Bottom Callout (General Resume Upload Only) */}
        <div className="bg-[#102A78] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              Don&apos;t see your subject? Submit your resume...
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              We continuously onboard passionate TNPSC/UPSC mentors, Tamil &amp; English content editors, and district coordinators across our 92 centers.
            </p>
          </div>
          <a
            href={`mailto:${OFFICIAL_CONTACT.emails.general}?subject=General%20Faculty%20%2F%20Staff%20Resume%20Submission`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#102A78] hover:bg-[#F4F7FC] text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-xs"
          >
            <Upload className="w-4 h-4" />
            <span>Submit General Resume</span>
          </a>
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 relative border border-[#E5EAF2] text-left shadow-2xl">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider">
                Position Application
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#102A78]">
                {selectedJob.title}
              </h3>
              <p className="text-xs text-[#64748B]">
                {selectedJob.department} • {selectedJob.location}
              </p>
            </div>

            {applySubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#102A78]">Application Received</h4>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                  Thank you, <strong>{applicantData.name}</strong>. Your profile for <strong>{selectedJob.title}</strong> has been logged into our central HR repository. Our academic council will reach you if your profile matches the screening parameters.
                </p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#102A78] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={applicantData.name}
                      onChange={(e) => setApplicantData({ ...applicantData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={applicantData.phone}
                      onChange={(e) => setApplicantData({ ...applicantData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={applicantData.email}
                      onChange={(e) => setApplicantData({ ...applicantData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Highest Qualification *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. M.A. Tamil / M.Sc / B.E."
                      value={applicantData.highestQualification}
                      onChange={(e) => setApplicantData({ ...applicantData, highestQualification: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Years of Relevant Experience *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 3 years coaching TNPSC"
                      value={applicantData.experienceYears}
                      onChange={(e) => setApplicantData({ ...applicantData, experienceYears: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                      Preferred Branch / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Tenkasi HO / Madurai"
                      value={applicantData.preferredLocation}
                      onChange={(e) => setApplicantData({ ...applicantData, preferredLocation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none text-[#26344D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102A78] uppercase tracking-wider mb-1">
                    Brief Statement of Purpose / Academic Highlights
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mention prior exam clearing records, publications, or teaching methodology..."
                    value={applicantData.coverNote}
                    onChange={(e) => setApplicantData({ ...applicantData, coverNote: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none resize-none text-[#26344D]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    Submit Application (Frontend Demo)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
