import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { OFFICIAL_CONTACT } from '@/data/contact';
import { DISTRICT_LIST } from '@/data/branches';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  User,
  ArrowRight,
  Building2,
} from 'lucide-react';

const EXAM_TARGETS = [
  'TNPSC Group 1',
  'Group 2/2A',
  'Group 4',
  'UPSC CSE',
  'SI / Police',
  'Test Series',
  'Branch Transfer',
] as const;

const CONTACT_MODES = ['Phone Call', 'WhatsApp', 'In-Person Counseling'] as const;

const CALLBACK_SLOTS = [
  'Morning (9 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (4 PM – 8 PM)',
] as const;

export const Contact: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    examTarget: 'TNPSC Group 1',
    name: '',
    phone: '',
    email: '',
    district: 'Tenkasi',
    inquiryType: 'Course Admission & Batch Timings',
    contactMode: 'Phone Call',
    callbackSlot: 'Morning (9 AM – 12 PM)',
    message: '',
  });

  const [finderDistrict, setFinderDistrict] = useState('Tenkasi');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopy = (value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedPhone(value);
    setTimeout(() => setCopiedPhone(null), 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const hasDetails = Boolean(formData.name.trim() && formData.phone.trim());

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 text-left">
        {/* 1. Minimalist Header Row */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb items={[{ label: 'Contact Us' }]} />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Central Admissions Desk: Online</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#102A78]">
                Connect with TAF IAS Academy
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] max-w-2xl">
                Get in touch with our central coordinators or visit any of our 92 centers across Tamil Nadu.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                '16,000+ Officers Shaped since 2009',
                '92 Centers Across Tamil Nadu',
                '24/7 Aspirant Support Line',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E5EAF2] text-[11px] font-semibold text-[#26344D] shadow-2xs"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Top 3 Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Central Head Office */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF2] border-t-4 border-t-[#102A78] shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#102A78]">Central Head Office</h3>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                      Tenkasi HQ
                    </span>
                  </div>
                </div>
              </div>

              {/* Mini-map preview */}
              <div className="relative h-20 rounded-xl bg-gradient-to-br from-[#F4F7FC] to-[#E5EAF2]/70 border border-[#E5EAF2] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#102A78_1px,transparent_1px)] [background-size:12px_12px]" />
                <div className="relative flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-[#E5EAF2] shadow-2xs text-[11px] font-semibold text-[#102A78]">
                  <MapPin className="w-3.5 h-3.5 text-[#E31B23]" />
                  <span>Tenkasi • 627801</span>
                </div>
              </div>

              <p className="text-xs text-[#64748B] leading-relaxed">
                {OFFICIAL_CONTACT.headOffice.address}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={OFFICIAL_CONTACT.headOffice.googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold transition-colors"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/centers"
                className="block text-center text-xs font-semibold text-[#102A78] hover:text-[#174A9C] transition-colors"
              >
                Explore 92 Regional Centers ↗
              </Link>
            </div>
          </div>

          {/* Card 2: Official Helpline Numbers */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF2] border-t-4 border-t-amber-500 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#102A78]">Official Helpline Numbers</h3>
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active • 7:00 AM – 8:30 PM
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1 text-xs">
                {[
                  { label: 'Admissions Primary', value: OFFICIAL_CONTACT.phones.primary },
                  { label: 'Alternate Line', value: OFFICIAL_CONTACT.phones.secondary },
                  { label: 'General Inquiries', value: OFFICIAL_CONTACT.phones.inquiry },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E5EAF2]"
                  >
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-[#64748B]">
                        {item.label}
                      </span>
                      <a
                        href={`tel:${item.value}`}
                        className="font-bold text-[#102A78] hover:text-[#174A9C]"
                      >
                        {item.value}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="p-1.5 rounded-lg bg-white border border-[#E5EAF2] text-[#64748B] hover:text-[#102A78] transition-colors cursor-pointer"
                    >
                      {copiedPhone === item.value ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={`tel:${OFFICIAL_CONTACT.phones.primary}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Admissions Hotline</span>
            </a>
          </div>

          {/* Card 3: Email & WhatsApp Support */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF2] border-t-4 border-t-emerald-600 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#102A78]">Email &amp; WhatsApp Support</h3>
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    Response within 15 mins
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1 text-xs">
                <div className="px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5EAF2]">
                  <span className="block text-[10px] uppercase font-bold text-[#64748B]">Official Email</span>
                  <a
                    href={`mailto:${OFFICIAL_CONTACT.emails.headOffice}`}
                    className="font-semibold text-[#102A78] hover:text-[#174A9C] break-all"
                  >
                    {OFFICIAL_CONTACT.emails.headOffice}
                  </a>
                </div>
                <div className="px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5EAF2]">
                  <span className="block text-[10px] uppercase font-bold text-[#64748B]">Student Helpdesk</span>
                  <a
                    href={`mailto:${OFFICIAL_CONTACT.emails.general}`}
                    className="font-semibold text-[#102A78] hover:text-[#174A9C] break-all"
                  >
                    {OFFICIAL_CONTACT.emails.general}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={OFFICIAL_CONTACT.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-2xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp: {OFFICIAL_CONTACT.whatsapp.displayNumber}</span>
            </a>
          </div>
        </div>

        {/* 3. Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Enquiry Form (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF2] shadow-xs">
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-[#102A78] border border-[#E5EAF2]">
                Online Enquiry
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#102A78]">
                Send an Official Enquiry
              </h2>
              <p className="text-xs text-[#64748B]">
                Our academic coordinators will reach out via call or WhatsApp with detailed course brochures, fee schedules, and admission guidance.
              </p>
            </div>

            {/* 3-Step Progress Bar */}
            <div className="grid grid-cols-3 gap-2 my-6 p-3 rounded-xl bg-[#F8FAFC] border border-[#E5EAF2] text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#102A78]">
                <span className="w-5 h-5 rounded-full bg-[#102A78] text-white text-[11px] flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="truncate">Select Topic</span>
              </div>
              <div className={`flex items-center gap-2 font-semibold ${hasDetails ? 'text-[#102A78]' : 'text-[#64748B]'}`}>
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center shrink-0 ${
                    hasDetails ? 'bg-[#102A78] text-white' : 'bg-[#E5EAF2] text-[#64748B]'
                  }`}
                >
                  2
                </span>
                <span className="truncate">Your Details</span>
              </div>
              <div className={`flex items-center gap-2 font-semibold ${submitted ? 'text-emerald-700' : 'text-[#64748B]'}`}>
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center shrink-0 ${
                    submitted ? 'bg-emerald-600 text-white' : 'bg-[#E5EAF2] text-[#64748B]'
                  }`}
                >
                  3
                </span>
                <span className="truncate">Instant Callback</span>
              </div>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#102A78]">Enquiry Successfully Dispatched</h3>
                <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Your enquiry for <strong>{formData.examTarget}</strong> has been routed to the <strong>{formData.district}</strong> academic coordination desk.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#102A78] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Exam Target Chips */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider">
                    Exam Target
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EXAM_TARGETS.map((target) => {
                      const active = formData.examTarget === target;
                      return (
                        <button
                          key={target}
                          type="button"
                          onClick={() => setFormData({ ...formData, examTarget: target })}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#102A78] text-white shadow-2xs'
                              : 'bg-[#F8FAFC] text-[#26344D] border border-[#E5EAF2] hover:border-[#102A78]/40'
                          }`}
                        >
                          {target}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2-col Icon Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. S. Karthikeyan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none text-[#26344D]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none text-[#26344D]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none text-[#26344D]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      District / Center Location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none bg-white font-medium text-[#26344D]"
                      >
                        {DISTRICT_LIST.filter((d) => d !== 'All Districts').map((d) => (
                          <option key={d} value={d}>
                            {d} District
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none bg-white font-medium text-[#26344D]"
                    >
                      <option value="Course Admission & Batch Timings">Course Admission &amp; Batch Timings</option>
                      <option value="Residential Hostel Accommodation (Tenkasi/Thanjavur)">
                        Residential Hostel Accommodation (Tenkasi/Thanjavur)
                      </option>
                      <option value="Aamu Publication Books & Study Kit Purchase">
                        Aamu Publication Books &amp; Study Kit Purchase
                      </option>
                      <option value="Online Digital Live Class Portal">Online Digital Live Class Portal</option>
                      <option value="Scholarship Evaluation & Fee Concessions">
                        Scholarship Evaluation &amp; Fee Concessions
                      </option>
                      <option value="General Academic Counseling">General Academic Counseling</option>
                    </select>
                  </div>

                  {/* Segmented Preferred Contact Mode */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                      Preferred Contact Mode
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F8FAFC] border border-[#E5EAF2]">
                      {CONTACT_MODES.map((mode) => {
                        const active = formData.contactMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setFormData({ ...formData, contactMode: mode })}
                            className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer truncate ${
                              active
                                ? 'bg-[#102A78] text-white shadow-2xs'
                                : 'text-[#64748B] hover:text-[#102A78]'
                            }`}
                          >
                            {mode === 'In-Person Counseling' ? 'In-Person' : mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Optional Callback Slots */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider">
                    Optional Callback Slots
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CALLBACK_SLOTS.map((slot) => {
                      const active = formData.callbackSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormData({ ...formData, callbackSlot: slot })}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-[#102A78]/10 text-[#102A78] border border-[#102A78]'
                              : 'bg-[#F8FAFC] text-[#64748B] border border-[#E5EAF2] hover:border-[#102A78]/40'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#102A78] uppercase tracking-wider mb-1">
                    Your Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide details about your educational background, target examination, or queries..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none resize-none text-[#26344D]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span>Transmitting Enquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SUBMIT OFFICIAL ENQUIRY</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Your details are maintained under institutional privacy protocols.</span>
                </div>
              </form>
            )}
          </div>

          {/* Right: Sidebar Stack (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Operating Timings */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#102A78] font-serif font-bold text-lg">
                  <Clock className="w-5 h-5" />
                  <span>Operating Timings</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase">
                  OPEN NOW
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-semibold text-[#26344D]">
                  <span>7:00 AM – 8:30 PM</span>
                  <span className="text-emerald-600">Current: Open</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F4F7FC] overflow-hidden border border-[#E5EAF2]">
                  <div className="h-full w-3/4 rounded-full bg-emerald-500" />
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#64748B] border-t border-[#E5EAF2] pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#102A78]">Monday – Saturday</span>
                  <span>{OFFICIAL_CONTACT.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-[#102A78]">Sunday / Mock Tests</span>
                  <span>{OFFICIAL_CONTACT.hours.sunday}</span>
                </div>
              </div>
            </div>

            {/* Aspirant Help Desk WhatsApp Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100">
                    Aspirant Help Desk
                  </span>
                  <h3 className="font-serif text-xl font-bold leading-snug mt-0.5">
                    Instant Response for Aspirants
                  </h3>
                </div>
                <div className="flex -space-x-2 shrink-0">
                  {['AK', 'SR', 'MK'].map((initials) => (
                    <div
                      key={initials}
                      className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/60 flex items-center justify-center text-[10px] font-bold"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-emerald-50 leading-relaxed">
                Connect directly with academic counselors on WhatsApp for instant batch schedules, sample question banks, and center addresses.
              </p>

              <a
                href={OFFICIAL_CONTACT.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 text-xs font-bold uppercase tracking-wider transition-colors shadow-2xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>START WHATSAPP CHAT</span>
              </a>
            </div>

            {/* District Center Finder */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5EAF2] shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#102A78]">District Center Finder</h3>
                  <p className="text-xs text-[#64748B]">Find Your Nearest TAF Center</p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#F4F7FC] border border-[#E5EAF2] text-[#102A78] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-3">
                <select
                  value={finderDistrict}
                  onChange={(e) => setFinderDistrict(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#E5EAF2] focus:border-[#102A78] outline-none bg-[#F8FAFC] font-medium text-[#26344D]"
                >
                  {DISTRICT_LIST.filter((d) => d !== 'All Districts').map((d) => (
                    <option key={d} value={d}>
                      {d} District
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => navigate(`/centers?district=${encodeURIComponent(finderDistrict)}`)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#102A78] hover:bg-[#174A9C] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Find Nearest Branch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
