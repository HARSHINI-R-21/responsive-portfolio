import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Software Development',
    detail: 'Java, Python, and clean web architectures.',
  },
  {
    icon: Database,
    title: 'Database Systems',
    detail: 'Structured data modeling with MySQL and MongoDB.',
  },
  {
    icon: Sparkles,
    title: 'Artificial Intelligence',
    detail: 'Practical AI applications using RAG and vector stores.',
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Editorial Heading Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-400">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            >
              A Little About Me
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {PERSONAL_INFO.aboutIntro}
            </p>
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
              {PERSONAL_INFO.aboutBody}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-800 bg-navy-900/60 p-4 transition-colors hover:border-teal-400/40"
                  >
                    <Icon
                      className="h-5 w-5 text-teal-400"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-display text-sm font-semibold text-slate-100">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
