import { motion } from 'framer-motion';
import { Briefcase, MessageCircle, Users, Heart, Star, Award } from 'lucide-react';

const STORY_PARAGRAPHS = [
  <>
    الدراسة الجامعية مش مجرد محاضرات وامتحانات ودرجات بنحاول نحققها، الجامعة مرحلة مهمة جداً في حياتك، وهي{' '}
    <span className="font-semibold text-[#20B875]">
      فرصتك الحقيقية إنك تبني شخصيتك وتكتشف قدراتك وتتعلم حاجات جديدة
    </span>
    .
  </>,
  <>
    الأنشطة الطلابية مش مجرد تضييع وقت أو رفاهية، لكنها{' '}
    <span className="font-semibold text-[#20B875]">جزء مهم من التجربة الجامعية</span>
    ، لأنها بتديك فرصة{' '}
    <span className="font-semibold text-[#20B875]">تطبق اللي بتتعلمه، وتكتسب خبرات</span>{' '}
    مش هتقدر تحصل عليها من الكتب والمحاضرات بس.
  </>,
  <>
    في{' '}
    <span dir="ltr" className="inline-block font-bold text-[#20B875]">
      TWIST CLUB
    </span>{' '}
    هتتعلم إزاي تشتغل وسط فريق، وتتحمل مسؤولية، وتتواصل مع أشخاص مختلفين، وتنظم وقتك، وتواجه التحديات، و
    <span className="font-semibold text-[#20B875]">تحول أفكارك لحاجة حقيقية</span>.
  </>,
  <>
    ممكن تكون عندك موهبة أو مهارة لسه مكتشفتهاش، وممكن تكون محتاج فرصة{' '}
    <span className="font-semibold text-[#20B875]">
      تثبت فيها لنفسك إنك تقدر تعمل أكتر مما تتخيل
    </span>
    .
  </>,
  <>
    هنا هتلاقي فرصة إنك{' '}
    <span className="font-semibold text-[#20B875]">تجرب، تغلط، تتعلم، تتطور</span>، وتكون جزء من{' '}
    <span className="font-semibold text-[#20B875]">مجتمع بيشجعك على النجاح</span>.
  </>,
  <>
    إحنا مش بنقول إن النشاط الطلابي بديل عن الدراسة، بالعكس، إحنا بنؤمن إن{' '}
    <span className="font-semibold text-[#20B875]">الاتنين بيكملوا بعض</span>.
  </>,
  <>
    هدفنا إنك تتخرج مش بس بشهادة جامعية، لكن كمان{' '}
    <span className="font-semibold text-[#20B875]">
      بخبرات ومهارات وعلاقات وتجارب تفضل معاك طول حياتك
    </span>
    .
  </>,
];

const BENEFITS = [
  {
    number: '01',
    title: 'الخبرة العملية',
    description:
      'اتعلم من خلال المشاركة الفعلية في الأنشطة والمشروعات، مش مجرد الكلام النظري.',
    icon: Briefcase,
  },
  {
    number: '02',
    title: 'مهارات التواصل',
    description: 'اتعلم تعبر عن أفكارك وتتواصل بثقة مع أشخاص مختلفين.',
    icon: MessageCircle,
  },
  {
    number: '03',
    title: 'العمل الجماعي والقيادة',
    description: 'اكتشف إزاي تشتغل وسط فريق، وتتحمل المسؤولية، وتكون شخص مؤثر.',
    icon: Users,
  },
  {
    number: '04',
    title: 'تكوين العلاقات',
    description: 'اتعرف على أشخاص عندهم نفس الشغف والطموح، وابني علاقات مفيدة لمستقبلك.',
    icon: Heart,
  },
  {
    number: '05',
    title: 'تطوير الشخصية',
    description: 'اكتشف نقاط قوتك، واشتغل على نقاط ضعفك، واخرج من منطقة الراحة.',
    icon: Star,
  },
  {
    number: '06',
    title: 'الاستعداد لسوق العمل',
    description: (
      <>
        اكتسب مهارات وخبرات عملية تقدر تضيفها للـ{' '}
        <span dir="ltr" className="inline-block font-semibold text-[#F5F7F5]/90">
          CV
        </span>{' '}
        وتستفيد منها في حياتك المهنية.
      </>
    ),
    icon: Award,
  },
];

const cardsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const cardItemVariants = {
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
 * WhyJoin section presenting the core value proposition of joining TWIST CLUB,
 * an editorial narrative block, six numbered benefit cards, and a closing callout.
 */
export default function WhyJoin() {
  return (
    <section
      id="why-join"
      aria-labelledby="why-join-heading"
      dir="rtl"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#080B09] to-[#101713] py-24 md:py-32 px-4 sm:px-6 lg:px-8 font-cairo"
    >
      {/* Subtle diagonal weave texture matching TWIST CLUB's textile identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(32, 184, 117, 0.12) 1px, transparent 1px), repeating-linear-gradient(-45deg, rgba(32, 184, 117, 0.025) 0px, rgba(32, 184, 117, 0.025) 1px, transparent 1px, transparent 22px)',
          backgroundSize: '32px 32px, 100% 100%',
          maskImage:
            'radial-gradient(ellipse 90% 80% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient green glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[34rem] rounded-full bg-[#20B875]/[0.09] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-[#087A4B]/[0.14] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#20B875]/[0.08] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-14 text-center md:mb-16"
        >
          <h2
            id="why-join-heading"
            className="text-3xl font-black tracking-tight text-[#F5F7F5] sm:text-4xl md:text-5xl"
          >
            ليه تنضم لـ{' '}
            <span
              dir="ltr"
              className="inline-block bg-gradient-to-l from-[#20B875] to-[#65E6A5] bg-clip-text text-transparent"
            >
              TWIST CLUB
            </span>
            ؟
          </h2>

          <p className="mt-4 text-lg font-bold text-[#20B875] sm:text-xl md:text-2xl">
            لأن الجامعة مش دراسة نظرية وبس!
          </p>

          {/* Animated green accent divider */}
          <div className="mt-6 flex items-center justify-center gap-2">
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

        {/* Editorial Narrative Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative mx-auto mb-16 max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] px-6 py-8 backdrop-blur-sm shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] sm:px-10 sm:py-12 md:mb-20"
        >
          {/* Top hairline highlight & soft interior radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#20B875]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 65% 100% at 50% 0%, rgba(32, 184, 117, 0.12), transparent 80%)',
            }}
          />

          {/* Decorative top ornamental node */}
          <div
            aria-hidden="true"
            className="relative z-10 mb-7 flex items-center justify-center gap-3"
          >
            <span className="h-px w-12 bg-gradient-to-l from-[#20B875]/50 to-transparent" />
            <span className="h-2 w-2 rounded-full bg-[#20B875] shadow-[0_0_12px_rgba(32,184,117,0.85)]" />
            <span className="h-px w-12 bg-gradient-to-r from-[#20B875]/50 to-transparent" />
          </div>

          <div className="relative z-10 space-y-6 text-center text-base leading-[1.95] text-[#A0AAA4] sm:text-lg sm:leading-[2.05]">
            {STORY_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* 6 Benefit Cards Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <motion.div
          variants={cardsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.number}
                variants={cardItemVariants}
                className="h-full"
              >
                {/* Keep Framer Motion hover lift separated from CSS color/shadow transitions */}
                <motion.article
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.25, ease: 'easeOut' as const },
                  }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#20B875]/50 hover:bg-white/[0.055] hover:shadow-[0_18px_45px_-12px_rgba(32,184,117,0.35)] sm:p-7"
                >
                  {/* Top edge glow bar on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#20B875] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Subtle inner radial glow on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 0%, rgba(32, 184, 117, 0.14), transparent 65%)',
                    }}
                  />

                  {/* Card Header: Prominent Gradient Number + Lucide Icon */}
                  <div className="relative z-10 mb-6 flex items-center justify-between gap-4">
                    <span
                      dir="ltr"
                      className="select-none bg-gradient-to-br from-[#65E6A5] via-[#20B875] to-[#087A4B] bg-clip-text py-0.5 text-4xl font-black leading-none tracking-tight text-transparent transition-transform duration-300 group-hover:scale-105 sm:text-5xl"
                    >
                      {benefit.number}
                    </span>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#20B875]/25 bg-[#20B875]/10 text-[#20B875] transition-all duration-300 group-hover:border-[#20B875]/60 group-hover:bg-[#20B875]/20 group-hover:text-[#65E6A5] group-hover:shadow-[0_0_22px_rgba(32,184,117,0.45)]">
                      <Icon
                        aria-hidden="true"
                        className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                        strokeWidth={1.85}
                      />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="relative z-10 mb-2.5 text-xl font-bold text-[#F5F7F5]">
                    {benefit.title}
                  </h3>

                  {/* Subtle green accent bar */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 mb-3.5 h-0.5 w-10 rounded-full bg-gradient-to-l from-[#20B875] to-[#65E6A5]/30 transition-all duration-300 group-hover:w-16 group-hover:shadow-[0_0_10px_rgba(32,184,117,0.7)]"
                  />

                  {/* Card Description */}
                  <p className="relative z-10 text-sm leading-relaxed text-[#A0AAA4] sm:text-base">
                    {benefit.description}
                  </p>
                </motion.article>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative mx-auto mt-16 max-w-4xl text-center md:mt-24"
        >
          {/* Ambient radial glow behind the closing line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#20B875]/15 blur-3xl"
          />

          <div
            className="relative z-10 mb-6 flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-px w-16 bg-gradient-to-l from-[#20B875]/60 to-transparent sm:w-24" />
            <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] border border-[#65E6A5]/70 bg-[#20B875]/40 shadow-[0_0_12px_rgba(32,184,117,0.8)]" />
            <span className="h-px w-16 bg-gradient-to-r from-[#20B875]/60 to-transparent sm:w-24" />
          </div>

          <p className="relative z-10 text-2xl font-black leading-snug text-[#F5F7F5] sm:text-3xl md:text-4xl md:leading-snug">
            متخليش سنين الجامعة تعدي من غير ما{' '}
            <span className="bg-gradient-to-l from-[#20B875] via-[#65E6A5] to-[#20B875] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(32,184,117,0.4)]">
              تسيب فيها بصمة
            </span>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}
