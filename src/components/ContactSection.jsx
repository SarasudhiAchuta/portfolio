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
    <section id="contact" className="relative overflow-hidden bg-ocean py-20">
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gradient-to-tr from-mint/15 via-emerald/20 to-teal/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5" direction="left">
          <p className="text-xs font-bold uppercase tracking-widest text-mint">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-snow">
            Let’s connect about your team or next build
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
            Hiring for a Cloud Engineering, Frontend, or Full-Stack role? Reach out using the form
            or connect directly via LinkedIn and GitHub.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-teal bg-ocean-deep/75 px-4 py-3.5 text-sm font-semibold text-snow transition duration-200 hover:-translate-y-0.5 hover:border-mint/60"
            >
              <span className="inline-flex items-center gap-3">
                <Linkedin className="h-4 w-4 text-mint" />
                LinkedIn Profile &amp; Certifications
              </span>
              <span className="text-xs font-bold text-mint">Open &rarr;</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-teal bg-ocean-deep/75 px-4 py-3.5 text-sm font-semibold text-snow transition duration-200 hover:-translate-y-0.5 hover:border-emerald/70"
            >
              <span className="inline-flex items-center gap-3">
                <Github className="h-4 w-4 text-emerald" />
                GitHub ({PROFILE.publicReposCount} Public Repositories)
              </span>
              <span className="text-xs font-bold text-emerald">Open &rarr;</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" direction="right" delay={120}>
          <div className="rounded-2xl bg-gradient-to-br from-mint/55 via-emerald/55 to-teal p-[1.5px] shadow-2xl">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-ocean-deep/95 p-6 sm:p-8"
            >
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-mist">
                  Inquiry Type
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition duration-200 ${
                        inquiryType === type
                          ? 'bg-gradient-to-r from-emerald to-mint text-ocean-deep shadow-md shadow-mint/15'
                          : 'border border-teal bg-ocean text-mist hover:text-snow'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-snow">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter or hiring manager name"
                    className="w-full rounded-xl border border-teal bg-ocean px-4 py-3 text-sm text-snow placeholder-mist/60 transition focus:border-mint focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-snow">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-teal bg-ocean px-4 py-3 text-sm text-snow placeholder-mist/60 transition focus:border-mint focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-snow">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder={`Share details regarding the ${inquiryType.toLowerCase()}...`}
                  className="w-full rounded-xl border border-teal bg-ocean px-4 py-3 text-sm text-snow placeholder-mist/60 transition focus:border-mint focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald to-mint px-6 py-3.5 text-sm font-bold text-ocean-deep shadow-lg shadow-mint/15 transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>

              {submitted && (
                <p className="animate-modal-pop mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-mint">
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
