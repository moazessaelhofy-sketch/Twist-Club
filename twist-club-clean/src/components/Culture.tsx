import { motion } from 'framer-motion';
import { Calendar, Sparkles, Wrench, Users, Camera, Trophy } from 'lucide-react';

interface GalleryItem {
  id: string;
  indexLabel: string;
  title: string;
  overlayText: string;
  icon: typeof Calendar;
  gradientClass: string;
  glowPositionClass: string;
  // TODO: عند توفر الصور الحقيقية، أضف رابط الصورة هنا واستخدمه داخل بطاقة المعرض
  // imageSrc?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'meetings',
    indexLabel: '01',
    title: 'الاجتماعات واللقاءات',
    overlayText: 'جلسات عصف ذهني وتخطيط مستمر بتطلع منها أفكار جديدة لكل خطوة في النادي.',
    icon: Calendar,
    gradientClass: 'from-[#0D3825] via-[#0B1C14] to-[#080B09]',
    glowPositionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'events',
    indexLabel: '02',
    title: 'الفعاليات والأنشطة',
    overlayText: 'أجواء تفاعلية وتجارب طلابية بتجمع بين التعلم والمتعة وتسيب ذكرى حلوة.',
    icon: Sparkles,
    gradientClass: 'from-[#12452E] via-[#0D1E17] to-[#080B09]',
    glowPositionClass: 'top-1/3 right-1/4',
  },
  {
    id: 'workshops',
    indexLabel: '03',
    title: 'ورش العمل',
    overlayText: 'تطبيق عملي وتدريبات متخصصة بتقربك أكتر من مهارات الغزل والنسيج وسوق العمل.',
    icon: Wrench,
    gradientClass: 'from-[#0A2E1F] via-[#10261C] to-[#080B09]',
    glowPositionClass: 'bottom-1/3 left-1/4',
  },
  {
    id: 'teamwork',
    indexLabel: '04',
    title: 'لحظات العمل الجماعي',
    overlayText: 'روح واحدة وتعاون حقيقي بين التيمات، كل عضو بيكمل التاني وبيضيف بصمته.',
    icon: Users,
    gradientClass: 'from-[#0E3B28] via-[#091A13] to-[#080B09]',
    glowPositionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'behind-the-scenes',
    indexLabel: '05',
    title: 'الكواليس والتحضيرات',
    overlayText: 'الضحك والتفاصيل الصغيرة ورا الكواليس قبل كل فعالية أو مشروع جديد بنطلقه.',
    icon: Camera,
    gradientClass: 'from-[#0B3322] via-[#12251C] to-[#080B09]',
    glowPositionClass: 'top-1/4 left-1/3',
  },
  {
    id: 'achievements',
    indexLabel: '06',
    title: 'إنجازات النادي',
    overlayText: 'خطوات ثابتة ونجاحات بنفخر بيها سوا داخل جامعة برج العرب التكنولوجية وخارجها.',
    icon: Trophy,
    gradientClass: 'from-[#144A32] via-[#0B1E16] to-[#080B09]',
    glowPositionClass: 'bottom-1/4 right-1/3',
  },
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Culture & Community Gallery section for the TWIST CLUB website.
 * Showcases 6 thematic community moments using styled dark-emerald placeholders
 * with Lucide category icons, hover zoom, and expandable Arabic caption overlays.
 */
export default function Culture() {
  return (
    <section
      id="culture"
      dir="rtl"
      className="relative py-20 sm:py-28 bg-[#080B09] font-cairo overflow-hidden"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute top-12 right-1/4 w-[460px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(32,184,117,0.08)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 left-1/4 w-[420px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(8,122,75,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#20B875]/30 bg-[#101713]/85 text-[#65E6A5] text-sm font-semibold mb-5 shadow-[0_0_20px_rgba(32,184,117,0.12)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#20B875] shadow-[0_0_8px_#65E6A5]"
            />
            <span>حياتنا جوه النادي</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F5F7F5] leading-[1.3] mb-5">
            مش مجرد تيم..{' '}
            <span className="bg-gradient-to-l from-[#65E6A5] via-[#20B875] to-[#087A4B] bg-clip-text text-transparent">
              إحنا مجتمع.
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-[#A0AAA4] leading-relaxed font-normal">
            كل اجتماع فرصة لفكرة جديدة، وكل فعالية تجربة مختلفة، وكل عضو بيضيف حاجة
            مميزة للمجتمع.
          </p>
        </motion.div>

        {/* 6-Card Culture Gallery Grid (3 cols desktop, 2 tablet, 1 mobile) */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {GALLERY_ITEMS.map((item) => {
            const IconComponent = item.icon;

            return (
              <motion.article
                key={item.id}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                tabIndex={0}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#0D1210] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#20B875]/55 hover:shadow-[0_14px_40px_rgba(32,184,117,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20B875]"
              >
                {/*
                  ======================================================================
                  كيفية استبدال العناصر المؤقتة (Placeholders) بالصور الحقيقية للنادي:
                  1. ضع الصور داخل مجلد public/images/culture/ (مثلاً: meetings.jpg).
                  2. أضف خاصية imageSrc لكل عنصر في مصفوفة GALLERY_ITEMS بالأعلى.
                  3. استبدل كتلة الـ Placeholder أدناه بعنصر <img> بهذا الشكل:
                     <img
                       src={item.imageSrc}
                       alt={item.title}
                       loading="lazy"
                       className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                     />
                  ======================================================================
                */}

                {/* Styled Gradient Placeholder Area (Zooms smoothly on hover) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradientClass} transition-transform duration-500 ease-out group-hover:scale-105`}
                >
                  {/* Subtle Woven Textile Grid Texture */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-30 bg-[linear-gradient(135deg,rgba(32,184,117,0.08)_25%,transparent_25%,transparent_50%,rgba(32,184,117,0.08)_50%,rgba(32,184,117,0.08)_75%,transparent_75%,transparent)] bg-[length:26px_26px]"
                  />

                  {/* Soft Green Ambient Spotlight */}
                  <div
                    aria-hidden="true"
                    className={`absolute w-44 h-44 rounded-full bg-[#20B875]/20 blur-2xl transition-opacity duration-500 group-hover:opacity-90 ${item.glowPositionClass}`}
                  />

                  {/* Centered Category Icon Badge */}
                  <div className="absolute inset-0 flex items-center justify-center pb-10">
                    <div className="relative flex items-center justify-center w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-[#080B09]/60 border border-[#20B875]/35 backdrop-blur-md shadow-[0_0_26px_rgba(32,184,117,0.18)] transition-all duration-500 group-hover:scale-110 group-hover:border-[#65E6A5]/70 group-hover:shadow-[0_0_34px_rgba(101,230,165,0.35)]">
                      <IconComponent className="w-8 h-8 sm:w-9 sm:h-9 text-[#20B875] transition-colors duration-300 group-hover:text-[#65E6A5]" />
                    </div>
                  </div>
                </div>

                {/* Top Corner Index Tag */}
                <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#080B09]/65 border border-white/10 backdrop-blur-sm text-xs font-bold text-[#65E6A5]/90 tracking-wider">
                  <span>{item.indexLabel}</span>
                </div>

                {/* Bottom Dark & Emerald Overlay Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B09] via-[#080B09]/55 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#087A4B]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                />

                {/* Bottom Caption & Hover Expandable Overlay Text */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <div className="flex items-center gap-2.5 mb-1">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-5 rounded-full bg-gradient-to-b from-[#65E6A5] to-[#087A4B] transition-all duration-300 group-hover:h-6"
                    />
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F7F5] transition-colors duration-300 group-hover:text-[#65E6A5]">
                      {item.title}
                    </h3>
                  </div>

                  {/* Overlay Text Revealed on Hover / Focus */}
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-2 text-sm text-[#A0AAA4] leading-relaxed opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                        {item.overlayText}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
