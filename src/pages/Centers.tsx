import React, { useState, useRef, useEffect } from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { MobileSliderControls } from '@/components/common/MobileSliderControls';
import { ModernDropdown } from '@/components/common/ResponsiveCategoryFilter';
import { BRANCHES, DISTRICT_LIST, NETWORK_SUMMARY } from '@/data/branches';
import { getBranchBanner } from '@/data/branchBanners';
import {
  MapPin,
  Phone,
  ExternalLink,
  Search,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { OFFICIAL_CONTACT } from '@/data/contact';

interface CentersPageProps {
  onOpenEnquiry: (courseName?: string, centerName?: string) => void;
}

const CARD_THEMES = [
  {
    glassBadge: 'bg-sky-500/75',
    pastelPill: 'bg-sky-100 text-[#0B2358]',
    linkText: 'text-sky-600 hover:text-sky-700',
    ctaBtn: 'bg-sky-500 hover:bg-sky-600',
  },
  {
    glassBadge: 'bg-blue-600/75',
    pastelPill: 'bg-blue-100 text-[#0B2358]',
    linkText: 'text-blue-600 hover:text-blue-700',
    ctaBtn: 'bg-blue-600 hover:bg-blue-700',
  },
  {
    glassBadge: 'bg-emerald-600/75',
    pastelPill: 'bg-emerald-100 text-[#0B2358]',
    linkText: 'text-emerald-600 hover:text-emerald-700',
    ctaBtn: 'bg-emerald-600 hover:bg-emerald-700',
  },
  {
    glassBadge: 'bg-amber-600/75',
    pastelPill: 'bg-amber-100 text-[#0B2358]',
    linkText: 'text-amber-600 hover:text-amber-700',
    ctaBtn: 'bg-amber-600 hover:bg-amber-700',
  },
  {
    glassBadge: 'bg-indigo-600/75',
    pastelPill: 'bg-indigo-100 text-[#0B2358]',
    linkText: 'text-indigo-600 hover:text-indigo-700',
    ctaBtn: 'bg-indigo-600 hover:bg-indigo-700',
  },
  {
    glassBadge: 'bg-rose-600/75',
    pastelPill: 'bg-rose-100 text-[#0B2358]',
    linkText: 'text-rose-600 hover:text-rose-700',
    ctaBtn: 'bg-rose-600 hover:bg-rose-700',
  },
];

export const Centers: React.FC<CentersPageProps> = ({ onOpenEnquiry }) => {
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [searchQuery, setSearchQuery] = useState('');
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedDistrict, searchQuery]);

  const filteredBranches = BRANCHES.filter((b) => {
    const matchesDistrict = selectedDistrict === 'All Districts' || b.district === selectedDistrict;
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDistrict && matchesSearch;
  });

  return (
    <div className="w-full bg-white">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#F4F7FC] text-[#26344D] py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E5EAF2] min-h-[260px] sm:min-h-[300px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%] lg:w-[64%] [mask-image:linear-gradient(to_right,transparent_0%,black_35%,black_100%)] select-none"
        >
          <img
            src="/images/centers-banner.jpg"
            alt=""
            decoding="sync"
            className="w-full h-full object-contain object-right opacity-100"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FC]/92 via-[#F4F7FC]/65 to-transparent md:hidden"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto space-y-4 text-left">
          <Breadcrumb
            items={[{ label: 'Our Centers' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <MapPin className="w-4 h-4 text-[#E31B23]" />
            <span>Statewide Reach • 38 Districts</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
            Our Centers & Branch Network
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Bringing elite civil service coaching, air-conditioned test halls, well-stocked libraries, and residential hostels directly to your hometown.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">

        {/* Verification Status Alert */}
        <div className="bg-[#F4F7FC] border-l-4 border-[#102A78] p-6 rounded-r-2xl border-y border-r border-[#E5EAF2] shadow-2xs text-left space-y-2">
          <div className="flex items-center gap-2 text-[#102A78] font-bold text-sm">
            <CheckCircle className="w-5 h-5 text-[#102A78] shrink-0" />
            <span>Official Network Verification Notice</span>
          </div>
          <p className="text-xs sm:text-sm text-[#26344D] leading-relaxed">
            The client specifies an expansive network of <strong>{NETWORK_SUMMARY.claimedCount} branch centers</strong> spanning all {NETWORK_SUMMARY.districtsCoveredCount} districts of Tamil Nadu. Currently, official contact coordinates for our core operational regional hubs and residential facilities are verified and listed below. Remaining sub-center directory records are undergoing formal verification.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#F4F7FC] p-6 rounded-3xl border border-[#E5EAF2] shadow-xs space-y-4 text-left">
          <h2 className="font-serif text-xl font-bold text-[#102A78]">
            Find Your Nearest TAF IAS Academy Branch
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by branch name, road, town or landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-[#E5EAF2] bg-white focus:border-[#102A78] focus:ring-1 focus:ring-[#102A78] outline-none transition-all text-[#26344D]"
              />
            </div>

            <div className="sm:col-span-5">
              <ModernDropdown
                options={DISTRICT_LIST.map((dist) => ({ id: dist, label: dist }))}
                value={selectedDistrict}
                onChange={setSelectedDistrict}
                ariaLabel="Filter by district"
                compact
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
            <span>Showing {filteredBranches.length} verified center locations</span>
            {selectedDistrict !== 'All Districts' && (
              <button
                onClick={() => setSelectedDistrict('All Districts')}
                className="text-[#102A78] hover:underline font-semibold cursor-pointer"
              >
                Reset to All Districts
              </button>
            )}
          </div>
        </div>

        {/* Mobile Slider Controls (visible on < md screens) */}
        <div className="space-y-4">
          <MobileSliderControls
            scrollRef={sliderRef}
            total={filteredBranches.length}
            label="Swipe centers"
            hideAbove="md"
          />

          {/* Branch Cards — Mobile 1-Card Auto-Slider + Slim Desktop 4-Column Stepped-Notch Photo Grid */}
          <div
            ref={sliderRef}
            className="flex md:grid md:grid-cols-3 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-none gap-0 md:gap-7 pb-5 pt-2 md:pb-0 md:pt-0 scroll-smooth"
          >
            {filteredBranches.map((branch, idx) => {
              const theme = CARD_THEMES[idx % CARD_THEMES.length];
              const notchBadgeText = branch.isHeadOffice
                ? 'Central Head Office'
                : branch.hasHostel
                  ? 'Residential Hostel'
                  : `${branch.district} Branch`;

              return (
                <div
                  key={branch.id}
                  className="w-full shrink-0 snap-center pr-5 pl-0.5 md:w-auto md:shrink md:p-0 flex"
                >
                  <div className="w-full max-w-[300px] mx-auto md:max-w-none rounded-2xl bg-white shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] hover:shadow-[0_18px_36px_-12px_rgba(15,23,42,0.2)] border border-slate-100 overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300 text-left group">
                    {/* Top Campus Photo Header with Stepped Notch Cutout */}
                    <div className="relative h-36 w-full overflow-hidden bg-white shrink-0">
                      <img
                        src={getBranchBanner(branch)}
                        alt={`${branch.district} regional landmark illustration`}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 will-change-transform"
                      />

                      {/* Bottom-Left Stepped White Notch & Pastel Tag */}
                      <div className="absolute -bottom-px left-0 z-10 max-w-[78%] rounded-tr-2xl bg-white pt-2 pr-3 pl-4">
                        <span
                          className={`inline-block ${theme.pastelPill} text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full truncate max-w-full`}
                        >
                          {notchBadgeText}
                        </span>
                      </div>
                    </div>

                    {/* Card Body: Slim Aligned Branch Details & Footer Bar */}
                    <div className="relative z-10 -mt-px bg-white px-4 pt-2 pb-4 flex-1 flex flex-col">
                      <h3 className="font-sans text-[15px] font-extrabold text-[#0B2358] group-hover:text-[#174A9C] transition-colors leading-snug mb-2.5">
                        {branch.name}
                      </h3>

                      <div className="space-y-1.5 text-[11px] text-slate-600 leading-relaxed mb-3">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{branch.address}</span>
                        </div>

                        <div className="flex items-center gap-2 font-semibold text-[#1E293B] flex-wrap">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <a href={`tel:${branch.phone}`} className="hover:underline tabular-nums">
                            {branch.phone}
                          </a>
                          {branch.alternatePhone && (
                            <>
                              <span className="text-slate-300">•</span>
                              <a href={`tel:${branch.alternatePhone}`} className="hover:underline tabular-nums">
                                {branch.alternatePhone}
                              </a>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{branch.timing}</span>
                        </div>
                      </div>

                      {branch.statusNotice && (
                        <p className="text-[10px] text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200 italic mb-3">
                          {branch.statusNotice}
                        </p>
                      )}

                      {/* Anchored Bottom Action Bar */}
                      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <a
                          href={branch.googleMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-[11px] font-bold ${theme.linkText} inline-flex items-center gap-1 transition-colors`}
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(undefined, branch.name)}
                          className={`${theme.ctaBtn} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded-lg transition-colors cursor-pointer shadow-xs`}
                        >
                          Branch Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tenkasi & Thanjavur Residential Hostel Spotlight */}
        <section className="bg-[#F4F7FC] text-[#26344D] rounded-3xl p-8 sm:p-12 border border-[#E5EAF2] space-y-6 text-left shadow-xs">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-[#102A78] uppercase tracking-widest">
              Dedicated Immersion Campuses
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#102A78]">
              Intensive Residential Hostels at Tenkasi & Thanjavur
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              For aspirants who require absolute focus away from home distractions, our residential campuses provide disciplined daily study schedules: 5:30 AM physical drills, nutritious home-style meals, round-the-clock air-conditioned reading halls, and regular night study test revisions.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => onOpenEnquiry(undefined, 'Tenkasi Residential Hostel')}
              className="px-6 py-3.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
            >
              Enquire for Hostel Admission
            </button>
            <a
              href={`tel:${OFFICIAL_CONTACT.phones.primary}`}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#102A78] text-xs font-bold uppercase tracking-wider border border-[#E5EAF2] transition-colors shadow-2xs"
            >
              Call Tenkasi Hostel Desk: {OFFICIAL_CONTACT.phones.primary}
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};
