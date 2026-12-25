import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Download,
  ExternalLink,
  FileUp,
  Loader2,
  RotateCcw,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { convertCertificateFileToImages } from '../utils/pdfToImages';

export default function CertificateModal({
  certificate,
  attachedImages,
  onAttachImages,
  onResetImages,
  onClose,
}) {
  const fileInputRef = useRef(null);
  const [converting, setConverting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setErrorMsg('');
    setConverting(false);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.classList.add('overflow-hidden');
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('overflow-hidden');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const images = Array.isArray(attachedImages)
    ? attachedImages
    : attachedImages
      ? [attachedImages]
      : [];

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setErrorMsg('');
    setConverting(true);
    try {
      const result = await convertCertificateFileToImages(file);
      onAttachImages(certificate.id, result.images);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to convert file.');
    } finally {
      setConverting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div className="animate-modal-pop relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-gradient-to-br from-amber-400/40 via-fuchsia-500/35 to-cyan-400/40 p-[1px] shadow-2xl">
        <div className="relative rounded-2xl bg-zinc-950 p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute right-5 top-5 rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Official-Style Digital Certificate Preview or Converted PDF Image */}
          <div className="rounded-xl border border-amber-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2 text-amber-300">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                    {certificate.category || 'Verified Certificate'}
                  </p>
                  <p className="text-xs text-zinc-400">{certificate.issuer}</p>
                </div>
              </div>
              {certificate.badge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {certificate.badge}
                </span>
              )}
            </div>

            {converting ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
                <p className="mt-3 text-sm font-medium text-zinc-200">
                  Converting PDF into certificate image...
                </p>
              </div>
            ) : images.length > 0 ? (
              <div className="mt-5 space-y-4">
                {images.map((imgSrc, idx) => (
                  <div
                    key={`${certificate.id}-page-${idx}`}
                    className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
                  >
                    <img
                      src={imgSrc}
                      alt={`${certificate.title} — Page ${idx + 1}`}
                      className="max-h-[55vh] w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 text-center">
                {certificate.subtitle && (
                  <p className="text-xs font-medium text-zinc-400">{certificate.subtitle}</p>
                )}
                <p className="mt-3 text-xs uppercase tracking-widest text-zinc-500">
                  This certificate is awarded to
                </p>
                <p className="mt-1 bg-gradient-to-r from-white via-amber-200 to-cyan-200 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                  {PROFILE.name}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-4 text-lg font-bold text-white sm:text-xl"
                >
                  {certificate.title}
                </h3>
                {certificate.summary && (
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-zinc-300">
                    {certificate.summary}
                  </p>
                )}

                {certificate.metrics?.length > 0 && (
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {certificate.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-zinc-800 bg-zinc-950/90 px-3 py-2.5"
                      >
                        <p className="text-[11px] text-zinc-400">{metric.label}</p>
                        <p className="mt-0.5 text-sm font-bold text-amber-300">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-zinc-800/80 pt-4 text-xs text-zinc-400 sm:flex-row">
                  <span>{certificate.date}</span>
                  {certificate.signatory && (
                    <span className="text-zinc-300">{certificate.signatory}</span>
                  )}
                </div>
              </div>
            )}

            {certificate.credentialId && (
              <div className="mt-4 text-center">
                <span className="inline-block rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-cyan-300">
                  {certificate.credentialId}
                </span>
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {errorMsg}
            </p>
          )}

          {/* Footer Actions: Real PDF-to-Image Upload + Download + Close */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf,image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload PDF or image certificate"
              />
              <button
                type="button"
                disabled={converting}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-60"
              >
                <FileUp className="h-3.5 w-3.5" />
                {images.length > 0 ? 'Replace PDF / Image' : 'Upload PDF / Image (Auto-Convert)'}
              </button>

              {images.length > 0 && (
                <>
                  <a
                    href={images[0]}
                    download={`${certificate.id || 'certificate'}.jpg`}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Save Image
                  </a>
                  <button
                    type="button"
                    onClick={() => onResetImages(certificate.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 transition hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Card View
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-fuchsia-300 transition hover:border-fuchsia-500/50"
                >
                  LinkedIn Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
