import React, { useState } from 'react';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ResponsiveCategoryFilter } from '@/components/common/ResponsiveCategoryFilter';
import { NOTIFICATIONS, NOTIFICATION_CATEGORIES, NotificationItem } from '@/data/notifications';
import {
  Bell,
  AlertCircle,
  ExternalLink,
  Calendar,
  Building,
  CheckCircle2,
  Filter,
  X,
  Sparkles,
  ArrowRight,
  Clock,
  BadgeCheck,
  Tag,
} from 'lucide-react';

export const Notifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Notifications');
  const [selectedNotifModal, setSelectedNotifModal] = useState<NotificationItem | null>(null);

  const filtered = NOTIFICATIONS.filter((n) => {
    if (selectedCategory === 'All Notifications') return true;
    return n.category === selectedCategory;
  });

  // Helper to get category-specific accent colors matching the mockup
  const getCategoryAccent = (category: string) => {
    switch (category) {
      case 'Examination Notifications':
        return {
          border: 'border-l-[#1D4ED8]',
          badge: 'bg-blue-50 text-blue-700 border-blue-200',
          btn: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
        };
      case 'Government Job Notifications':
        return {
          border: 'border-l-emerald-600',
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          btn: 'bg-emerald-700 hover:bg-emerald-800',
        };
      case 'Academy Announcements':
        return {
          border: 'border-l-violet-600',
          badge: 'bg-violet-50 text-violet-700 border-violet-200',
          btn: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
        };
      default:
        return {
          border: 'border-l-amber-500',
          badge: 'bg-amber-50 text-amber-800 border-amber-200',
          btn: 'bg-[#102A78] hover:bg-[#174A9C]',
        };
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#F4F7FC] text-[#26344D] py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E5EAF2] min-h-[260px] sm:min-h-[300px] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[68%] lg:w-[62%] banner-image-fade select-none"
        >
          <img
            src="/images/notifications-banner.jpg"
            alt=""
            decoding="sync"
            className="w-full h-full object-contain object-right opacity-100"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FC] via-[#F4F7FC]/75 to-transparent md:from-[#F4F7FC] md:via-[#F4F7FC]/35 md:to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto space-y-4 text-left">
          <Breadcrumb
            items={[{ label: 'Notifications & Gazette' }]}
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E5EAF2] text-[#102A78] text-xs font-semibold uppercase tracking-widest shadow-2xs">
            <Bell className="w-4 h-4 text-[#E31B23] animate-bounce" />
            <span>Official Examination Notice Board</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#102A78]">
            Notifications & Public Announcements
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            Stay informed with verified alerts on TNPSC annual calendars, uniform services recruitment guidelines, UPSC application deadlines, and TAF statewide scholarship evaluations.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">

        {/* Transparency Disclosure Notice */}
        <div className="bg-[#F4F7FC] border-l-4 border-[#102A78] p-6 rounded-r-2xl border-y border-r border-[#E5EAF2] shadow-2xs text-left space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#102A78] text-sm">
            <CheckCircle2 className="w-5 h-5 text-[#102A78] shrink-0" />
            <span>Transparency & Verification Notice</span>
          </div>
          <p className="text-xs sm:text-sm text-[#26344D] leading-relaxed">
            All government examination schedules, hall ticket intimations, and recruitment notices compiled on this portal reflect official gazette announcements from statutory commissions (TNPSC, TNUSRB, UPSC, SSC, RRB). Demonstration items are explicitly identified. Aspirants are advised to cross-verify individual application statuses on official government commission websites.
          </p>
        </div>

        {/* Filter Bar (Dropdown on Mobile, Pill Row on Desktop) */}
        <ResponsiveCategoryFilter
          options={NOTIFICATION_CATEGORIES.map((cat) => ({ id: cat, label: cat }))}
          value={selectedCategory}
          onChange={setSelectedCategory}
          ariaLabel="Filter notifications"
        />

        {/* Notification Board List */}
        <div className="space-y-5 text-left">
          {filtered.map((item) => {
            const accent = getCategoryAccent(item.category);

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl p-6 sm:px-7 sm:py-6 border border-[#E5EAF2] border-l-[4px] ${accent.border} hover:border-[#102A78]/30 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group`}
              >
                {/* Left Content Column */}
                <div className="space-y-3 flex-1 min-w-0">
                  {/* Top Metadata Bar */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border ${accent.badge}`}
                    >
                      <Tag className="w-3 h-3" />
                      {item.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-md border ${
                        item.status === 'Urgent'
                          ? 'bg-red-50 text-[#E31B23] border-red-200'
                          : item.status === 'New'
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      <AlertCircle className="w-3 h-3" />
                      {item.status}
                    </span>

                    <span className="hidden sm:inline text-[#CBD5E1]">|</span>

                    <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Building className="w-3.5 h-3.5 text-[#64748B]" />
                      Issuing Authority:{' '}
                      <strong className="font-semibold text-[#1E293B]">
                        {item.officialSourceOrDepartment}
                      </strong>
                      <BadgeCheck className="w-4 h-4 text-[#1D4ED8] fill-blue-50 shrink-0" />
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="font-serif text-xl sm:text-[22px] font-bold text-[#0F172A] group-hover:text-[#102A78] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bottom Pills / Tags */}
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    {item.isOfficialDemonstration && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-800 bg-amber-50/80 border border-amber-200 px-2.5 py-1 rounded-lg">
                        Official Demo Advisory
                      </span>
                    )}
                    {item.importantDates?.slice(0, 3).map((dateItem, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-lg"
                      >
                        <Calendar className="w-3 h-3 text-[#64748B]" />
                        {dateItem.label}: <strong className="text-[#1E293B]">{dateItem.value}</strong>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Timestamp & Action Column */}
                <div className="w-full lg:w-auto shrink-0 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F1F5F9]">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#94A3B8]" />
                    {item.publishedDate}
                  </span>

                  <button
                    onClick={() => setSelectedNotifModal(item)}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl ${accent.btn} text-white text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-xs hover:shadow-sm whitespace-nowrap`}
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Details Modal */}
      {selectedNotifModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative border border-[#E5EAF2] text-left shadow-2xl">
            <button
              onClick={() => setSelectedNotifModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-[#102A78] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold text-[#102A78] tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F7FC] border border-[#E5EAF2]">
                  {selectedNotifModal.category}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#102A78] text-white">
                  {selectedNotifModal.status}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#102A78]">
                {selectedNotifModal.title}
              </h3>
              <p className="text-xs text-[#64748B] font-mono">
                {selectedNotifModal.officialSourceOrDepartment} • {selectedNotifModal.publishedDate}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-base font-bold text-[#102A78]">
                Notice Summary & Guidelines:
              </h4>
              <p className="text-sm text-[#26344D] leading-relaxed">
                {selectedNotifModal.description}
              </p>

              {selectedNotifModal.importantDates && (
                <div className="bg-[#F4F7FC] p-4 rounded-2xl border border-[#E5EAF2] space-y-2">
                  <span className="text-xs font-bold text-[#102A78] uppercase tracking-wider block">
                    Key Reference Data:
                  </span>
                  <div className="space-y-1.5 text-xs">
                    {selectedNotifModal.importantDates.map((item, i) => (
                      <div key={i} className="flex justify-between border-b border-[#E5EAF2] pb-1">
                        <span className="text-[#64748B]">{item.label}:</span>
                        <strong className="text-[#102A78]">{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedNotifModal(null)}
                className="px-6 py-2.5 rounded-xl bg-[#102A78] text-white text-xs font-bold uppercase tracking-wider"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};