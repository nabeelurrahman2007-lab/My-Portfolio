import { useEffect, useState } from 'react';
import { ArrowUpRight, GraduationCap, Pencil, X } from 'lucide-react';
import { EducationItem, MilestoneItem } from '../types/portfolio';

export type ModalTarget =
  | { type: 'education'; item: EducationItem }
  | { type: 'milestone'; item: MilestoneItem }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  onClose: () => void;
  onEdit: (tab: 'education' | 'milestones') => void;
}

export function DetailModal({ target, onClose, onEdit }: DetailModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#071a16]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={target.type === 'education' ? target.item.institution : target.item.title}
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-[0_32px_72px_-20px_rgba(7,26,22,0.38)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {target.type === 'education' ? (
          <div>
            <div
              className="mb-6 flex h-40 w-full items-center justify-center rounded-xl border p-6 shadow-inner"
              style={{
                borderColor: 'var(--accent-border)',
                background: 'linear-gradient(180deg, #ffffff 0%, var(--accent-tint) 100%)',
              }}
            >
              {target.item.logo && !imgError ? (
                <img
                  src={target.item.logo}
                  alt={target.item.institution}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="max-h-full max-w-full object-contain drop-shadow-sm"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-zinc-400">
                  <GraduationCap className="h-8 w-8" />
                  <span className="text-xs font-medium text-zinc-500">
                    {target.item.institution}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs font-medium text-zinc-500">
              <span>{target.item.period}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{target.item.location}</span>
              {target.item.status && (
                <>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{target.item.status}</span>
                </>
              )}
            </p>

            <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-900 pr-8">
              {target.item.institution}
            </h3>
            <p
              className="mt-1 text-sm font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              {target.item.program}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
              {target.item.details || target.item.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
              {target.item.website ? (
                <a
                  href={target.item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  <span>Visit Official Website</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit('education');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit Education</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium text-zinc-500">
              <span style={{ color: 'var(--accent)' }}>{target.item.category}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{target.item.period}</span>
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-900 pr-8">
              {target.item.title}
            </h3>
            <div
              className="my-4 h-[2px] w-12 rounded-full"
              style={{ backgroundColor: 'var(--secondary)' }}
            />
            <p className="text-[15px] leading-relaxed text-zinc-600">
              {target.item.details || target.item.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
              {target.item.link ? (
                <a
                  href={target.item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  <span>Open Reference Link</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit('milestones');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit Milestones</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
