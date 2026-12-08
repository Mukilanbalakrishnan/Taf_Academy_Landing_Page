import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  BookOpen,
  Award,
  ArrowRight,
} from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { OFFICIAL_CONTACT } from '@/data/contact';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F4F7FC] text-[#26344D] border-t border-[#E5EAF2]">
      {/* Top Banner: Institutional Trust Strip */}
      <div className="border-b border-[#E5EAF2] bg-[#F4F7FC] px-4 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1720px]">
          <div className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-[#DCE5F2] bg-gradient-to-r from-[#EFF6FF] via-white to-[#F8FAFC] p-4 shadow-[0_12px_34px_-26px_rgba(11,35,88,0.42)] sm:flex-row sm:items-center sm:px-5 sm:py-4">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-[#DBEAFE]/55 blur-3xl" />

            <div className="relative flex min-w-0 items-center gap-3.5 text-left sm:gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E6B422]/50 bg-white text-[#C69219] shadow-sm sm:h-14 sm:w-14">
                <Award className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#64748B] sm:text-[10px]">
                  A legacy of public service · Since 2009
                </p>
                <h4 className="font-serif text-base font-bold leading-tight tracking-tight text-[#0B2358] sm:text-lg">
                  16,000+ Government Officers Shaped
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-[#64748B] sm:text-xs">
                  Tamil Nadu's premier coaching ecosystem, trusted across all 38 districts.
                </p>
              </div>
            </div>

            <div className="relative flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center sm:gap-2.5">
              <Link
                to="/centers"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#D7E1EF] bg-white px-4 py-2 text-[11px] font-bold text-[#0B2358] shadow-sm transition-colors hover:border-[#AFC2DD] hover:bg-[#F8FAFC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2358] sm:text-xs"
              >
                <MapPin className="h-3.5 w-3.5 text-[#174A9C]" aria-hidden="true" />
                Explore 92 Centers
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#0B2358] px-4 py-2 text-[11px] font-bold text-white shadow-sm transition-colors hover:bg-[#174A9C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2358] sm:text-xs"
              >
                View All Courses
                <ArrowRight className="h-3.5 w-3.5 text-[#F2C85B]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap Grid */}
      <div className="w-full px-4 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-left">
          {/* Col 1: Institutional Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" />
            
            <p className="text-xs text-[#64748B] leading-relaxed max-w-sm pt-2">
              Established in August 2009 by visionary educator <strong>Mr. J. Aagasa Moorthy</strong> in Tenkasi, TAF IAS Academy has evolved into Tamil Nadu's foremost competitive coaching powerhouse.
            </p>

            <div className="pt-2 space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E31B23] shrink-0 mt-0.5" />
                <span className="text-[#26344D]">
                  {OFFICIAL_CONTACT.headOffice.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#174A9C] shrink-0" />
                <div className="flex flex-wrap gap-2 text-[#26344D]">
                  <a href={`tel:${OFFICIAL_CONTACT.phones.primary}`} className="font-semibold text-[#102A78] hover:text-[#E31B23] transition-colors">
                    {OFFICIAL_CONTACT.phones.primary}
                  </a>
                  <span>•</span>
                  <a href={`tel:${OFFICIAL_CONTACT.phones.secondary}`} className="font-semibold text-[#102A78] hover:text-[#E31B23] transition-colors">
                    {OFFICIAL_CONTACT.phones.secondary}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#174A9C] shrink-0" />
                <a href={`mailto:${OFFICIAL_CONTACT.emails.headOffice}`} className="text-[#102A78] hover:text-[#E31B23] font-medium transition-colors">
                  {OFFICIAL_CONTACT.emails.headOffice}
                </a>
              </div>
            </div>

            {/* Social & Channel Badges */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={OFFICIAL_CONTACT.socialMedia.youtubeMain}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white hover:bg-red-50 text-red-600 flex items-center justify-center transition-colors border border-[#E5EAF2]"
                aria-label="TAF IAS Academy Official YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href={OFFICIAL_CONTACT.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white hover:bg-emerald-50 text-emerald-600 flex items-center justify-center transition-colors border border-[#E5EAF2]"
                aria-label="Official WhatsApp Support"
              >
                <Send className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-[#64748B] font-medium">
                Official YouTube: @TAFIASACADEMY & @AamuPublication
              </span>
            </div>
          </div>

          {/* Col 2: Courses Sitemap */}
          <div className="space-y-3">
            <h5 className="font-serif text-sm font-bold text-[#102A78] uppercase tracking-wider border-b border-[#E5EAF2] pb-2">
              Competitive Programs
            </h5>
            <ul className="space-y-2 text-xs text-[#26344D]">
              <li>
                <Link to="/courses/tnpsc/group-1" className="hover:text-[#E31B23] transition-colors flex items-center justify-between">
                  <span>TNPSC Group 1</span>
                  <span className="text-[10px] text-[#174A9C] font-mono font-semibold">Prelims/Mains</span>
                </Link>
              </li>
              <li>
                <Link to="/courses/tnpsc/group-2" className="hover:text-[#E31B23] transition-colors">
                  TNPSC Group 2 & 2A
                </Link>
              </li>
              <li>
                <Link to="/courses/tnpsc/group-4" className="hover:text-[#E31B23] transition-colors">
                  TNPSC Group 4 & VAO
                </Link>
              </li>
              <li>
                <Link to="/courses/tnsurb/si" className="hover:text-[#E31B23] transition-colors flex items-center justify-between">
                  <span>TNSURB Police SI</span>
                  <span className="text-[10px] text-[#174A9C] font-mono font-semibold">Taluk/AR</span>
                </Link>
              </li>
              <li>
                <Link to="/courses/tnsurb/pc" className="hover:text-[#E31B23] transition-colors">
                  TNSURB Police Constable
                </Link>
              </li>
              <li>
                <Link to="/courses/upsc" className="hover:text-[#E31B23] transition-colors">
                  UPSC Civil Services (IAS/IPS)
                </Link>
              </li>
              <li>
                <Link to="/courses/junior-ias" className="hover:text-[#E31B23] transition-colors">
                  Junior IAS (School & College)
                </Link>
              </li>
              <li>
                <Link to="/courses/banking" className="hover:text-[#E31B23] transition-colors">
                  Banking (IBPS / SBI)
                </Link>
              </li>
              <li>
                <Link to="/courses/ssc" className="hover:text-[#E31B23] transition-colors">
                  SSC (CGL / CHSL)
                </Link>
              </li>
              <li>
                <Link to="/courses/rrb" className="hover:text-[#E31B23] transition-colors">
                  RRB Railways (NTPC / ALP)
                </Link>
              </li>
              <li>
                <Link to="/courses/online" className="text-[#102A78] hover:text-[#E31B23] transition-colors font-bold">
                  Online Interactive Batches
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Institutional Links */}
          <div className="space-y-3">
            <h5 className="font-serif text-sm font-bold text-[#102A78] uppercase tracking-wider border-b border-[#E5EAF2] pb-2">
              Institution & Centers
            </h5>
            <ul className="space-y-2 text-xs text-[#26344D]">
              <li>
                <Link to="/about" className="hover:text-[#E31B23] transition-colors">
                  About TAF IAS Academy
                </Link>
              </li>
              <li>
                <Link to="/about#founder" className="hover:text-[#E31B23] transition-colors">
                  Founder — J. Aagasa Moorthy
                </Link>
              </li>
              <li>
                <Link to="/about#journey" className="hover:text-[#E31B23] transition-colors">
                  Our 15+ Years Journey
                </Link>
              </li>
              <li>
                <Link to="/about#vision-mission" className="hover:text-[#E31B23] transition-colors">
                  Vision and Mission
                </Link>
              </li>
              <li>
                <Link to="/centers" className="hover:text-[#E31B23] transition-colors flex items-center justify-between font-semibold text-[#102A78]">
                  <span>92 Centers Directory</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 text-[#102A78]">Network</span>
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="hover:text-[#E31B23] transition-colors">
                  Rank List & State Toppers
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#E31B23] transition-colors">
                  Functions & 18th Year Celebration
                </Link>
              </li>
              <li>
                <Link to="/events#achievers" className="hover:text-[#E31B23] transition-colors">
                  Achiever Felicitation Program
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#E31B23] transition-colors">
                  Careers at TAF
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Academic Resources */}
          <div className="space-y-3">
            <h5 className="font-serif text-sm font-bold text-[#102A78] uppercase tracking-wider border-b border-[#E5EAF2] pb-2">
              Academic Resources
            </h5>
            <ul className="space-y-2 text-xs text-[#26344D]">
              <li>
                <Link to="/books" className="hover:text-[#E31B23] transition-colors flex items-center justify-between">
                  <span>Aamu Publication Books</span>
                  <BookOpen className="w-3.5 h-3.5 text-[#174A9C]" />
                </Link>
              </li>
              <li>
                <Link to="/current-affairs" className="hover:text-[#E31B23] transition-colors">
                  Daily Current Affairs Bulletin
                </Link>
              </li>
              <li>
                <Link to="/current-affairs" className="hover:text-[#E31B23] transition-colors">
                  Weekly & Monthly Compilations
                </Link>
              </li>
              <li>
                <Link to="/notifications" className="hover:text-[#E31B23] transition-colors flex items-center justify-between text-[#102A78] font-semibold">
                  <span>Exam Notifications Board</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-100 text-[#E31B23] font-bold animate-pulse">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#E31B23] transition-colors">
                  Preparation Strategy Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E31B23] transition-colors">
                  Contact Us & Branch Map
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Network Attribution */}
        <div className="mt-10 pt-6 border-t border-[#E5EAF2] text-[11px] text-[#64748B] text-left">
          <p>
            TAF IAS Academy • Central Head Office: Tenkasi, Tamil Nadu • 92 Branches Statewide • Official Study Publications by Aamu Publication.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="mt-6 pt-6 border-t border-[#E5EAF2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © {new Date().getFullYear()} TAF IAS Academy. All Rights Reserved. Founded by Mr. J. Aagasa Moorthy.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-[#102A78] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-[#102A78] transition-colors">Terms of Admission</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#102A78] transition-colors">Anti-Ragging & Campus Rules</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
