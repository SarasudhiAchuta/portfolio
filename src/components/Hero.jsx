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
    <section className="relative overflow-hidden border-b border-zinc-900">
      {/* Multi-color floating ambient glows */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-fuchsia-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slower pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-500/15 via-violet-500/15 to-amber-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        {/* Left column: Recruiter value proposition */}
        <Reveal className="lg:col-span-7" direction="left">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            {PROFILE.availability}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="animate-gradient-text bg-gradient-to-r from-white via-cyan-200 to-fuchsia-200 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>
          <p className="mt-3 animate-gradient-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-400 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
            {PROFILE.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-zinc-700 bg-zinc-900/90 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-zinc-800"
            >
              Contact Me
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-3.5 text-sm font-medium text-fuchsia-200 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-400/60 hover:bg-fuchsia-500/20"
            >
              <Linkedin className="h-4 w-4 text-fuchsia-300" />
              LinkedIn
            </a>
          </div>
        </Reveal>

        {/* Right column: Profile Photo + Colorful Recruiter Snapshot Card */}
        <Reveal className="lg:col-span-5" direction="right" delay={150}>
          <div className="rounded-2xl bg-gradient-to-br from-cyan-500/35 via-fuchsia-500/25 to-amber-400/30 p-[1px] shadow-2xl shadow-indigo-500/10">
            <div className="rounded-2xl bg-zinc-900/95 p-6 backdrop-blur-md">
              {/* Photo & Identity Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-fuchsia-500 p-0.5 shadow-lg shadow-fuchsia-500/20">
                    <img
                      src={photoSrc}
                      alt={`${PROFILE.name} profile`}
                      className="h-full w-full rounded-[14px] bg-zinc-950 object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                      Recruiter Snapshot
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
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
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        <Camera className="h-3 w-3 text-cyan-300" />
                        {hasCustomPhoto ? 'Change Photo' : 'Add Photo'}
                      </button>
                      {hasCustomPhoto && (
                        <button
                          type="button"
                          onClick={handleResetPhoto}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-400 transition hover:text-white"
                          title="Reset to default avatar"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {PROFILE.publicReposCount} Public Repos
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-sky-500/30 hover:bg-sky-500/5">
                  <div className="rounded-lg border border-sky-500/30 bg-sky-500/15 p-2 text-sky-300">
                    <Cloud className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">AWS Serverless</h2>
                    <p className="text-xs text-zinc-400">
                      S3, Lambda, API Gateway, DynamoDB, IAM, SNS
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-fuchsia-500/30 hover:bg-fuchsia-500/5">
                  <div className="rounded-lg border border-fuchsia-500/30 bg-fuchsia-500/15 p-2 text-fuchsia-300">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">Frontend Engineering</h2>
                    <p className="text-xs text-zinc-400">
                      React, TypeScript, JavaScript, Tailwind CSS, Vite
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition hover:border-emerald-500/30 hover:bg-emerald-500/5">
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 p-2 text-emerald-300">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">APIs &amp; Data Workflows</h2>
                    <p className="text-xs text-zinc-400">
                      REST API Integration, Python, Health &amp; Weather Apps
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-zinc-800 pt-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 transition hover:text-cyan-300"
                >
                  <Github className="h-4 w-4 text-cyan-400" />
                  github.com/SarasudhiAchuta
                </a>
                <button
                  type="button"
                  onClick={handleCopyGithub}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-indigo-400" />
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
