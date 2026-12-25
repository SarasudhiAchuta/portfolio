import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MAX_RENDER_PAGES = 5;
const TARGET_MAX_WIDTH = 1600;

/**
 * Convert a PDF file into high-resolution JPEG data URLs (one per page).
 */
export async function convertPdfToImages(file) {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: buffer });
  const pdf = await loadingTask.promise;

  const totalPages = Math.min(pdf.numPages, MAX_RENDER_PAGES);
  const images = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2, TARGET_MAX_WIDTH / baseViewport.width);
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);

    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize canvas rendering context.');
    }

    await page.render({ canvasContext: context, viewport }).promise;
    images.push(canvas.toDataURL('image/jpeg', 0.9));
  }

  return {
    images,
    pageCount: pdf.numPages,
    sourceType: 'pdf',
  };
}

/**
 * Convert either a PDF or an image File into an array of preview image data URLs.
 */
export async function convertCertificateFileToImages(file) {
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  if (isPdf) {
    return convertPdfToImages(file);
  }

  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a PDF (.pdf) or an image file (PNG, JPG, WebP).');
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });

  return {
    images: [dataUrl],
    pageCount: 1,
    sourceType: 'image',
  };
}
