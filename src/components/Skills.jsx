import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/60 bg-navy-900/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-400">
            02 / Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Languages, frameworks, databases, and core computer science foundations I work with.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-800 bg-navy-900/70 p-6 transition-colors hover:border-teal-400/40"
            >
              <h3 className="font-display text-lg font-semibold text-slate-100">
                {category.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-slate-700/80 bg-navy-950/80 px-3.5 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-400/60 hover:text-teal-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
