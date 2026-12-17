import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/60 py-20 sm:py-28"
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
            03 / Selected Work
          </p>
          <h2
            id="projects-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Academic, hackathon, and personal projects exploring AI, databases, and web engineering.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-navy-900/70 p-6 transition-colors hover:border-teal-400/50 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm font-semibold text-teal-400">
                    {project.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-navy-950/70 px-3 py-1 text-xs font-medium text-slate-300">
                    <FolderGit2 className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-50 transition-colors group-hover:text-teal-300 sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="mt-8">
                <ul
                  aria-label={`Technologies used in ${project.title}`}
                  className="flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-navy-950/90 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-slate-800"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 transition-colors hover:text-teal-300"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
