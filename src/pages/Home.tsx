import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { CoursesSection } from '@/components/home/CoursesSection';
import { WhyTafSection } from '@/components/home/WhyTafSection';
import { RankShowcaseSection } from '@/components/home/RankShowcaseSection';
import { CentersPreviewSection } from '@/components/home/CentersPreviewSection';
import { EventsPreviewSection } from '@/components/home/EventsPreviewSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { AdmissionEnquirySection } from '@/components/home/AdmissionEnquirySection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { DailyUtilityHub } from '@/components/home/DailyUtilityHub';
interface HomeProps {
  onOpenEnquiry: (courseName?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenEnquiry }) => {
  return (
    <main className="w-full">
      {/* SECTION 03 — HERO SECTION */}
      <HeroSection onOpenEnquiry={() => onOpenEnquiry()} />

      {/* SECTION 05 — EXPLORE OUR COURSES */}
      <CoursesSection onOpenEnquiry={onOpenEnquiry} />

      {/* SECTION 04 — INSTITUTIONAL ACHIEVEMENTS */}
      <StatsSection />

      {/* SECTION 06 — WHY TAF IAS ACADEMY */}
      <WhyTafSection />

      {/* SECTION 08 — OUR CENTERS */}
      <CentersPreviewSection />

      {/* SECTION 09 — EVENTS AND CELEBRATIONS */}
      <EventsPreviewSection />

      {/* SECTION 10 — STUDENT TESTIMONIALS */}
      <TestimonialsSection />

      {/* SECTION 07 — STUDENT ACHIEVEMENTS */}
      <RankShowcaseSection />

      {/* new section added*/}
      <DailyUtilityHub/>

      {/* SECTION 15 — FINAL CTA */}
      <FinalCtaSection onOpenEnquiry={() => onOpenEnquiry()} />

      {/* SECTION 14 — ADMISSION ENQUIRY */}
      <AdmissionEnquirySection />
    </main>
  );
};
