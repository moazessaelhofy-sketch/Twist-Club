import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Handshake,
  Megaphone,
  UserRoundCheck,
  ChevronDown,
  ChevronUp,
  type LucideIcon,
} from 'lucide-react';

interface TeamData {
  id: string;
  abbr: string;
  fullName: string;
  arabicName: string;
  icon: LucideIcon;
  description: string;
  responsibilities: string[];
  skills: string[];
}

const TEAMS: TeamData[] = [
  {
    id: 'oc',
    abbr: 'OC',
    fullName: 'Operations & Logistics',
    arabicName: 'العمليات والتنظيم اللوجستي',
    icon: Settings,
    description:
      'تيم OC هو المسؤول عن تحويل الأفكار والخطط إلى واقع منظم. بيهتم بكل التفاصيل التشغيلية والتنظيمية اللي بتضمن إن الفعاليات والأنشطة تتم بشكل ناجح ومن غير عشوائية.',
    responsibilities: [
      'التخطيط والتنظيم للفعاليات والأنشطة',
      'إعداد الجداول الزمنية وتوزيع المهام',
      'تجهيز الأماكن والمستلزمات المطلوبة',
      'التنسيق بين التيمات المختلفة أثناء التنفيذ',
      'متابعة سير العمل وحل المشكلات الطارئة',
      'التأكد من تنفيذ كل نشاط بالشكل المخطط له',
    ],
    skills: [
      'التنظيم',
      'إدارة الوقت',
      'حل المشكلات',
      'التخطيط',
      'تحمل المسؤولية',
      'العمل تحت ضغط',
    ],
  },
  {
    id: 'pr',
    abbr: 'PR',
    fullName: 'Public Relations & Partnerships',
    arabicName: 'العلاقات العامة والشراكات',
    icon: Handshake,
    description:
      'تيم PR هو حلقة الوصل بين TWIST CLUB والعالم الخارجي. مسؤول عن بناء العلاقات والتواصل مع المؤسسات والشركات والكيانات المختلفة، وفتح فرص جديدة للتعاون والشراكات.',
    responsibilities: [
      'التواصل مع الشركات والمؤسسات',
      'بناء علاقات مع الكيانات والفرق الطلابية الأخرى',
      'البحث عن فرص التعاون والشراكات',
      'التواصل الرسمي مع الجهات الخارجية',
      'تمثيل النادي في الفعاليات واللقاءات',
      'البحث عن فرص الرعاية والدعم للأنشطة',
    ],
    skills: [
      'التواصل الفعال',
      'الإقناع',
      'التفاوض',
      'بناء العلاقات',
      'الثقة بالنفس',
      'الاحترافية في التعامل',
    ],
  },
  {
    id: 'sm',
    abbr: 'SM',
    fullName: 'Social Media & Marketing',
    arabicName: 'السوشيال ميديا والتسويق',
    icon: Megaphone,
    description:
      'ده التيم المسؤول عن الصورة اللي بيظهر بيها TWIST CLUB قدام الناس. بيحول أفكار وأنشطة النادي لمحتوى إبداعي يوصل للجمهور، ويعبر عن هوية النادي ويزود انتشاره وتأثيره.',
    responsibilities: [
      'إدارة صفحات التواصل الاجتماعي',
      'وضع خطط المحتوى والنشر',
      'تصميم المنشورات والمواد الإعلانية',
      'التصوير الفوتوغرافي وتصوير الفيديوهات',
      'إعداد الحملات التسويقية والإعلانية',
      'بناء الهوية البصرية والحفاظ عليها',
      'متابعة التفاعل وتحليل أداء المحتوى',
    ],
    skills: [
      'الإبداع',
      'التصميم',
      'صناعة المحتوى',
      'التسويق',
      'التصوير',
      'التفكير الاستراتيجي',
      'التعامل مع المنصات الرقمية',
    ],
  },
  {
    id: 'hr',
    abbr: 'HR',
    fullName: 'Human Resources & People Operations',
    arabicName: 'الموارد البشرية وإدارة الأفراد',
    icon: UserRoundCheck,
    description:
      'لأن الأشخاص هم أساس أي نجاح، تيم HR مسؤول عن الاهتمام بأعضاء النادي، ومتابعة تطورهم، وخلق بيئة إيجابية تساعد كل فرد إنه يشارك ويتعلم ويقدم أفضل ما عنده.',
    responsibilities: [
      'تنظيم عمليات التقديم واختيار الأعضاء الجدد',
      'استقبال الأعضاء الجدد وتعريفهم بالنادي',
      'متابعة أداء وتطور الأعضاء',
      'الاهتمام بالتواصل الداخلي بين أعضاء النادي',
      'تنظيم الأنشطة والاجتماعات الداخلية',
      'حل المشكلات والخلافات بين الأعضاء',
      'تحسين بيئة العمل الجماعي وزيادة الترابط بين الأعضاء',
    ],
    skills: [
      'الذكاء الاجتماعي',
      'التواصل',
      'القيادة',
      'فهم الشخصيات',
      'حل النزاعات',
      'إدارة الأفراد',
      'بناء فرق العمل',
    ],
  },
];

interface TeamCardProps {
  team: TeamData;
  index: number;
}

/**
 * Renders an interactive glassmorphism card for a single TWIST CLUB team,
 * including collapsible responsibilities and skill tags.
 */
function TeamCard({ team, index }: TeamCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = team.icon;
  const panelId = `team-responsibilities-${team.id}`;

  return (
    /* Outer motion wrapper handles staggered viewport entrance so hover transitions stay instant */
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
    >
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="group relative overflow-hidden bg-gradient-to-br from-white/[0.03] to-white/[0.08] backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 hover:border-[#20B875] hover:shadow-[0_20px_50px_-12px_rgba(32,184,117,0.35)]"
      >
        {/* Background abbreviation watermark */}
        <span
          dir="ltr"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-4 left-6 text-7xl sm:text-8xl font-black tracking-tighter leading-none text-white/[0.05] group-hover:text-[#20B875]/[0.12] transition-colors duration-300 z-0"
        >
          {team.abbr}
        </span>

        {/* Subtle corner hover aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#20B875]/0 group-hover:bg-[#20B875]/10 blur-3xl transition-colors duration-500 z-0"
        />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Top icon */}
          <div className="w-14 h-14 rounded-full bg-[#20B875]/10 border border-[#20B875]/25 flex items-center justify-center text-[#20B875] group-hover:bg-[#20B875]/20 group-hover:border-[#20B875]/50 transition-colors duration-300">
            <Icon className="w-7 h-7" strokeWidth={1.75} />
          </div>

          {/* English name + abbreviation & Arabic subtitle */}
          <div>
            <h3
              dir="ltr"
              className="flex flex-wrap items-baseline justify-end gap-2.5 text-right mb-1.5"
            >
              <span className="text-2xl sm:text-3xl font-black tracking-wide text-[#20B875]">
                {team.abbr}
              </span>
              <span className="text-[#20B875]/50 font-light" aria-hidden="true">
                —
              </span>
              <span className="text-lg sm:text-xl font-bold text-[#F5F7F5]">
                {team.fullName}
              </span>
            </h3>
            <p className="text-base sm:text-lg font-semibold text-[#65E6A5]">
              {team.arabicName}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#A0AAA4] leading-relaxed">
            {team.description}
          </p>

          {/* Collapsible responsibilities */}
          <div className="border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls={panelId}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#20B875]/50 hover:bg-[#20B875]/[0.07] transition-colors duration-200 text-right cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-base font-bold text-[#F5F7F5]">
                  المهام والمسؤوليات
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#20B875]/15 text-[#65E6A5] border border-[#20B875]/20">
                  {team.responsibilities.length}
                </span>
              </div>
              <span className="text-[#20B875]">
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={panelId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <ul className="pt-3.5 pr-1 space-y-2.5">
                    {team.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#D6DFDA] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#20B875] shadow-[0_0_8px_rgba(32,184,117,0.7)] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Skills tags */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-xs sm:text-sm font-bold text-[#A0AAA4] mb-3">
              المهارات
            </h4>
            <div className="flex flex-wrap gap-2">
              {team.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#20B875]/10 text-[#65E6A5] border border-[#20B875]/25 hover:bg-[#20B875]/20 hover:border-[#20B875]/50 transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

/**
 * Teams section displaying the four TWIST CLUB operational teams (OC, PR, SM, HR).
 */
export default function Teams() {
  return (
    <section
      id="teams"
      dir="rtl"
      className="relative overflow-hidden bg-[#080B09] py-24 px-4 sm:px-6 lg:px-8 font-cairo"
    >
      {/* Ambient background glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[-10%] w-96 h-96 rounded-full bg-[#20B875]/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-10%] w-96 h-96 rounded-full bg-[#087A4B]/[0.08] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F5F7F5] tracking-tight mb-4">
            تيماتنا
          </h2>
          <p className="text-lg sm:text-xl text-[#20B875] font-semibold">
            أربع تيمات... هدف واحد.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-[#087A4B] via-[#20B875] to-[#65E6A5]" />
        </motion.div>

        {/* 4 Team cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {TEAMS.map((team, index) => (
            <TeamCard key={team.id} team={team} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
