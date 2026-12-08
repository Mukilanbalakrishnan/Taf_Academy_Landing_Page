import React, { useState } from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { PageBanner } from '@/components/common/PageBanner';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
import { CURRENT_AFFAIRS } from '@/data/currentAffairs';
import {
  Sparkles,
  Tag,
  Download,
} from 'lucide-react';
import { OFFICIAL_CONTACT } from '@/data/contact';

export const CurrentAffairs: React.FC = () => {
  const [selectedCadence, setSelectedCadence] = useState<'ALL' | 'Daily' | 'Weekly' | 'Monthly'>('ALL');
  const [selectedCategory] = useState<string>('ALL');

  const filtered = CURRENT_AFFAIRS.filter((item) => {
    const matchCadence = selectedCadence === 'ALL' || item.cadence === selectedCadence;
    const matchCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchCadence && matchCategory;
  });

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Banner */}
      <PageBanner imageSrc="/images/current-affairs-banner.jpg" imageLayout="achievement">
          <Breadcrumb
            items={[{ label: 'Current Affairs Hub' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#E31B23]" />
            <span>Research & Editorial Wing</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
            Daily, Weekly & Monthly Current Affairs
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Syllabus-mapped bilingual intelligence tailored for TNPSC (Unit 8 & 9), UPSC Civil Services, Banking, and Central Government recruitments.
          </p>
      </PageBanner>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        
        {/* Cadence Selection Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.1)] text-left">
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#102A78] block">
              Select Current Affairs Edition
            </span>
            <ResponsiveCategoryFilter
              options={[
                { id: 'ALL', label: 'All Publications' },
                { id: 'Daily', label: 'Daily Bulletins' },
                { id: 'Weekly', label: 'Weekly Bulletins' },
                { id: 'Monthly', label: 'Monthly Bulletins' },
              ]}
              value={selectedCadence}
              onChange={(val) => setSelectedCadence(val as any)}
              ariaLabel="Select Current Affairs Edition"
            />
          </div>

          <div className="shrink-0">
            <a
              href={OFFICIAL_CONTACT.socialMedia.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xs border border-[#E6B422]/60"
            >
              <Download className="w-4 h-4 text-[#FFDE59]" />
              <span>Download Monthly PDF Dossier</span>
            </a>
          </div>
        </div>

        {/* Content Stream */}
        <div className="space-y-6 text-left">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 hover:border-[#102A78]/30 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.1)] hover:shadow-md transition-all space-y-4 group"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#B88E12] uppercase tracking-wider text-[11px]">
                    {item.category}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#EFF5FF] text-[#102A78] border border-[#DCE5F2]">
                    {item.cadence}
                  </span>
                </div>
                <span className="text-[#64748B] font-mono text-xs">
                  {item.dateLabel}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#102A78] group-hover:text-[#174A9C] transition-colors leading-snug">
                {item.title}
              </h2>

              {item.tamilTitle && (
                <p className="text-sm font-serif text-[#26344D]/80 italic">
                  {item.tamilTitle}
                </p>
              )}

              <p className="text-sm text-[#64748B] leading-relaxed">
                {item.summary}
              </p>

              {/* Key Bullet Points */}
              <div className="bg-[#F4F7FC] p-5 rounded-xl border border-[#E5EAF2] space-y-2">
                <span className="text-[11px] font-extrabold text-[#102A78] uppercase tracking-wider block">
                  Examination Relevance Points:
                </span>
                <ul className="space-y-1.5 text-xs text-[#26344D]">
                  {item.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#102A78] shrink-0 mt-1.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102A78] text-white text-[11px] font-bold">
                    <Tag className="w-3 h-3 text-[#FFDE59]" />
                    <span>{item.syllabusRelevance}</span>
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#102A78] text-white text-[11px] font-bold">
                    {item.source}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
};
