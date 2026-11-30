import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Users, TrendingUp, Crown, ShieldCheck } from 'lucide-react';

interface Leader {
  name: string;
  roleEnglish: string;
  roleArabic: string;
  image: string;
  icon: typeof Crown;
  badgeText: string;
  bio: string;
}

interface FeaturePillar {
  title: string;
  description: string;
  icon: typeof BookOpen;
}

const LEADERS: Leader[] = [
  {
    name: 'م/ معاذ الحوفي',
    roleEnglish: 'Head of the Family',
    roleArabic: 'رئيس ومؤسس عائلة النادي',
    image: `${import.meta.env.BASE_URL}1.jpg`,
    icon: Crown,
    badgeText: 'القيادة العامة',
    bio: 'قيادة الرؤية والتخطيط الإستراتيجي، وتوفير بيئة طلابية داعمة تُمكّن كل عضو من إطلاق إمكاناته.',
  },
  {
    name: 'عمر تامر',
    roleEnglish: 'Deputy Head of the Family',
    roleArabic: 'نائب رئيس عائلة النادي',
    image: `${import.meta.env.BASE_URL}2.jpg`,
    icon: ShieldCheck,
    badgeText: 'إدارة النادي',
    bio: 'متابعة العمليات التنفيذية والتنسيق بين التيمات وضمان سير الأنشطة والمشاريع بأعلى كفاءة.',
  },
];

const FEATURES: FeaturePillar[] = [
  {
    title: 'LEARN',
    description: 'اتعلم واكتسب خبرات جديدة.',
    icon: BookOpen,
  },
  {
    title: 'CREATE',
    description: 'حوّل أفكارك لإنجازات حقيقية.',
    icon: Lightbulb,
  },
  {
    title: 'CONNECT',
    description: 'كوّن علاقات وتواصل مع الآخرين.',
    icon: Users,
  },
  {
    title: 'GROW',
    description: 'طور من نفسك واكتشف قدراتك.',
    icon: TrendingUp,
  },
];

const ABOUT_PARAGRAPHS = [
  <>
    <span dir="ltr" className="inline-block font-bold text-[#20B875]">
      TWIST CLUB
    </span>{' '}
    هو مجتمع طلابي تابع لقسم الغزل والنسيج بجامعة برج العرب التكنولوجية، هدفه خلق تجربة جامعية مختلفة تجمع بين التعلم والتطبيق والعمل الجماعي.
  </>,
  'إحنا مؤمنين إن تطوير الطالب مش بيقف عند حدود الدراسة الأكاديمية، وإن كل طالب عنده قدرات ومواهب محتاجة فرصة حقيقية علشان تظهر وتتطور.',
  'علشان كده بنوفر بيئة تساعد الطلاب على اكتساب الخبرات، وتنمية المهارات الشخصية والعملية، والمشاركة في تنظيم الفعاليات والمشروعات والأنشطة المختلفة.',
  'هدفنا إن كل عضو يكون جزء من كيان بيشجعه على التعلم والمشاركة وتحمل المسؤولية وتحقيق أفضل نسخة من نفسه.',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/**
 * About Us section showcasing TWIST CLUB's leadership structure,
 * core mission, and four foundational pillars.
 */
const About = () => {
  return (
    <section
      id="about"
      dir="rtl"
      className="relative overflow-hidden bg-[#080B09] py-20 md:py-28 px-4 sm:px-6 lg:px-8 font-cairo"
    >
      {/* Subtle woven grid background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(32, 184, 117, 0.14) 1px, transparent 1px), repeating-linear-gradient(45deg, rgba(32, 184, 117, 0.025) 0px, rgba(32, 184, 117, 0.025) 1px, transparent 1px, transparent 18px)',
          backgroundSize: '28px 28px, 100% 100%',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient green glow accents for depth behind glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#20B875]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#087A4B]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-14 text-center md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#20B875]/30 bg-[#101713]/85 text-[#65E6A5] text-xs sm:text-sm font-semibold mb-4 shadow-[0_0_16px_rgba(32,184,117,0.15)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#20B875] shadow-[0_0_8px_#65E6A5]"
            />
            <span>عن الكيان</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#F5F7F5] sm:text-4xl md:text-5xl">
            إحنا مين؟
          </h2>

          {/* Green accent underline */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-1 w-3 rounded-full bg-[#20B875]/40" />
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="h-1 w-20 origin-center rounded-full bg-gradient-to-r from-[#087A4B] via-[#20B875] to-[#65E6A5] shadow-[0_0_16px_rgba(32,184,117,0.65)] sm:w-24"
            />
            <span className="h-1 w-3 rounded-full bg-[#20B875]/40" />
          </div>
        </motion.div>

        {/* 1. مسؤولو النادي - Leadership Hierarchy (اول واحدة تحت احنا مين) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-20 sm:mb-24"
        >
          <div className="text-center mb-10">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#20B875] uppercase">
              Club Leadership
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#F5F7F5] mt-1">
              مسؤولو{' '}
              <span dir="ltr" className="inline-block text-[#20B875]">
                TWIST CLUB
              </span>
            </h3>
            <p className="text-sm sm:text-base text-[#A0AAA4] mt-2 max-w-lg mx-auto">
              قيادة مخلصة تسعى لبناء مجتمع طلابي ملهم ومترابط
            </p>
          </div>

          {/* Leadership Cards: 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {LEADERS.map((leader, index) => {
              const LeaderIcon = leader.icon;

              return (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative flex flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-[#20B875]/50 hover:shadow-[0_0_36px_rgba(32,184,117,0.22)] overflow-hidden"
                >
                  {/* Subtle hover gradient top bar */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#20B875] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Photo Frame */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-[#101713] ring-1 ring-white/10 group-hover:ring-[#20B875]/40 transition-all duration-500">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay for photo integration */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B09] via-[#080B09]/20 to-transparent opacity-75 group-hover:opacity-55 transition-opacity duration-300" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080B09]/85 backdrop-blur-md border border-[#20B875]/40 text-[#65E6A5] text-xs font-bold shadow-[0_0_16px_rgba(32,184,117,0.25)]">
                      <LeaderIcon className="w-3.5 h-3.5 text-[#20B875]" />
                      <span>{leader.badgeText}</span>
                    </div>

                    {/* Bottom floating English Title Badge */}
                    <div className="absolute bottom-3 inset-x-3 text-center">
                      <span
                        dir="ltr"
                        className="inline-block px-3.5 py-1 rounded-xl bg-[#080B09]/85 backdrop-blur-md border border-white/10 text-xs sm:text-sm font-bold text-[#65E6A5] tracking-wider uppercase shadow-lg group-hover:border-[#20B875]/50 group-hover:shadow-[0_0_16px_rgba(32,184,117,0.3)] transition-all duration-300"
                      >
                        {leader.roleEnglish}
                      </span>
                    </div>
                  </div>

                  {/* Content Info */}
                  <div className="pt-5 pb-2 text-center flex flex-col items-center">
                    <h4 className="text-2xl sm:text-3xl font-black text-[#F5F7F5] mb-1 group-hover:text-[#65E6A5] transition-colors duration-300">
                      {leader.name}
                    </h4>

                    <p className="text-sm sm:text-base font-bold text-[#20B875] mb-2.5">
                      {leader.roleArabic}
                    </p>

                    <p className="text-xs sm:text-sm text-[#A0AAA4] leading-relaxed max-w-xs">
                      {leader.bio}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Divider with subtle weaving motif */}
        <div className="relative flex items-center justify-center my-14 opacity-40">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#20B875] to-transparent" />
          <span className="absolute px-4 bg-[#080B09] text-xs text-[#20B875] tracking-widest font-mono">
            TWIST COMMUNITY
          </span>
        </div>

        {/* 2. Story Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          className="mx-auto mb-14 max-w-4xl space-y-5 text-center text-base leading-relaxed text-[#A0AAA4] sm:text-lg sm:leading-loose md:mb-16"
        >
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </motion.div>

        {/* 3. 4 Interactive Feature Cards Grid (LEARN, CREATE, CONNECT, GROW) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25, ease: 'easeOut' as const },
                }}
                className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#20B875]/45 hover:bg-white/[0.07] hover:shadow-[0_0_30px_rgba(32,184,117,0.3)] sm:p-8"
              >
                {/* Top highlight bar & inner radial hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#20B875] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 0%, rgba(32, 184, 117, 0.14), transparent 70%)',
                  }}
                />

                {/* Icon Container with green hover glow */}
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#20B875]/25 bg-[#20B875]/10 transition-all duration-300 group-hover:border-[#20B875]/60 group-hover:bg-[#20B875]/20 group-hover:shadow-[0_0_24px_rgba(32,184,117,0.55)]">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="h-8 w-8 text-[#20B875] transition-all duration-300 group-hover:scale-110 group-hover:text-[#65E6A5] group-hover:drop-shadow-[0_0_12px_rgba(32,184,117,0.9)]"
                  />
                </div>

                {/* English Pillar Heading */}
                <h3
                  dir="ltr"
                  className="relative z-10 mb-3 text-xl font-extrabold tracking-widest text-[#F5F7F5]"
                >
                  {feature.title}
                </h3>

                {/* Subtle divider accent */}
                <span
                  aria-hidden="true"
                  className="relative z-10 mb-3 h-0.5 w-8 rounded-full bg-[#20B875]/40 transition-all duration-300 group-hover:w-12 group-hover:bg-[#20B875] group-hover:shadow-[0_0_8px_rgba(32,184,117,0.75)]"
                />

                {/* Arabic Description */}
                <p className="relative z-10 text-sm leading-relaxed text-[#A0AAA4] sm:text-base">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
