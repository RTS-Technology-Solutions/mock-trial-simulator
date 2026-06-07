import * as pdfjsLib from 'pdfjs-dist';

// The workerSrc needs to be a URL. For esm.sh and importmap,
// it's often most reliable to use the direct full URL to the worker hosted by esm.sh.
// The importmap entry for "pdfjs-dist/build/pdf.worker.min.js" isn't directly used by pdfjsLib.GlobalWorkerOptions.workerSrc
// in a way that resolves to a path without more complex logic (like import.meta.resolve, not always available/simple).
const workerSrc = 'https://esm.sh/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

// Ensure workerSrc is set only in browser-like environments.
if (typeof window !== 'undefined' && window.document) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
}

export const extractTextFromPdf = async (file: File): Promise<string> => {
  const arrayBuffer = await file.arrayBuffer();
  // The 'getDocument' type from pdfjs-dist from esm.sh might appear different
  // to local TS. Using 'any' if type conflicts arise with strict settings,
  // or ensure @types/pdfjs-dist is aligned if used (though esm.sh provides types).
  const pdf = await (pdfjsLib.getDocument({ data: arrayBuffer }).promise as Promise<any>);
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    // Ensure 'item.str' is correctly typed if issues arise.
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    fullText += pageText + '\n\n'; // Add newline between pages
  }

  return fullText.trim();
};