import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  FileDown,
  ChevronDown,
  Flame,
  CheckCircle2,
  BellRing,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react';

type ExamFilter = 'ALL' | 'TNPSC' | 'UPSC' | 'SSC_RRB' | 'POLICE_SI';
type LangMode = 'EN' | 'TA';

interface CurrentAffairItem {
  id: string;
  tag: string;
  examCategory: Exclude<ExamFilter, 'ALL'>;
  titleEn: string;
  titleTa: string;
  bulletsEn: string[];
  bulletsTa: string[];
  readTimeEn: string;
  readTimeTa: string;
}

interface McqOption {
  id: 'A' | 'B' | 'C' | 'D';
  textEn: string;
  textTa: string;
}

interface NotificationItem {
  id: string;
  statusType: 'ONGOING' | 'HALL_TICKET' | 'RESULT' | 'UPCOMING';
  badgeEn: string;
  badgeTa: string;
  badgeStyle: string;
  accentBorderStyle: string;
  titleEn: string;
  titleTa: string;
  metaEn: string;
  metaTa: string;
  actionEn: string;
  actionTa: string;
  to: string;
}

const EXAM_FILTERS: { key: ExamFilter; labelEn: string; labelTa: string }[] = [
  { key: 'ALL', labelEn: 'All Exams', labelTa: 'அனைத்து தேர்வுகள்' },
  { key: 'TNPSC', labelEn: 'TNPSC', labelTa: 'TNPSC' },
  { key: 'UPSC', labelEn: 'UPSC', labelTa: 'UPSC' },
  { key: 'SSC_RRB', labelEn: 'SSC & RRB', labelTa: 'SSC & RRB' },
  { key: 'POLICE_SI', labelEn: 'Police & SI', labelTa: 'காவல் & SI' },
];

const CURRENT_AFFAIRS: CurrentAffairItem[] = [
  {
    id: 'keeladi-x',
    tag: 'TAMIL NADU',
    examCategory: 'TNPSC',
    titleEn: 'Keeladi Phase X Excavations: New Sangam Age Artifacts Uncovered',
    titleTa: 'கீழடி Phase X அகழாய்வு: புதிய சங்ககால தொல்பொருட்கள் கண்டறியப்பட்டன',
    bulletsEn: [
      'Excavation uncovers water management conduits, carnelian beads, and inscribed Tamil-Brahmi potsherds.',
      'Provides direct evidence of ancient urban civilization in Tamil Nadu.',
    ],
    bulletsTa: [
      'நீர் மேலாண்மைக் கால்வாய்கள், கார்னீலியன் மணிகள் மற்றும் தமிழ்-பிராமி எழுத்துப் பொறித்த ஓடுகள் கண்டறியப்பட்டுள்ளன.',
      'தமிழ்நாட்டின் பண்டைய நகர்ப்புற நாகரிகத்திற்கு நேரடி சான்றாக அமைகிறது.',
    ],
    readTimeEn: 'Read Analysis • 3 min read',
    readTimeTa: 'விரிவான விளக்கம் • 3 நிமிட வாசிப்பு',
  },
  {
    id: 'sc-eligibility',
    tag: 'NATIONAL',
    examCategory: 'UPSC',
    titleEn: 'Supreme Court Ruling on Civil Services Examination Eligibility Criteria',
    titleTa: 'குடிமைப்பணித் தேர்வு தகுதி வரம்பு குறித்த உச்ச நீதிமன்றத் தீர்ப்பு',
    bulletsEn: [
      'Key takeaway: Court clarifies age relaxation and attempt limits for special categories.',
      'Relevant for General Studies Paper II & exam notification rules.',
    ],
    bulletsTa: [
      'முக்கிய அம்சம்: சிறப்புப் பிரிவினருக்கான வயதுத் தளர்வு மற்றும் வாய்ப்பு வரம்புகளை நீதிமன்றம் தெளிவுபடுத்தியது.',
      'பொது அறிவு தாள்-II மற்றும் தேர்வு அறிவிப்பு விதிகளுக்கு முக்கியமானது.',
    ],
    readTimeEn: 'Read Analysis • 2 min read',
    readTimeTa: 'விரிவான விளக்கம் • 2 நிமிட வாசிப்பு',
  },
  {
    id: 'rbi-repo',
    tag: 'ECONOMY',
    examCategory: 'SSC_RRB',
    titleEn: 'RBI Monetary Policy Review: Repo Rate Maintained at 6.50%',
    titleTa: 'ஆர்பிஐ பணவியல் கொள்கை ஆய்வு: ரெப்போ விகிதம் 6.50% ஆக நீட்டிப்பு',
    bulletsEn: [
      'Concise impact highlight: Repo rate is maintained at 6.50% to anchor inflation stability.',
      'Important banking and Indian economy update for upcoming competitive exams.',
    ],
    bulletsTa: [
      'முக்கிய தாக்கம்: பணவீக்க நிலைத்தன்மைக்காக ரெப்போ விகிதம் 6.50% ஆக பராமரிக்கப்படுகிறது.',
      'போட்டித் தேர்வுகளுக்கான முக்கிய பொருளாதார & வங்கித் தகவல்.',
    ],
    readTimeEn: 'Read Analysis • 2 min read',
    readTimeTa: 'விரிவான விளக்கம் • 2 நிமிட வாசிப்பு',
  },
];

const MCQ_QUESTION = {
  topicEn: 'Indian Polity & Constitution (Article 14–18)',
  topicTa: 'இந்திய அரசியலமைப்பு (பிரிவு 14–18)',
  questionEn:
    'Q. Which article of the Indian Constitution guarantees Equality of Opportunity in public employment?',
  questionTa:
    'Q. பொது வேலைவாய்ப்பில் வாய்ப்புச் சமத்துவத்திற்கு உத்தரவாதம் அளிக்கும் இந்திய அரசியலமைப்புப் பிரிவு எது?',
  options: [
    {
      id: 'A',
      textEn: 'Article 14 — Equality before law',
      textTa: 'பிரிவு 14 — சட்டத்தின் முன் அனைவரும் சமம்',
    },
    {
      id: 'B',
      textEn: 'Article 15 — Prohibition of discrimination',
      textTa: 'பிரிவு 15 — பாகுபாட்டைத் தடை செய்தல்',
    },
    {
      id: 'C',
      textEn: 'Article 16 — Equality of opportunity in public employment',
      textTa: 'பிரிவு 16 — பொது வேலைவாய்ப்பில் வாய்ப்புச் சமத்துவம்',
    },
    {
      id: 'D',
      textEn: 'Article 17 — Abolition of untouchability',
      textTa: 'பிரிவு 17 — தீண்டாமை ஒழிப்பு',
    },
  ] as McqOption[],
  correctId: 'C' as const,
  explanationEn:
    '84% of aspirants answered correctly today • Explanation: Article 16 guarantees equal opportunity for all citizens in matters of public employment.',
  explanationTa:
    'இன்று 84% தேர்வர்கள் சரியாக பதிலளித்துள்ளனர் • விளக்கம்: பொது வேலைவாய்ப்பில் அனைத்து குடிமக்களுக்கும் சம வாய்ப்பை பிரிவு 16 உறுதி செய்கிறது.',
};

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'tnpsc-g4',
    statusType: 'ONGOING',
    badgeEn: 'ONGOING APPLY',
    badgeTa: 'விண்ணப்பம் நடப்பில் உள்ளது',
    badgeStyle: 'bg-amber-100 text-amber-900 border-amber-200',
    accentBorderStyle: 'border-l-4 border-l-amber-400',
    titleEn: 'TNPSC Group 4 & VAO Recruitment 2026',
    titleTa: 'TNPSC குரூப் 4 & VAO ஆட்சேர்ப்பு 2026',
    metaEn: 'Last Date: Dec 28, 2026',
    metaTa: 'கடைசி தேதி: டிச 28, 2026',
    actionEn: 'Apply Online',
    actionTa: 'விண்ணப்பிக்க',
    to: '/notifications',
  },
  {
    id: 'tnusrb-si',
    statusType: 'HALL_TICKET',
    badgeEn: 'HALL TICKET OUT',
    badgeTa: 'நுழைவுச் சீட்டு வெளியீடு',
    badgeStyle: 'bg-orange-100 text-orange-900 border-orange-200',
    accentBorderStyle: 'border-l-4 border-l-orange-500',
    titleEn: 'TNUSRB Sub-Inspector (SI) Exam 2026',
    titleTa: 'TNUSRB உதவி ஆய்வாளர் (SI) தேர்வு 2026',
    metaEn: 'Download available',
    metaTa: 'பதிவிறக்கம் செய்யலாம்',
    actionEn: 'Download Hall Ticket',
    actionTa: 'நுழைவுச் சீட்டு',
    to: '/notifications',
  },
  {
    id: 'tnpsc-g1',
    statusType: 'RESULT',
    badgeEn: 'RESULT OUT',
    badgeTa: 'தேர்வு முடிவு வெளியீடு',
    badgeStyle: 'bg-red-600 text-white border-red-700',
    accentBorderStyle: 'border-l-4 border-l-red-600',
    titleEn: 'TNPSC Group 1 Preliminary Examination',
    titleTa: 'TNPSC குரூப் 1 முதல்நிலைத் தேர்வு',
    metaEn: 'Cut-off & Marks list published',
    metaTa: 'கட்-ஆஃப் & மதிப்பெண் பட்டியல் வெளியீடு',
    actionEn: 'Check Merit List',
    actionTa: 'பட்டியலைக் காண்க',
    to: '/notifications',
  },
  {
    id: 'upsc-cse',
    statusType: 'UPCOMING',
    badgeEn: 'UPCOMING',
    badgeTa: 'விரைவில்',
    badgeStyle: 'bg-blue-100 text-[#102A78] border-blue-200',
    accentBorderStyle: 'border-l-4 border-l-[#174A9C]',
    titleEn: 'UPSC Civil Services (IAS/IFS) Notification 2026',
    titleTa: 'UPSC குடிமைப்பணி (IAS/IFS) அறிவிப்பு 2026',
    metaEn: 'Expected Release: Jan 2027',
    metaTa: 'எதிர்பார்க்கப்படும் தேதி: ஜன 2027',
    actionEn: 'View Details',
    actionTa: 'விவரங்கள்',
    to: '/notifications',
  },
];

export const DailyUtilityHub: React.FC = () => {
  const [lang, setLang] = useState<LangMode>('EN');
  const [activeFilter, setActiveFilter] = useState<ExamFilter>('ALL');
  const [expandedNewsId, setExpandedNewsId] = useState<string | null>('keeladi-x');
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>('C');
  const [submitted, setSubmitted] = useState<boolean>(true);

  const filteredNews = useMemo(() => {
    if (activeFilter === 'ALL') return CURRENT_AFFAIRS;
    const matches = CURRENT_AFFAIRS.filter((item) => item.examCategory === activeFilter);
    return matches.length > 0 ? matches : CURRENT_AFFAIRS;
  }, [activeFilter]);

  const isCorrect = selectedOption === MCQ_QUESTION.correctId;

  return (
    <section
      id="daily-utility-hub"
      className="relative bg-[#F8FAFD] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-b border-[#E5EAF2] overflow-hidden"
    >
      {/* Subtle Academic Grid Background on Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DCE5F2 1px, transparent 1px), linear-gradient(to bottom, #DCE5F2 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.65), transparent)',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.65), transparent)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFDE59]/35 border border-[#E6C229]/50 text-[#102A78] text-xs font-extrabold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#174A9C]" />
              <span>
                {lang === 'EN' ? 'DAILY ASPIRANT UTILITY HUB' : 'தினசரி தேர்வர்கள் பயன் மையம்'}
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-black text-[#102A78] tracking-tight leading-tight">
              {lang === 'EN'
                ? 'Stay Ahead with Daily Study & Practice'
                : 'தினசரி படிப்பு & பயிற்சியுடன் முன்னேறுங்கள்'}
            </h2>

            <p className="text-xs sm:text-sm text-[#475569] font-medium mt-1.5">
              {lang === 'EN'
                ? 'Your daily 10-minute prep ritual: Current affairs, interactive practice quiz, and official exam notifications.'
                : 'தினசரி 10 நிமிடப் பயிற்சி: நடப்பு நிகழ்வுகள், வினாடி-வினா மற்றும் தேர்வு அறிவிப்புகள்.'}
            </p>
          </div>

          {/* Right Controls: Language Toggle + Date + Exam Filters */}
          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs sm:text-sm font-bold text-[#102A78]">
                {lang === 'EN' ? 'Today: December 10, 2026' : 'இன்று: டிசம்பர் 10, 2026'}
              </span>

              <div className="inline-flex items-center rounded-xl bg-white p-1 border border-[#D8E2EE] shadow-2xs">
                <button
                  type="button"
                  onClick={() => setLang('TA')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    lang === 'TA'
                      ? 'bg-[#102A78] text-white shadow-xs'
                      : 'text-[#334155] hover:bg-slate-100'
                  }`}
                >
                  தமிழ்
                </button>
                <button
                  type="button"
                  onClick={() => setLang('EN')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    lang === 'EN'
                      ? 'bg-[#102A78] text-white shadow-xs'
                      : 'text-[#334155] hover:bg-slate-100'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {EXAM_FILTERS.map((filter) => {
                const active = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#102A78] text-white border-[#102A78] shadow-xs'
                        : 'bg-white text-[#1E293B] border-[#DCE4EE] hover:border-[#174A9C]/50 hover:bg-blue-50/50'
                    }`}
                  >
                    {lang === 'EN' ? filter.labelEn : filter.labelTa}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Three-Column Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* COLUMN 1: DAILY CURRENT AFFAIRS (BILINGUAL) */}
          <div className="rounded-3xl bg-white border border-[#DCE5F0] shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-between">
            <div>
              {/* Deep Navy Header Banner */}
              <div className="bg-[#0B1E5B] text-white px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FFDE59] flex items-center justify-center shrink-0">
                  <CalendarDays className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm sm:text-[15px] font-extrabold tracking-tight uppercase truncate">
                    {lang === 'EN'
                      ? 'DAILY CURRENT AFFAIRS (BILINGUAL)'
                      : 'தினசரி நடப்பு நிகழ்வுகள் (இருமொழி)'}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100/90 mt-0.5">
                    <span>{lang === 'EN' ? "Download Today's PDF" : 'இன்றைய PDF'}</span>
                    <button
                      type="button"
                      onClick={() => setLang('TA')}
                      className="inline-flex items-center gap-1 font-bold text-[#FFDE59] hover:underline cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>[PDF Tamil]</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('EN')}
                      className="inline-flex items-center gap-1 font-bold text-[#FFDE59] hover:underline cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>[PDF English]</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* News Cards */}
              <div className="p-5 space-y-3">
                {filteredNews.map((item) => {
                  const isOpen = expandedNewsId === item.id;
                  const bullets = lang === 'EN' ? item.bulletsEn : item.bulletsTa;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-3.5 transition-all ${
                        isOpen
                          ? 'bg-[#F8FBFF] border-[#C5D8F0] shadow-2xs'
                          : 'bg-white border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedNewsId(isOpen ? null : item.id)}
                        className="w-full text-left flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-[#334155] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                            {item.tag}
                          </span>
                          <h4 className="font-sans text-sm font-bold text-[#0F172A] leading-snug">
                            {lang === 'EN' ? item.titleEn : item.titleTa}
                          </h4>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="mt-2 space-y-1 text-xs text-[#334155] leading-relaxed list-disc pl-4">
                          {bullets.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-2 text-[11px] font-semibold text-[#174A9C]">
                        {lang === 'EN' ? item.readTimeEn : item.readTimeTa}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link
                to="/current-affairs"
                className="w-full py-3 px-4 rounded-xl border border-[#CBD5E1] hover:border-[#102A78] hover:bg-[#102A78] text-[#102A78] hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <span>
                  {lang === 'EN' ? 'Explore All Current Affairs' : 'அனைத்து நடப்பு நிகழ்வுகள்'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* COLUMN 2: 1-MINUTE DAILY MCQ QUIZ */}
          <div className="rounded-3xl bg-white border-2 border-[#E6C229] shadow-lg hover:shadow-xl transition-shadow overflow-hidden flex flex-col justify-between">
            <div>
              {/* Gold-Trimmed Deep Navy Header */}
              <div className="bg-gradient-to-r from-[#0B1E5B] via-[#102A78] to-[#174A9C] text-white px-5 py-4 flex items-center justify-between gap-2 border-b-2 border-[#FFDE59]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Award className="w-5 h-5 text-[#FFDE59] shrink-0" strokeWidth={2.2} />
                  <h3 className="font-sans text-sm sm:text-[15px] font-extrabold tracking-tight uppercase truncate">
                    {lang === 'EN' ? '1-MINUTE DAILY MCQ QUIZ' : '1 நிமிட தினசரி வினாடி-வினா'}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFDE59] text-[#0B1E5B] text-[11px] font-extrabold shrink-0">
                  <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
                  <span>{lang === 'EN' ? '12-Day Streak!' : '12 நாள் தொடர்ச்சி!'}</span>
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-extrabold text-[#0F172A]">
                    {lang === 'EN' ? "Today's Daily Challenge" : 'இன்றைய தினசரி சவால்'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800">
                    <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                    <span>{lang === 'EN' ? '12-Day Streak!' : '12 நாள் தொடர்ச்சி!'}</span>
                  </span>
                </div>

                <span className="inline-block px-3 py-1 rounded-full bg-amber-100/80 text-amber-950 text-xs font-bold mb-3">
                  {lang === 'EN' ? MCQ_QUESTION.topicEn : MCQ_QUESTION.topicTa}
                </span>

                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-3.5 mb-3">
                  <p className="text-sm font-bold text-[#0F172A] leading-snug">
                    {lang === 'EN' ? MCQ_QUESTION.questionEn : MCQ_QUESTION.questionTa}
                  </p>
                </div>

                <div className="space-y-2">
                  {MCQ_QUESTION.options.map((opt) => {
                    const isSelected = selectedOption === opt.id;
                    const showCorrectState = submitted && opt.id === MCQ_QUESTION.correctId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedOption(opt.id);
                          setSubmitted(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-semibold flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                          showCorrectState
                            ? 'bg-emerald-50/90 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/30'
                            : isSelected
                            ? 'bg-blue-50/70 border-[#174A9C] text-[#102A78]'
                            : 'bg-white border-slate-200 text-[#1E293B] hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 border ${
                              showCorrectState
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : isSelected
                                ? 'bg-[#102A78] text-white border-[#102A78]'
                                : 'bg-slate-50 text-slate-600 border-slate-300'
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span>{lang === 'EN' ? opt.textEn : opt.textTa}</span>
                        </div>

                        {showCorrectState && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 space-y-2.5">
                    <p className="text-xs text-[#475569] leading-relaxed font-medium">
                      {isCorrect
                        ? lang === 'EN'
                          ? MCQ_QUESTION.explanationEn
                          : MCQ_QUESTION.explanationTa
                        : lang === 'EN'
                        ? 'Review Article 16 for equality of opportunity in public employment, then submit again.'
                        : 'பொது வேலைவாய்ப்பில் சம வாய்ப்புக்கான பிரிவு 16-ஐச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setSubmitted(true)}
                        disabled={!selectedOption}
                        className="px-4 py-2 rounded-xl bg-[#102A78] hover:bg-[#174A9C] disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                      >
                        {lang === 'EN' ? 'Submit Answer' : 'விடையை சமர்ப்பி'}
                      </button>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-bold">
                        <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                        <span>
                          {lang === 'EN'
                            ? 'Score: +10 Points • Daily Streak Active'
                            : 'புள்ளிகள்: +10 • தொடர்ச்சி செயலில் உள்ளது'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {!submitted && (
                  <div className="mt-3.5 flex justify-start">
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      disabled={!selectedOption}
                      className="px-4 py-2 rounded-xl bg-[#102A78] hover:bg-[#174A9C] disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                    >
                      {lang === 'EN' ? 'Submit Answer' : 'விடையை சமர்ப்பி'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link
                to="/courses"
                className="w-full py-3 px-4 rounded-xl border border-[#CBD5E1] hover:border-[#102A78] hover:bg-[#102A78] text-[#102A78] hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <span>
                  {lang === 'EN' ? 'Take Full Mock Test Series' : 'முழு மாதிரித் தேர்வுத் தொடர்'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* COLUMN 3: LIVE EXAM NOTIFICATION TICKER */}
          <div className="rounded-3xl bg-white border border-[#DCE5F0] shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-between">
            <div>
              {/* Deep Navy Header Banner */}
              <div className="bg-[#0B1E5B] text-white px-5 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FFDE59] flex items-center justify-center shrink-0">
                  <BellRing className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm sm:text-[15px] font-extrabold tracking-tight uppercase truncate">
                    {lang === 'EN'
                      ? 'LIVE EXAM NOTIFICATION TICKER'
                      : 'நேரடி தேர்வு அறிவிப்புகள்'}
                  </h3>
                  <p className="text-xs text-blue-100/90 mt-0.5">
                    {lang === 'EN'
                      ? 'Live Updates • Official Releases'
                      : 'நேரடி தகவல்கள் • அதிகாரப்பூர்வ வெளியீடுகள்'}
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-3">
                {NOTIFICATIONS.map((notif) => (
                  <div
                    key={notif.id}
                    className={`rounded-2xl border border-slate-200/90 hover:border-[#174A9C]/40 bg-[#FAFBFD] hover:bg-white p-3.5 transition-all ${notif.accentBorderStyle}`}
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md border text-[10px] font-extrabold uppercase tracking-wider mb-1.5 ${notif.badgeStyle}`}
                    >
                      {lang === 'EN' ? notif.badgeEn : notif.badgeTa}
                    </span>

                    <h4 className="font-sans text-sm font-bold text-[#0F172A] leading-snug">
                      {lang === 'EN' ? notif.titleEn : notif.titleTa}
                    </h4>

                    <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#64748B] font-medium">
                        {lang === 'EN' ? notif.metaEn : notif.metaTa}
                      </span>
                      <Link
                        to={notif.to}
                        className="font-bold text-[#174A9C] hover:underline inline-flex items-center gap-1 shrink-0"
                      >
                        <span>{lang === 'EN' ? notif.actionEn : notif.actionTa}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link
                to="/notifications"
                className="w-full py-3 px-4 rounded-xl border border-[#CBD5E1] hover:border-[#102A78] hover:bg-[#102A78] text-[#102A78] hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
              >
                <span>
                  {lang === 'EN'
                    ? 'View All Notifications & Dates'
                    : 'அனைத்து அறிவிப்புகள் & தேதிகள்'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};