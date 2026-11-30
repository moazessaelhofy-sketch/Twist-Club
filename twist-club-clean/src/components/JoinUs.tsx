import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface JoinThreadConfig {
  id: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  dashArray?: string;
  duration: number;
  delay: number;
  glow?: boolean;
  driftY: number;
}

interface JoinParticleConfig {
  id: number;
  top: string;
  left: string;
  size: number;
  color: string;
  glow: string;
  floatDuration: string;
  pulseDuration: string;
  delay: string;
}

/**
 * Subtle animated textile thread paths echoing the Hero weaving motif,
 * kept soft and atmospheric behind the final CTA typography.
 */
const JOIN_THREADS: JoinThreadConfig[] = [
  {
    id: 'join-warp-1',
    d: 'M -80 140 C 260 60, 560 240, 860 130 C 1140 30, 1320 200, 1520 110',
    stroke: 'url(#join-thread-luminous)',
    strokeWidth: 1.8,
    opacity: 0.36,
    dashArray: '18 14',
    duration: 16,
    delay: 0,
    glow: true,
    driftY: 10,
  },
  {
    id: 'join-warp-2',
    d: 'M -80 340 C 240 430, 520 250, 820 355 C 1100 450, 1310 270, 1520 365',
    stroke: 'url(#join-thread-emerald)',
    strokeWidth: 1.6,
    opacity: 0.3,
    dashArray: '22 14',
    duration: 19,
    delay: 0.8,
    glow: true,
    driftY: -12,
  },
  {
    id: 'join-warp-3',
    d: 'M -80 540 C 270 460, 540 640, 840 530 C 1120 425, 1320 600, 1520 510',
    stroke: 'url(#join-thread-luminous)',
    strokeWidth: 1.8,
    opacity: 0.34,
    dashArray: '14 12 4 12',
    duration: 17,
    delay: 1.2,
    glow: true,
    driftY: 10,
  },
  {
    id: 'join-warp-dark',
    d: 'M -80 240 C 300 150, 580 330, 900 220 C 1180 120, 1340 290, 1520 210',
    stroke: 'url(#join-thread-dark-green)',
    strokeWidth: 3.2,
    opacity: 0.65,
    duration: 21,
    delay: 0.4,
    driftY: -8,
  },
  {
    id: 'join-weft-1',
    d: 'M 260 -40 C 350 180, 170 420, 310 740',
    stroke: 'url(#join-thread-emerald)',
    strokeWidth: 1.4,
    opacity: 0.24,
    dashArray: '16 14',
    duration: 18,
    delay: 0.6,
    glow: true,
    driftY: 8,
  },
  {
    id: 'join-weft-2',
    d: 'M 1160 -40 C 1070 200, 1250 440, 1110 740',
    stroke: 'url(#join-thread-luminous)',
    strokeWidth: 1.4,
    opacity: 0.24,
    dashArray: '16 14',
    duration: 20,
    delay: 1.4,
    glow: true,
    driftY: -8,
  },
];

const JOIN_TWIST_NODES = [
  { cx: 295, cy: 175, r: 3, delay: 0.2 },
  { cx: 860, cy: 130, r: 3.5, delay: 1.0 },
  { cx: 1135, cy: 360, r: 3, delay: 0.6 },
  { cx: 290, cy: 525, r: 3.5, delay: 1.5 },
  { cx: 1140, cy: 535, r: 3, delay: 2.0 },
];

const JOIN_PARTICLES: JoinParticleConfig[] = [
  { id: 1, top: '16%', left: '14%', size: 5, color: '#65E6A5', glow: '0 0 14px 3px rgba(101, 230, 165, 0.7)', floatDuration: '7.5s', pulseDuration: '3s', delay: '0s' },
  { id: 2, top: '22%', left: '84%', size: 6, color: '#20B875', glow: '0 0 16px 3px rgba(32, 184, 117, 0.75)', floatDuration: '8.8s', pulseDuration: '3.4s', delay: '0.7s' },
  { id: 3, top: '42%', left: '9%', size: 4, color: '#65E6A5', glow: '0 0 12px 2px rgba(101, 230, 165, 0.65)', floatDuration: '6.8s', pulseDuration: '2.9s', delay: '1.3s' },
  { id: 4, top: '46%', left: '90%', size: 5, color: '#20B875', glow: '0 0 14px 3px rgba(32, 184, 117, 0.7)', floatDuration: '9.2s', pulseDuration: '3.6s', delay: '0.4s' },
  { id: 5, top: '72%', left: '18%', size: 6, color: '#20B875', glow: '0 0 16px 4px rgba(32, 184, 117, 0.65)', floatDuration: '8.2s', pulseDuration: '3.8s', delay: '1.8s' },
  { id: 6, top: '76%', left: '79%', size: 5, color: '#65E6A5', glow: '0 0 14px 3px rgba(101, 230, 165, 0.7)', floatDuration: '7.2s', pulseDuration: '3.1s', delay: '1.1s' },
  { id: 7, top: '28%', left: '42%', size: 3, color: '#65E6A5', glow: '0 0 10px 2px rgba(101, 230, 165, 0.6)', floatDuration: '9.5s', pulseDuration: '4s', delay: '2.2s' },
  { id: 8, top: '82%', left: '54%', size: 4, color: '#087A4B', glow: '0 0 12px 3px rgba(32, 184, 117, 0.7)', floatDuration: '7.8s', pulseDuration: '3.3s', delay: '0.9s' },
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Final JoinUs Call-To-Action section for the TWIST CLUB website.
 * Features centered high-impact Arabic typography, subtle textile threads,
 * glowing green ambient orbs/particles, and a pulsing gradient CTA button.
 */
export default function JoinUs() {
  return (
    <section
      id="join"
      dir="rtl"
      className="relative py-24 sm:py-32 lg:py-36 bg-gradient-to-b from-[#080B09] via-[#0B1510] to-[#080B09] font-cairo overflow-hidden"
    >
      {/* Subtle Center Radial Green Glow & Atmospheric Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(32,184,117,0.16)_0%,rgba(8,122,75,0.07)_44%,transparent_72%)] blur-2xl" />
        <motion.div
          animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(101,230,165,0.14)_0%,transparent_70%)] blur-3xl"
        />
        <div className="absolute -top-16 right-12 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(8,122,75,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute -bottom-16 left-12 w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(32,184,117,0.11)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Subtle Animated Textile Thread Lines Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-80"
        >
          <defs>
            <linearGradient id="join-thread-luminous" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080B09" stopOpacity="0" />
              <stop offset="22%" stopColor="#087A4B" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#65E6A5" stopOpacity="0.95" />
              <stop offset="78%" stopColor="#20B875" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="join-thread-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#080B09" stopOpacity="0" />
              <stop offset="25%" stopColor="#087A4B" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#20B875" stopOpacity="0.85" />
              <stop offset="85%" stopColor="#65E6A5" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="join-thread-dark-green" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080B09" />
              <stop offset="30%" stopColor="#0D1210" />
              <stop offset="50%" stopColor="#143223" />
              <stop offset="70%" stopColor="#0D1210" />
              <stop offset="100%" stopColor="#080B09" />
            </linearGradient>

            <filter id="join-thread-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {JOIN_THREADS.map((thread) => (
            <motion.path
              key={thread.id}
              d={thread.d}
              fill="none"
              stroke={thread.stroke}
              strokeWidth={thread.strokeWidth}
              strokeLinecap="round"
              strokeDasharray={thread.dashArray}
              filter={thread.glow ? 'url(#join-thread-glow)' : undefined}
              initial={{ pathLength: 0, opacity: 0 } as any}
              whileInView={{
                pathLength: 1,
                opacity: thread.opacity,
                y: [0, thread.driftY, 0],
                strokeDashoffset: thread.dashArray ? [0, -140] : 0,
              } as any}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                pathLength: { duration: 1.6, delay: thread.delay * 0.35, ease: 'easeOut' },
                opacity: { duration: 1.2, delay: thread.delay * 0.35 },
                y: {
                  duration: thread.duration,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                  delay: thread.delay,
                },
                strokeDashoffset: {
                  duration: thread.duration,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            />
          ))}

          {JOIN_TWIST_NODES.map((node, index) => (
            <motion.circle
              key={`join-node-${index}`}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="#65E6A5"
              filter="url(#join-thread-glow)"
              animate={{
                opacity: [0.15, 0.65, 0.15],
                scale: [0.85, 1.3, 0.85],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: node.delay,
              }}
            />
          ))}
        </svg>

        {/* Top & Bottom Edge Blends */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080B09] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B09] to-transparent" />
      </div>

      {/* Floating Green Glowing Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {JOIN_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="absolute animate-float"
            style={{
              top: particle.top,
              left: particle.left,
              animationDuration: particle.floatDuration,
              animationDelay: particle.delay,
            }}
          >
            <span
              className="block rounded-full animate-glow-pulse"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                boxShadow: particle.glow,
                animationDuration: particle.pulseDuration,
                animationDelay: particle.delay,
              }}
            />
          </span>
        ))}
      </div>

      {/* Main Centered CTA Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="section-container relative z-20 text-center max-w-4xl mx-auto"
      >
        {/* Eyebrow Pill */}
        <motion.div variants={fadeUpVariants} className="mb-6">
          <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#20B875]/35 bg-[#101713]/85 backdrop-blur-md text-sm sm:text-base font-bold text-[#65E6A5] shadow-[0_0_24px_rgba(32,184,117,0.16)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#20B875] shadow-[0_0_10px_#65E6A5]"
            />
            <span>الخطوة الجاية بتبدأ بقرار</span>
          </span>
        </motion.div>

        {/* Powerful Main Heading */}
        <motion.h2
          variants={fadeUpVariants}
          className="text-3xl sm:text-5xl md:text-6xl font-black leading-[1.3] sm:leading-[1.25] tracking-tight text-[#F5F7F5] mb-6"
        >
          رحلتك الجديدة{' '}
          <span className="bg-gradient-to-l from-[#65E6A5] via-[#20B875] to-[#087A4B] bg-clip-text text-transparent">
            ممكن تبدأ من هنا.
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fadeUpVariants}
          className="text-base sm:text-xl md:text-2xl leading-relaxed sm:leading-loose text-[#A0AAA4] max-w-3xl mx-auto mb-6 font-normal"
        >
          متكتفيش إنك تكون مجرد طالب بيحضر محاضراته، خليك جزء من تجربة تقدر تتعلم
          منها وتضيف ليها وتفتكرها بعد سنين.
        </motion.p>

        {/* Emotional Subtext Highlight */}
        <motion.p
          variants={fadeUpVariants}
          className="text-base sm:text-lg md:text-xl font-semibold text-[#65E6A5]/95 max-w-2xl mx-auto mb-11 leading-relaxed"
        >
          مكانك مش بس وسط المحاضرات، مكانك كمان وسط ناس عندها شغف وأفكار وطموح.
        </motion.p>

        {/* Primary Pulsing CTA Button */}
        <motion.div
          variants={fadeUpVariants}
          className="flex justify-center items-center"
        >
          <div className="relative inline-flex items-center justify-center">
            {/* Soft Pulsing Outer Aura Ring */}
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [1, 1.09, 1],
                opacity: [0.35, 0.72, 0.35],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-l from-[#65E6A5]/45 via-[#20B875]/40 to-[#087A4B]/45 blur-lg"
            />

            {/*
              TODO: استبدل قيمة href="#" برابط استمارة التقديم على Google Forms الخاص بالنادي.
              عند إضافة الرابط الحقيقي، يمكنك أيضاً إضافة:
              target="_blank" rel="noopener noreferrer"
            */}
            <motion.div
              animate={{ scale: [1, 1.025, 1] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <motion.a
                href="https://chat.whatsapp.com/KxcYGcT5KuK65PTdeprPDt?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="group relative inline-flex items-center justify-center gap-3.5 px-10 sm:px-14 py-4 sm:py-5 rounded-2xl font-extrabold text-lg sm:text-xl md:text-2xl text-[#F5F7F5] bg-gradient-to-l from-[#20B875] via-[#139D63] to-[#087A4B] ring-1 ring-[#65E6A5]/50 shadow-[0_0_30px_rgba(32,184,117,0.42)] hover:shadow-[0_0_56px_rgba(32,184,117,0.78)] hover:ring-[#65E6A5]/85 transition-shadow duration-300 overflow-hidden"
              >
                {/* Luminous Hover Sheen */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-l from-[#65E6A5]/30 via-transparent to-[#65E6A5]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* WhatsApp Icon */}
                <svg
                  className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29" />
                </svg>

                <span className="relative z-10">
                  انضم إلى{' '}
                  <span dir="ltr" className="inline-block tracking-wide">
                    TWIST CLUB
                  </span>
                </span>

                <ArrowLeft className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:-translate-x-1.5" />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
