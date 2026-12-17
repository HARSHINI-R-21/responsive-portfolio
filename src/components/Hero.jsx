import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, MapPin, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const revealVariants = {
    hidden: { y: shouldReduceMotion ? 0 : '100%', opacity: 0 },
    visible: (delay = 0) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-editorial-grid py-16 sm:py-24"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-teal-400/5 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-navy-900/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-teal-400"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Based in {PERSONAL_INFO.location}</span>
          </motion.div>

          {/* Masked Text Reveal for H1 (Single H1 on the page) */}
          <div className="overflow-hidden">
            <motion.h1
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.08]"
            >
              Hi, I&apos;m{' '}
              <span className="text-teal-400">{PERSONAL_INFO.name}.</span>
            </motion.h1>
          </div>

          <div className="mt-4 overflow-hidden">
            <motion.p
              custom={0.2}
              initial="hidden"
              animate="visible"
              variants={revealVariants}
              className="font-display text-lg font-medium text-slate-300 sm:text-xl md:text-2xl"
            >
              {PERSONAL_INFO.role}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {PERSONAL_INFO.heroIntro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 text-sm font-semibold text-navy-950 transition-all hover:bg-teal-300"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-navy-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-teal-400/60 hover:text-teal-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>

        {/* Right Profile Image Placeholder Column */}
        <motion.div
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-2xl border border-teal-400/20 bg-navy-900/40"
            />
            <div
              role="img"
              aria-label="Profile portrait placeholder for Harshini R"
              className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-navy-900/90 p-6 text-center shadow-2xl"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-teal-400/30 bg-navy-800 text-teal-400">
                <User className="h-10 w-10" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-semibold text-slate-100">
                {PERSONAL_INFO.name}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-teal-400">
                Profile Photo Placeholder
              </p>
              <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-slate-400">
                Replace this container with your portrait image in{' '}
                <code className="font-mono text-slate-300">src/components/Hero.jsx</code>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium tracking-wider text-slate-400 transition-colors hover:text-teal-400 sm:flex"
      >
        <span>SCROLL</span>
        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-teal-400" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
