import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ThreadConfig {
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

interface ParticleConfig {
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
 * Primary weaving warp & weft SVG thread paths symbolizing spinning and textile craftsmanship.
 * Alternates luminous green filaments (#65E6A5, #20B875, #087A4B) with deep dark threads.
 */
const WEAVING_THREADS: ThreadConfig[] = [
  {
    id: 'warp-green-1',
    d: 'M -80 180 C 220 70, 480 290, 760 170 C 1040 50, 1260 260, 1520 140',
    stroke: 'url(#thread-luminous)',
    strokeWidth: 2.2,
    opacity: 0.72,
    dashArray: '18 10 6 10',
    duration: 14,
    delay: 0,
    glow: true,
    driftY: 14,
  },
  {
    id: 'warp-dark-1',
    d: 'M -80 230 C 260 340, 520 120, 820 245 C 1100 360, 1290 150, 1520 250',
    stroke: 'url(#thread-dark-green)',
    strokeWidth: 3.5,
    opacity: 0.85,
    duration: 18,
    delay: 0.6,
    driftY: -12,
  },
  {
    id: 'warp-green-2',
    d: 'M -80 390 C 200 280, 490 480, 790 360 C 1070 245, 1280 440, 1520 330',
    stroke: 'url(#thread-emerald)',
    strokeWidth: 1.8,
    opacity: 0.58,
    dashArray: '24 14',
    duration: 16,
    delay: 1.2,
    glow: true,
    driftY: 16,
  },
  {
    id: 'warp-dark-2',
    d: 'M -80 460 C 280 560, 540 340, 830 470 C 1120 595, 1320 380, 1520 490',
    stroke: '#101713',
    strokeWidth: 4.5,
    opacity: 0.9,
    duration: 20,
    delay: 0.3,
    driftY: -14,
  },
  {
    id: 'warp-green-3',
    d: 'M -80 610 C 230 500, 510 710, 810 590 C 1090 475, 1300 680, 1520 560',
    stroke: 'url(#thread-luminous)',
    strokeWidth: 2,
    opacity: 0.62,
    dashArray: '14 12 4 12',
    duration: 15,
    delay: 1.8,
    glow: true,
    driftY: 12,
  },
  {
    id: 'warp-dark-3',
    d: 'M -80 710 C 260 800, 540 600, 840 720 C 1130 830, 1330 630, 1520 740',
    stroke: 'url(#thread-dark-green)',
    strokeWidth: 3,
    opacity: 0.78,
    duration: 19,
    delay: 0.9,
    driftY: -10,
  },
  {
    id: 'weft-cross-1',
    d: 'M 190 -60 C 310 210, 110 470, 270 720 C 350 845, 310 920, 250 980',
    stroke: 'url(#thread-emerald)',
    strokeWidth: 1.6,
    opacity: 0.48,
    dashArray: '20 14',
    duration: 17,
    delay: 0.4,
    glow: true,
    driftY: 10,
  },
  {
    id: 'weft-cross-2',
    d: 'M 540 -60 C 430 240, 640 500, 490 770 C 430 870, 480 940, 530 980',
    stroke: '#13241B',
    strokeWidth: 3.2,
    opacity: 0.8,
    duration: 21,
    delay: 1.1,
    driftY: -12,
  },
  {
    id: 'weft-cross-3',
    d: 'M 950 -60 C 1060 220, 860 490, 1020 750 C 1090 860, 1050 930, 990 980',
    stroke: 'url(#thread-luminous)',
    strokeWidth: 1.6,
    opacity: 0.5,
    dashArray: '16 14',
    duration: 15,
    delay: 1.5,
    glow: true,
    driftY: 14,
  },
  {
    id: 'weft-cross-4',
    d: 'M 1260 -60 C 1150 250, 1340 510, 1200 780 C 1140 880, 1190 940, 1250 980',
    stroke: 'url(#thread-dark-green)',
    strokeWidth: 3,
    opacity: 0.72,
    duration: 22,
    delay: 0.7,
    driftY: -10,
  },
];

const TWIST_NODES = [
  { cx: 340, cy: 190, r: 3.5, delay: 0 },
  { cx: 760, cy: 170, r: 4, delay: 0.8 },
  { cx: 515, cy: 405, r: 3, delay: 1.4 },
  { cx: 970, cy: 325, r: 4, delay: 0.5 },
  { cx: 245, cy: 590, r: 3.5, delay: 1.9 },
  { cx: 1030, cy: 615, r: 3.5, delay: 1.1 },
  { cx: 1235, cy: 410, r: 3, delay: 2.2 },
];

const PARTICLES: ParticleConfig[] = [
  { id: 1, top: '12%', left: '10%', size: 6, color: '#65E6A5', glow: '0 0 14px 3px rgba(101, 230, 165, 0.75)', floatDuration: '7s', pulseDuration: '3.2s', delay: '0s' },
  { id: 2, top: '18%', left: '84%', size: 5, color: '#20B875', glow: '0 0 12px 2px rgba(32, 184, 117, 0.8)', floatDuration: '8.5s', pulseDuration: '2.8s', delay: '0.8s' },
  { id: 3, top: '26%', left: '24%', size: 4, color: '#65E6A5', glow: '0 0 10px 2px rgba(101, 230, 165, 0.65)', floatDuration: '6.5s', pulseDuration: '3.6s', delay: '1.4s' },
  { id: 4, top: '22%', left: '68%', size: 7, color: '#20B875', glow: '0 0 16px 4px rgba(32, 184, 117, 0.7)', floatDuration: '9.5s', pulseDuration: '4s', delay: '0.4s' },
  { id: 5, top: '38%', left: '8%', size: 5, color: '#087A4B', glow: '0 0 14px 3px rgba(32, 184, 117, 0.7)', floatDuration: '7.8s', pulseDuration: '3s', delay: '2.1s' },
  { id: 6, top: '42%', left: '91%', size: 6, color: '#65E6A5', glow: '0 0 14px 3px rgba(101, 230, 165, 0.75)', floatDuration: '8s', pulseDuration: '2.6s', delay: '1.1s' },
  { id: 7, top: '52%', left: '16%', size: 4, color: '#20B875', glow: '0 0 12px 2px rgba(32, 184, 117, 0.75)', floatDuration: '6.8s', pulseDuration: '3.4s', delay: '2.7s' },
  { id: 8, top: '48%', left: '78%', size: 5, color: '#65E6A5', glow: '0 0 12px 2px rgba(101, 230, 165, 0.7)', floatDuration: '9s', pulseDuration: '3.8s', delay: '0.3s' },
  { id: 9, top: '64%', left: '12%', size: 7, color: '#20B875', glow: '0 0 18px 4px rgba(32, 184, 117, 0.65)', floatDuration: '10s', pulseDuration: '4.2s', delay: '1.6s' },
  { id: 10, top: '68%', left: '87%', size: 4, color: '#65E6A5', glow: '0 0 10px 2px rgba(101, 230, 165, 0.75)', floatDuration: '7.2s', pulseDuration: '2.9s', delay: '2.4s' },
  { id: 11, top: '76%', left: '30%', size: 5, color: '#20B875', glow: '0 0 14px 3px rgba(32, 184, 117, 0.7)', floatDuration: '8.2s', pulseDuration: '3.5s', delay: '0.9s' },
  { id: 12, top: '74%', left: '66%', size: 6, color: '#65E6A5', glow: '0 0 15px 3px rgba(101, 230, 165, 0.8)', floatDuration: '7.5s', pulseDuration: '3.1s', delay: '1.9s' },
  { id: 13, top: '84%', left: '48%', size: 4, color: '#20B875', glow: '0 0 11px 2px rgba(32, 184, 117, 0.75)', floatDuration: '6.4s', pulseDuration: '2.7s', delay: '3.1s' },
  { id: 14, top: '10%', left: '46%', size: 4, color: '#65E6A5', glow: '0 0 12px 2px rgba(101, 230, 165, 0.7)', floatDuration: '8.8s', pulseDuration: '3.3s', delay: '1.3s' },
  { id: 15, top: '34%', left: '56%', size: 3, color: '#65E6A5', glow: '0 0 10px 2px rgba(101, 230, 165, 0.65)', floatDuration: '9.2s', pulseDuration: '3.9s', delay: '2.9s' },
  { id: 16, top: '58%', left: '38%', size: 4, color: '#087A4B', glow: '0 0 12px 3px rgba(32, 184, 117, 0.7)', floatDuration: '7.6s', pulseDuration: '3.4s', delay: '0.6s' },
  { id: 17, top: '82%', left: '19%', size: 5, color: '#65E6A5', glow: '0 0 14px 3px rgba(101, 230, 165, 0.75)', floatDuration: '8.6s', pulseDuration: '2.8s', delay: '2.2s' },
  { id: 18, top: '86%', left: '76%', size: 5, color: '#20B875', glow: '0 0 14px 3px rgba(32, 184, 117, 0.75)', floatDuration: '7.1s', pulseDuration: '3.7s', delay: '1.5s' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

const logoVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE_OUT_EXPO,
    },
  },
};

/**
 * Hero section for the TWIST CLUB website.
 * Combines an animated SVG textile-weaving backdrop, CSS-animated glowing particles,
 * framed brand logo, and staggered RTL Arabic typography with CTA actions.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      dir="rtl"
      className="relative min-h-screen w-full overflow-hidden bg-[#080B09] font-cairo flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-24 pb-6"
    >
      {/* Ambient Deep Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(32,184,117,0.14)_0%,rgba(8,122,75,0.06)_45%,transparent_75%)] blur-2xl" />
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(8,122,75,0.16)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 -left-24 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(32,184,117,0.1)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Animated Textile-Thread SVG Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-90"
        >
          <defs>
            <linearGradient id="thread-luminous" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080B09" stopOpacity="0" />
              <stop offset="20%" stopColor="#087A4B" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#65E6A5" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#20B875" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="thread-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#080B09" stopOpacity="0" />
              <stop offset="25%" stopColor="#087A4B" stopOpacity="0.7" />
              <stop offset="55%" stopColor="#20B875" stopOpacity="0.9" />
              <stop offset="85%" stopColor="#65E6A5" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="thread-dark-green" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#080B09" />
              <stop offset="30%" stopColor="#0D1210" />
              <stop offset="50%" stopColor="#143223" />
              <stop offset="70%" stopColor="#0D1210" />
              <stop offset="100%" stopColor="#080B09" />
            </linearGradient>

            <filter id="thread-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle Base Woven Mesh Drift Layer */}
          <g className="animate-weave opacity-55">
            <path
              d="M -100 120 Q 360 220 720 120 T 1540 120"
              fill="none"
              stroke="#101713"
              strokeWidth="2"
            />
            <path
              d="M -100 320 Q 360 420 720 320 T 1540 320"
              fill="none"
              stroke="#0D1210"
              strokeWidth="2.5"
            />
            <path
              d="M -100 540 Q 360 440 720 540 T 1540 540"
              fill="none"
              stroke="#101713"
              strokeWidth="2"
            />
            <path
              d="M -100 770 Q 360 670 720 770 T 1540 770"
              fill="none"
              stroke="#0D1210"
              strokeWidth="2.5"
            />
          </g>

          {/* Animated Weaving Threads */}
          {WEAVING_THREADS.map((thread) => {
            const isDashed = Boolean(thread.dashArray);

            return (
              <motion.path
                key={thread.id}
                d={thread.d}
                fill="none"
                stroke={thread.stroke}
                strokeWidth={thread.strokeWidth}
                strokeLinecap="round"
                strokeDasharray={thread.dashArray}
                filter={thread.glow ? 'url(#thread-glow)' : undefined}
                initial={(isDashed ? { opacity: 0 } : { pathLength: 0, opacity: 0 }) as any}
                animate={{
                  ...(isDashed
                    ? { strokeDashoffset: [0, -160] }
                    : { pathLength: 1 }),
                  opacity: thread.opacity,
                  y: [0, thread.driftY, 0],
                } as any}
                transition={{
                  ...(isDashed
                    ? {
                        strokeDashoffset: {
                          duration: thread.duration * 0.9,
                          repeat: Infinity,
                          ease: 'linear',
                        },
                      }
                    : {
                        pathLength: {
                          duration: 1.6,
                          delay: thread.delay * 0.4,
                          ease: 'easeOut',
                        },
                      }),
                  opacity: { duration: 1.2, delay: thread.delay * 0.4 },
                  y: {
                    duration: thread.duration,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: thread.delay,
                  },
                }}
              />
            );
          })}

          {/* Glowing Thread Intersection Twist Nodes */}
          {TWIST_NODES.map((node, index) => (
            <motion.circle
              key={`twist-node-${index}`}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="#65E6A5"
              filter="url(#thread-glow)"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: [0.15, 0.75, 0.15],
                scale: [0.85, 1.35, 0.85],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: node.delay,
              }}
            />
          ))}
        </svg>

        {/* Soft Edge Vignette for Depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#080B09_100%)] opacity-75" />
      </div>

      {/* Floating Green Glowing Particles (CSS Animations) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {PARTICLES.map((particle) => (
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

      {/* Main Centered Hero Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto w-full py-6"
      >
        {/* Prominent Club Logo (~120px wide, framed cleanly so white JPG background integrates on dark theme) */}
        <motion.div variants={logoVariants} className="relative mb-8">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl bg-[#20B875]/25 blur-xl animate-glow-pulse"
          />
          <div className="relative w-[120px] h-[120px] rounded-2xl bg-white p-1.5 shadow-[0_0_32px_rgba(32,184,117,0.35)] ring-1 ring-[#65E6A5]/40 overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="شعار TWIST CLUB"
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        </motion.div>

        {/* Main Arabic Heading */}
        <motion.h1
          variants={fadeInUpVariants}
          className="text-3xl sm:text-5xl md:text-6xl font-black leading-[1.3] sm:leading-[1.25] tracking-tight text-[#F5F7F5] mb-6"
        >
          أكتر من مجرد{' '}
          <span className="bg-gradient-to-l from-[#65E6A5] via-[#20B875] to-[#087A4B] bg-clip-text text-transparent">
            تجربة جامعية.
          </span>
        </motion.h1>

        {/* Description Paragraph */}
        <motion.p
          variants={fadeInUpVariants}
          className="text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose text-[#A0AAA4] max-w-2xl mx-auto mb-7 font-normal"
        >
          في{' '}
          <span
            dir="ltr"
            className="inline-block font-bold text-[#F5F7F5] tracking-wide"
          >
            TWIST CLUB
          </span>{' '}
          بنؤمن إن الجامعة مش مجرد محاضرات وامتحانات، لكنها فرصة حقيقية لاكتشاف
          قدراتك، وتطوير مهاراتك، وبناء علاقات وخبرات هتفرق معاك في مستقبلك.
        </motion.p>

        {/* Tagline Accent Pill */}
        <motion.div variants={fadeInUpVariants} className="mb-9">
          <p className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#20B875]/35 bg-[#101713]/80 backdrop-blur-md text-sm sm:text-base md:text-lg font-bold text-[#65E6A5] shadow-[0_0_24px_rgba(32,184,117,0.14)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#20B875] shadow-[0_0_8px_#65E6A5]"
            />
            <span>اتعلم، شارك، ابتكر، وسيب بصمتك.</span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#20B875] shadow-[0_0_8px_#65E6A5]"
            />
          </p>
        </motion.div>

        {/* Call-to-Action Buttons */}
        <motion.div
          variants={fadeInUpVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#teams"
            className="group relative inline-flex items-center justify-center w-full sm:w-auto min-w-[210px] px-8 py-3.5 rounded-xl font-bold text-base sm:text-lg text-[#F5F7F5] bg-gradient-to-l from-[#20B875] to-[#087A4B] shadow-[0_0_22px_rgba(32,184,117,0.3)] hover:shadow-[0_0_38px_rgba(32,184,117,0.65)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">اكتشف التيمات</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-l from-[#65E6A5]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </a>

          <a
            href="#why-join"
            className="inline-flex items-center justify-center w-full sm:w-auto min-w-[210px] px-8 py-3.5 rounded-xl font-bold text-base sm:text-lg text-[#F5F7F5] border border-[#20B875]/65 bg-[#0D1210]/70 backdrop-blur-sm hover:border-[#65E6A5] hover:bg-[#20B875]/15 hover:text-[#65E6A5] hover:shadow-[0_0_24px_rgba(32,184,117,0.25)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <span>
              ليه تنضم لـ{' '}
              <span dir="ltr" className="inline-block tracking-wide">
                TWIST
              </span>
              ؟
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="relative z-20 flex justify-center pt-4 pb-2"
      >
        <a
          href="#why-join"
          aria-label="الانتقال إلى القسم التالي"
          className="group flex flex-col items-center gap-1.5 p-2 text-[#A0AAA4] hover:text-[#65E6A5] transition-colors duration-300"
        >
          <span className="flex items-center justify-center w-10 h-10 rounded-full border border-[#20B875]/35 bg-[#0D1210]/70 group-hover:border-[#65E6A5]/70 group-hover:shadow-[0_0_16px_rgba(32,184,117,0.3)] transition-all duration-300">
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center"
            >
              <ChevronDown className="w-5 h-5 text-[#20B875] group-hover:text-[#65E6A5]" />
            </motion.span>
          </span>
        </a>
      </motion.div>

      {/* Subtle Bottom Gradient Overlay Transition to Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080B09] via-[#080B09]/80 to-transparent z-10"
      />
    </section>
  );
}
