import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Eye,
  FileImage,
  FileUp,
  Linkedin,
  Loader2,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { CERTIFICATES, PROFILE } from '../data/portfolioData';
import { convertCertificateFileToImages } from '../utils/pdfToImages';
import CertificateModal from './CertificateModal';
import Reveal from './Reveal';

const CERTS_STORAGE_KEY = 'portfolio_custom_certificates';
const CERT_IMAGES_STORAGE_KEY = 'portfolio_certificate_images';

const CERT_THEMES = [
  {
    icon: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
    hover: 'hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10',
    btn: 'border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20',
    link: 'text-amber-400 hover:text-amber-300',
  },
  {
    icon: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200',
    hover: 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10',
    btn: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20',
    link: 'text-cyan-400 hover:text-cyan-300',
  },
  {
    icon: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
    hover: 'hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10',
    btn: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20',
    link: 'text-emerald-400 hover:text-emerald-300',
  },
  {
    icon: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300',
    badge: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-200',
    hover: 'hover:border-fuchsia-500/50 hover:shadow-lg hover:shadow-fuchsia-500/10',
    btn: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-200 hover:bg-fuchsia-500/20',
    link: 'text-fuchsia-400 hover:text-fuchsia-300',
  },
];

export default function CertificationsSection() {
  const [customCerts, setCustomCerts] = useState(() => {
    try {
      const saved = localStorage.getItem(CERTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [certImages, setCertImages] = useState(() => {
    try {
      const saved = localStorage.getItem(CERT_IMAGES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [selectedCert, setSelectedCert] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [convertingFormPdf, setConvertingFormPdf] = useState(false);
  const [formPdfError, setFormPdfError] = useState('');
  const [formImages, setFormImages] = useState([]);
  const [formFileName, setFormFileName] = useState('');
  const [form, setForm] = useState({
    title: '',
    issuer: '',
    date: '',
    summary: '',
    credentialId: '',
    credentialUrl: '',
  });

  const allCertificates = [...customCerts, ...CERTIFICATES];

  const handleFormFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFormPdfError('');
    setConvertingFormPdf(true);
    try {
      const result = await convertCertificateFileToImages(file);
      setFormImages(result.images);
      setFormFileName(file.name);
    } catch (err) {
      setFormPdfError(err instanceof Error ? err.message : 'Failed to convert file.');
      setFormImages([]);
      setFormFileName('');
    } finally {
      setConvertingFormPdf(false);
    }
  };

  const handleAttachImages = (id, images) => {
    const updated = { ...certImages, [id]: images };
    setCertImages(updated);
    try {
      localStorage.setItem(CERT_IMAGES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetImages = (id) => {
    const updated = { ...certImages };
    delete updated[id];
    setCertImages(updated);
    try {
      localStorage.setItem(CERT_IMAGES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddCertificate = (event) => {
    event.preventDefault();
    const id = `custom-${Date.now()}`;
    const newCert = {
      id,
      badge: 'Verified Credential',
      category: 'Certificate',
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      date: form.date.trim() || 'Completed',
      summary: form.summary.trim(),
      credentialId: form.credentialId.trim(),
      credentialUrl: form.credentialUrl.trim(),
      isCustom: true,
    };

    const updated = [newCert, ...customCerts];
    setCustomCerts(updated);
    try {
      localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    if (formImages.length > 0) {
      handleAttachImages(id, formImages);
    }

    setForm({
      title: '',
      issuer: '',
      date: '',
      summary: '',
      credentialId: '',
      credentialUrl: '',
    });
    setFormImages([]);
    setFormFileName('');
    setFormPdfError('');
    setShowAddForm(false);
  };

  const handleRemoveCustom = (id) => {
    const updated = customCerts.filter((cert) => cert.id !== id);
    setCustomCerts(updated);
    try {
      localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
    handleResetImages(id);
  };

  const getImagesForCert = (id) => {
    const entry = certImages[id];
    if (!entry) return [];
    return Array.isArray(entry) ? entry : [entry];
  };

  return (
    <section id="certificates" className="border-b border-zinc-900 bg-zinc-900/25 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-xs font-semibold uppercase tracking-widest text-transparent">
                Credentials
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Certificates &amp; Licenses
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Click <span className="font-semibold text-zinc-200">View Certificate</span> on any
                card to view the credential or upload a real PDF to convert &amp; preview it as an image.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-400/60 hover:bg-amber-500/20"
              >
                {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4 text-amber-400" />}
                {showAddForm ? 'Cancel' : 'Add Certificate'}
              </button>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-fuchsia-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-pink-500/20 transition hover:brightness-110"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </Reveal>

        {/* Interactive Add Certificate Form with PDF-to-Image Converter */}
        {showAddForm && (
          <form
            onSubmit={handleAddCertificate}
            className="animate-modal-pop mt-8 rounded-2xl border border-amber-500/30 bg-zinc-900/80 p-6"
          >
            <h3 className="text-sm font-bold text-white">Add a New Certificate (Supports PDF to Image)</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Certificate title (e.g. AWS Cloud Practitioner)"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Issuer (e.g. NPTEL / AWS / Coursera)"
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Date (e.g. Oct 2026)"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Credential ID or Roll No (optional)"
                value={form.credentialId}
                onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="url"
                placeholder="External link (optional)"
                value={form.credentialUrl}
                onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none sm:col-span-2"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Score or brief summary (optional)"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="mt-4 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
            />

            {/* PDF / Image upload converter */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20">
                {convertingFormPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileUp className="h-4 w-4" />
                )}
                <span>
                  {convertingFormPdf
                    ? 'Converting PDF to image...'
                    : 'Attach PDF or Image Certificate'}
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf,image/*"
                  onChange={handleFormFileChange}
                  className="hidden"
                />
              </label>

              {formImages.length > 0 && (
                <div className="flex items-center gap-3 text-xs text-emerald-300">
                  <FileImage className="h-4 w-4" />
                  <span>
                    Converted {formFileName} ({formImages.length} page{formImages.length > 1 ? 's' : ''})
                  </span>
                </div>
              )}
              {formPdfError && (
                <p className="text-xs text-rose-300">{formPdfError}</p>
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={convertingFormPdf}
                className="rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 px-5 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
              >
                Save Certificate
              </button>
            </div>
          </form>
        )}

        {/* Certificate Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {allCertificates.map((cert, index) => {
            const theme = CERT_THEMES[index % CERT_THEMES.length];
            const cardImages = getImagesForCert(cert.id);
            return (
              <Reveal key={cert.id} delay={index * 110}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/75 p-6 transition duration-300 hover:-translate-y-1.5 ${theme.hover}`}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl border p-2.5 ${theme.icon}`}>
                          <Award className="h-5 w-5" />
                        </div>
                        {cert.badge && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold ${theme.badge}`}
                          >
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {cert.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                          {cert.date}
                        </span>
                        {cert.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustom(cert.id)}
                            aria-label="Remove added certificate"
                            className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white">{cert.title}</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">{cert.issuer}</p>

                    {cert.summary && (
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {cert.summary}
                      </p>
                    )}

                    {/* Inline Thumbnail Preview when a PDF/Image has been converted & attached */}
                    {cardImages.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="mt-4 block w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-left transition hover:border-cyan-400/50"
                      >
                        <img
                          src={cardImages[0]}
                          alt={`${cert.title} preview`}
                          className="h-36 w-full object-cover object-top"
                        />
                      </button>
                    )}

                    {cert.credentialId && (
                      <p className="mt-3 inline-block rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                        {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${theme.btn}`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {cardImages.length > 0 ? 'View Certificate Image' : 'View Certificate'}
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-semibold transition ${theme.link}`}
                      >
                        LinkedIn
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        attachedImages={selectedCert ? getImagesForCert(selectedCert.id) : []}
        onAttachImages={handleAttachImages}
        onResetImages={handleResetImages}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
