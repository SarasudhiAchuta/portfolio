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
    <section id="contact" className="relative overflow-hidden bg-cream py-20">
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gradient-to-tr from-moss/55 via-sage/35 to-sand/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5" direction="left">
          <p className="text-xs font-bold uppercase tracking-widest text-sage-deep">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            Let’s connect about your team or next build
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Hiring for a Cloud Engineering, Frontend, or Full-Stack role? Reach out using the form
            or connect directly via LinkedIn and GitHub.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-moss bg-sand/85 px-4 py-3.5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-sage hover:bg-moss/60"
            >
              <span className="inline-flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-sage-deep" />
                LinkedIn Profile &amp; Certifications
              </span>
              <span className="text-xs font-bold text-sage-deep">Open &rarr;</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-moss bg-sand/85 px-4 py-3.5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-sage hover:bg-moss/60"
            >
              <span className="inline-flex items-center gap-3">
                <Github className="h-4 w-4 text-sage-deep" />
                GitHub ({PROFILE.publicReposCount} Public Repositories)
              </span>
              <span className="text-xs font-bold text-sage-deep">Open &rarr;</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" direction="right" delay={120}>
          <div className="rounded-2xl bg-gradient-to-br from-moss via-sage/75 to-sand p-[1.5px] shadow-xl shadow-sage/15">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-sand/95 p-6 sm:p-8"
            >
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Inquiry Type
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition duration-200 ${
                        inquiryType === type
                          ? 'border border-sage-deep/20 bg-gradient-to-r from-moss to-sage text-ink shadow-sm'
                          : 'border border-moss bg-cream/90 text-ink-muted hover:text-ink'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-ink">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter or hiring manager name"
                    className="w-full rounded-xl border border-moss bg-cream/95 px-4 py-3 text-sm text-ink placeholder-ink-muted/70 transition focus:border-sage-deep focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-ink">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-moss bg-cream/95 px-4 py-3 text-sm text-ink placeholder-ink-muted/70 transition focus:border-sage-deep focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={`Share details regarding the ${inquiryType.toLowerCase()}...`}
                  className="w-full rounded-xl border border-moss bg-cream/95 px-4 py-3 text-sm text-ink placeholder-ink-muted/70 transition focus:border-sage-deep focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sage-deep/20 bg-gradient-to-r from-moss via-sage to-sage px-6 py-3.5 text-sm font-bold text-ink shadow-md shadow-sage/25 transition duration-300 hover:-translate-y-0.5 hover:brightness-95"
              >
                <Send className="h-4 w-4 text-sage-deep" />
                Send Message
              </button>

              {submitted && (
                <p className="animate-modal-pop mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-sage-deep">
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
