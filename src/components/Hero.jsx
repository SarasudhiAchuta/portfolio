import { useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  Cloud,
  Code2,
  Copy,
  Github,
  Layers,
  Linkedin,
  RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const PHOTO_STORAGE_KEY = 'portfolio_profile_photo';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [photoSrc, setPhotoSrc] = useState(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY) || PROFILE.photoUrl;
    } catch {
      return PROFILE.photoUrl;
    }
  });
  const [hasCustomPhoto, setHasCustomPhoto] = useState(() => {
    try {
      return Boolean(localStorage.getItem(PHOTO_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const fileInputRef = useRef(null);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.githubUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setPhotoSrc(result);
      setHasCustomPhoto(true);
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, result);
      } catch {
        // Ignore storage quota errors for very large images
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = () => {
    setPhotoSrc(PROFILE.photoUrl);
    setHasCustomPhoto(false);
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-teal/80 bg-gradient-to-b from-ocean-deep via-ocean to-teal/40">
      {/* Floating ambient mint & teal glows */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-mint/20 via-emerald/20 to-teal/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slower pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-gradient-to-tr from-emerald/20 via-teal/30 to-mint/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        {/* Left column: Recruiter value proposition */}
        <Reveal className="lg:col-span-7" direction="left">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/45 bg-teal/65 px-4 py-1.5 text-xs font-semibold text-mint shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
            {PROFILE.availability}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="animate-gradient-text bg-gradient-to-r from-snow via-mint to-emerald bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>
          <p className="mt-3 text-xl font-bold text-mint sm:text-2xl">
            {PROFILE.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald to-mint px-6 py-3.5 text-sm font-bold text-ocean-deep shadow-lg shadow-mint/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-emerald/50 bg-teal/75 px-6 py-3.5 text-sm font-semibold text-snow transition duration-300 hover:-translate-y-0.5 hover:border-mint hover:bg-teal"
            >
              Contact Me
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-mint/35 bg-ocean-deep/70 px-4 py-3.5 text-sm font-semibold text-mint transition duration-300 hover:-translate-y-0.5 hover:border-mint hover:bg-teal/60"
            >
              <Linkedin className="h-4 w-4 text-mint" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        {/* Right column: Profile Photo + Recruiter Snapshot Card */}
        <Reveal className="lg:col-span-5" direction="right" delay={150}>
          <div className="rounded-2xl bg-gradient-to-br from-mint/60 via-emerald/50 to-teal p-[1.5px] shadow-2xl shadow-ocean-deep/60">
            <div className="rounded-2xl bg-ocean-deep/95 p-6 backdrop-blur-md">
              {/* Photo & Identity Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-teal pb-5">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-tr from-teal via-emerald to-mint p-0.5 shadow-lg shadow-mint/15">
                    <img
                      src={photoSrc}
                      alt={`${PROFILE.name} profile`}
                      className="h-full w-full rounded-[14px] bg-ocean object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-mint">
                      Recruiter Snapshot
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-snow">
                      {PROFILE.name}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                        aria-label="Upload profile photo"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald/50 bg-teal/65 px-2.5 py-1 text-[11px] font-semibold text-mint transition hover:bg-teal"
                      >
                        <Camera className="h-3 w-3 text-mint" />
                        {hasCustomPhoto ? 'Change Photo' : 'Add Photo'}
                      </button>
                      {hasCustomPhoto && (
                        <button
                          type="button"
                          onClick={handleResetPhoto}
                          className="inline-flex items-center gap-1 rounded-lg border border-teal bg-ocean px-2 py-1 text-[11px] text-mist transition hover:text-snow"
                          title="Reset to default avatar"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <span className="rounded-full border border-emerald/50 bg-emerald/20 px-3 py-1 text-xs font-bold text-mint">
                  {PROFILE.publicReposCount} Public Repos
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-teal hover:bg-teal/35">
                  <div className="rounded-lg border border-emerald/40 bg-teal/70 p-2 text-mint">
                    <Cloud className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-snow">AWS Serverless</h2>
                    <p className="text-xs text-mist">
                      S3, Lambda, API Gateway, DynamoDB, IAM, SNS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-teal hover:bg-teal/35">
                  <div className="rounded-lg border border-mint/40 bg-emerald/25 p-2 text-mint">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-snow">Frontend Engineering</h2>
                    <p className="text-xs text-mist">
                      React, TypeScript, JavaScript, Tailwind CSS, Vite
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-teal hover:bg-teal/35">
                  <div className="rounded-lg border border-emerald/40 bg-ocean p-2 text-emerald">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-snow">APIs &amp; Data Workflows</h2>
                    <p className="text-xs text-mist">
                      REST API Integration, Python, Health &amp; Weather Apps
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-teal pt-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-mist transition hover:text-mint"
                >
                  <Github className="h-4 w-4 text-mint" />
                  github.com/SarasudhiAchuta
                </a>
                <button
                  type="button"
                  onClick={handleCopyGithub}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald/50 bg-teal/70 px-3 py-1.5 text-xs font-semibold text-snow transition hover:border-mint hover:text-mint"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-mint" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-mint" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
