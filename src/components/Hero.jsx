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
    <section className="relative overflow-hidden border-b border-jade/40 bg-gradient-to-b from-forest-deep via-forest to-jade/25">
      {/* Floating ambient jade & seafoam glows */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-seafoam/20 via-jade/25 to-icemint/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slower pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-gradient-to-tr from-jade/25 via-forest/40 to-seafoam/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        {/* Left column: Recruiter value proposition */}
        <Reveal className="lg:col-span-7" direction="left">
          <span className="inline-flex items-center gap-2 rounded-full border border-jade/60 bg-jade/20 px-4 py-1.5 text-xs font-semibold text-icemint shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-seafoam" />
            {PROFILE.availability}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="animate-gradient-text bg-gradient-to-r from-icemint via-seafoam to-icemint bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>
          <p className="mt-3 text-xl font-bold text-seafoam sm:text-2xl">
            {PROFILE.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-icemint/85 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-seafoam to-icemint px-6 py-3.5 text-sm font-bold text-forest shadow-lg shadow-forest-deep/35 transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-jade/65 bg-jade/25 px-6 py-3.5 text-sm font-semibold text-icemint transition duration-300 hover:-translate-y-0.5 hover:border-seafoam hover:bg-jade/40"
            >
              Contact Me
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-seafoam/40 bg-forest-deep/75 px-4 py-3.5 text-sm font-semibold text-seafoam transition duration-300 hover:-translate-y-0.5 hover:border-icemint hover:text-icemint"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        {/* Right column: Profile Photo + Recruiter Snapshot Card */}
        <Reveal className="lg:col-span-5" direction="right" delay={150}>
          <div className="rounded-2xl bg-gradient-to-br from-seafoam/55 via-jade/55 to-forest p-[1.5px] shadow-2xl shadow-forest-deep/60">
            <div className="rounded-2xl bg-forest-deep/95 p-6 backdrop-blur-md">
              {/* Photo & Identity Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-jade/45 pb-5">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-tr from-jade via-seafoam to-icemint p-0.5 shadow-lg">
                    <img
                      src={photoSrc}
                      alt={`${PROFILE.name} profile`}
                      className="h-full w-full rounded-[14px] bg-forest object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-seafoam">
                      Recruiter Snapshot
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-icemint">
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
                        className="inline-flex items-center gap-1.5 rounded-lg border border-jade/60 bg-jade/25 px-2.5 py-1 text-[11px] font-semibold text-icemint transition hover:bg-jade/40"
                      >
                        <Camera className="h-3 w-3 text-seafoam" />
                        {hasCustomPhoto ? 'Change Photo' : 'Add Photo'}
                      </button>
                      {hasCustomPhoto && (
                        <button
                          type="button"
                          onClick={handleResetPhoto}
                          className="inline-flex items-center gap-1 rounded-lg border border-jade/40 bg-forest px-2 py-1 text-[11px] text-seafoam transition hover:text-icemint"
                          title="Reset to default avatar"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <span className="rounded-full border border-seafoam/45 bg-jade/30 px-3 py-1 text-xs font-bold text-icemint">
                  {PROFILE.publicReposCount} Public Repos
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-jade/45 hover:bg-jade/15">
                  <div className="rounded-lg border border-jade/50 bg-jade/25 p-2 text-icemint">
                    <Cloud className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-icemint">AWS Serverless</h2>
                    <p className="text-xs text-seafoam">
                      S3, Lambda, API Gateway, DynamoDB, IAM, SNS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-jade/45 hover:bg-jade/15">
                  <div className="rounded-lg border border-seafoam/40 bg-forest p-2 text-seafoam">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-icemint">Frontend Engineering</h2>
                    <p className="text-xs text-seafoam">
                      React, TypeScript, JavaScript, Tailwind CSS, Vite
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-jade/45 hover:bg-jade/15">
                  <div className="rounded-lg border border-jade/50 bg-jade/25 p-2 text-icemint">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-icemint">APIs &amp; Data Workflows</h2>
                    <p className="text-xs text-seafoam">
                      REST API Integration, Python, Health &amp; Weather Apps
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-jade/45 pt-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-seafoam transition hover:text-icemint"
                >
                  <Github className="h-4 w-4 text-icemint" />
                  github.com/SarasudhiAchuta
                </a>
                <button
                  type="button"
                  onClick={handleCopyGithub}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-jade/60 bg-jade/25 px-3 py-1.5 text-xs font-semibold text-icemint transition hover:border-seafoam"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-seafoam" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-seafoam" />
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
