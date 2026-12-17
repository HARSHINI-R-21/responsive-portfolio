import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-navy-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-400/30 bg-navy-900 font-display text-xs font-bold text-slate-100">
            {PERSONAL_INFO.initials}
            <span className="text-teal-400">.</span>
          </span>
          <span className="text-sm text-slate-400">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-slate-400 transition-colors hover:text-teal-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.linkedinPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-slate-400 transition-colors hover:text-teal-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.emailPlaceholder}`}
            aria-label="Send email"
            className="text-slate-400 transition-colors hover:text-teal-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-navy-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-teal-400/50 hover:text-teal-400"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
