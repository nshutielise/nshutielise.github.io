import { Download, ExternalLink, X } from 'lucide-react';

interface CvModalProps {
  open: boolean;
  cvUrl: string;
  fullName: string;
  onClose: () => void;
}

export function CvModal({ open, cvUrl, fullName, onClose }: CvModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <div>
            <p className="text-xs font-mono text-slate-500">Curriculum Vitae</p>
            <h3
              id="cv-modal-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {fullName} — Latest CV
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={cvUrl}
              download="Elise_Nshuti_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Open Tab
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100">
          <iframe
            src={cvUrl}
            title={`${fullName} Curriculum Vitae`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
