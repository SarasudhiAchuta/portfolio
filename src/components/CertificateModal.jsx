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
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div className="animate-modal-pop relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-gradient-to-br from-seafoam/55 via-jade/60 to-forest p-[1.5px] shadow-2xl">
        <div className="relative rounded-2xl bg-forest-deep p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute right-5 top-5 rounded-lg border border-jade/50 bg-forest p-1.5 text-seafoam transition hover:border-icemint hover:text-icemint"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Official-Style Digital Certificate Preview or Converted PDF Image */}
          <div className="rounded-xl border border-jade/55 bg-gradient-to-br from-forest via-forest-deep to-jade/30 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-jade/45 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg border border-jade/50 bg-jade/25 p-2 text-icemint">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-seafoam">
                    {certificate.category || 'Verified Certificate'}
                  </p>
                  <p className="text-xs font-medium text-icemint/85">{certificate.issuer}</p>
                </div>
              </div>
              {certificate.badge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-seafoam/45 bg-jade/30 px-3 py-1 text-xs font-bold text-icemint">
                  <BadgeCheck className="h-3.5 w-3.5 text-seafoam" />
                  {certificate.badge}
                </span>
              )}
            </div>

            {converting ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-seafoam" />
                <p className="mt-3 text-sm font-semibold text-icemint">
                  Converting PDF into certificate image...
                </p>
              </div>
            ) : images.length > 0 ? (
              <div className="mt-5 space-y-4">
                {images.map((imgSrc, idx) => (
                  <div
                    key={`${certificate.id}-page-${idx}`}
                    className="overflow-hidden rounded-xl border border-jade/50 bg-forest"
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
                  <p className="text-xs font-semibold text-seafoam">{certificate.subtitle}</p>
                )}
                <p className="mt-3 text-xs uppercase tracking-widest text-seafoam/80">
                  This certificate is awarded to
                </p>
                <p className="mt-1 bg-gradient-to-r from-icemint via-seafoam to-icemint bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                  {PROFILE.name}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-4 text-lg font-bold text-icemint sm:text-xl"
                >
                  {certificate.title}
                </h3>
                {certificate.summary && (
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-seafoam">
                    {certificate.summary}
                  </p>
                )}

                {certificate.metrics?.length > 0 && (
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {certificate.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-jade/50 bg-forest/85 px-3 py-2.5"
                      >
                        <p className="text-[11px] font-medium text-seafoam">{metric.label}</p>
                        <p className="mt-0.5 text-sm font-bold text-icemint">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-jade/45 pt-4 text-xs text-seafoam sm:flex-row">
                  <span className="font-medium">{certificate.date}</span>
                  {certificate.signatory && (
                    <span className="font-semibold text-icemint">{certificate.signatory}</span>
                  )}
                </div>
              </div>
            )}

            {certificate.credentialId && (
              <div className="mt-4 text-center">
                <span className="inline-block rounded-lg border border-jade/50 bg-forest px-3 py-1 font-mono text-xs font-semibold text-icemint">
                  {certificate.credentialId}
                </span>
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-seafoam/45 bg-jade/30 px-3 py-2 text-xs font-medium text-icemint">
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-jade/65 bg-jade/25 px-3.5 py-2 text-xs font-semibold text-icemint transition hover:border-seafoam hover:bg-jade/40 disabled:opacity-60"
              >
                <FileUp className="h-3.5 w-3.5 text-seafoam" />
                {images.length > 0 ? 'Replace PDF / Image' : 'Upload PDF / Image (Auto-Convert)'}
              </button>

              {images.length > 0 && (
                <>
                  <a
                    href={images[0]}
                    download={`${certificate.id || 'certificate'}.jpg`}
                    className="inline-flex items-center gap-1 rounded-xl border border-seafoam/45 bg-jade/30 px-3 py-2 text-xs font-semibold text-icemint transition hover:bg-jade/45"
                  >
                    <Download className="h-3.5 w-3.5 text-seafoam" />
                    Save Image
                  </a>
                  <button
                    type="button"
                    onClick={() => onResetImages(certificate.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-jade/50 bg-forest px-3 py-2 text-xs font-medium text-seafoam transition hover:text-icemint"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-jade/50 bg-forest px-4 py-2 text-xs font-semibold text-seafoam transition hover:border-icemint hover:text-icemint"
                >
                  LinkedIn Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-gradient-to-r from-seafoam to-icemint px-4 py-2 text-xs font-bold text-forest transition hover:brightness-105"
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
