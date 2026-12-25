import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const INQUIRY_TYPES = [
  'Full-Time Role',
  'Internship Opportunity',
  'Freelance / Project',
];

export default function ContactSection() {
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20">
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gradient-to-tr from-fuchsia-500/15 via-indigo-500/15 to-cyan-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5" direction="left">
          <p className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Let’s connect about your team or next build
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Hiring for a Cloud Engineering, Frontend, or Full-Stack role? Reach out using the form
            or connect directly via LinkedIn and GitHub.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-fuchsia-500/25 bg-zinc-900/75 px-4 py-3.5 text-sm font-medium text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-fuchsia-400/60"
            >
              <span className="inline-flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-fuchsia-400" />
                LinkedIn Profile &amp; Certifications
              </span>
              <span className="text-xs font-semibold text-fuchsia-300">Open &rarr;</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-cyan-500/25 bg-zinc-900/75 px-4 py-3.5 text-sm font-medium text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60"
            >
              <span className="inline-flex items-center gap-3">
                <Github className="h-4 w-4 text-cyan-400" />
                GitHub ({PROFILE.publicReposCount} Public Repositories)
              </span>
              <span className="text-xs font-semibold text-cyan-300">Open &rarr;</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" direction="right" delay={120}>
          <div className="rounded-2xl bg-gradient-to-br from-cyan-500/30 via-indigo-500/25 to-fuchsia-500/30 p-[1px] shadow-xl">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-zinc-900/95 p-6 sm:p-8"
            >
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Inquiry Type
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-medium transition duration-200 ${
                        inquiryType === type
                          ? 'bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 text-white shadow-md shadow-indigo-500/20'
                          : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter or hiring manager name"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-fuchsia-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={`Share details regarding the ${inquiryType.toLowerCase()}...`}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>

              {submitted && (
                <p className="animate-modal-pop mt-4 flex items-center justify-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Message recorded! Connect Formspree or Web3Forms to forward messages to your inbox.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
