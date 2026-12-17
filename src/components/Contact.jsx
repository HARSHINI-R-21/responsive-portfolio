import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isValidated, setIsValidated] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (isValidated) {
      setIsValidated(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsValidated(false);
      return;
    }
    setErrors({});
    setIsValidated(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-navy-900/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal-400">
              04 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Have an interesting opportunity or project idea? I&apos;d love to connect.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${PERSONAL_INFO.emailPlaceholder}`}
                className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-navy-900/70 p-4 text-sm text-slate-200 transition-colors hover:border-teal-400/50 hover:text-teal-300"
              >
                <Mail className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">Email (Placeholder)</span>
                  <span className="font-medium">{PERSONAL_INFO.emailPlaceholder}</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-navy-900/70 p-4 text-sm text-slate-200 transition-colors hover:border-teal-400/50 hover:text-teal-300"
              >
                <Github className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">GitHub</span>
                  <span className="font-medium">github.com/HARSHINI-R-21</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-slate-800 bg-navy-900/70 p-4 text-sm text-slate-200 transition-colors hover:border-teal-400/50 hover:text-teal-300"
              >
                <Linkedin className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-400">LinkedIn (Placeholder)</span>
                  <span className="font-medium">Connect on LinkedIn</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800 bg-navy-900/70 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-navy-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-navy-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  placeholder="Internship inquiry or project collaboration"
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-navy-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none"
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-700 bg-navy-950 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              {isValidated && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-teal-400/30 bg-teal-400/10 p-3.5 text-xs leading-relaxed text-teal-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <span>
                    Form inputs validated locally. Note: Contact delivery is currently unconfigured—please connect an email service (such as Formspree or EmailJS) or backend endpoint to send messages.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-400 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-300 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Validate Message</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
