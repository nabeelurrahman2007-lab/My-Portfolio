import { useState } from 'react';
import { EducationItem } from '../types/portfolio';

interface HeroMonogramProps {
  name: string;
  quote: string;
  portraitUrl: string;
  education: EducationItem[];
  closingDua: string;
}

export function HeroMonogram({
  name,
  quote,
  portraitUrl,
  education,
  closingDua,
}: HeroMonogramProps) {
  const [portraitError, setPortraitError] = useState(false);
  const showPortrait = Boolean(portraitUrl.trim()) && !portraitError;

  const initials = name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (showPortrait) {
    return (
      <div className="deep-panel-gradient relative h-full min-h-[390px] overflow-hidden rounded-2xl border border-white/20">
        <img
          src={portraitUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setPortraitError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7 text-white">
          <div
            className="mb-3 h-[2px] w-12 rounded-full"
            style={{ backgroundColor: 'var(--secondary)' }}
          />
          <p className="font-display text-2xl leading-snug italic text-white/95">
            &ldquo;{quote}&rdquo;
          </p>
          <p className="mt-3 text-xs tracking-wide text-white/80">{closingDua}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="deep-panel-gradient relative flex h-full min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 text-white">
      {/* Subtle warm radial glow accents inside deep panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: 'var(--secondary)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: 'var(--accent-bright)' }}
      />

      {/* Slowly drifting geometric 8-point lattice pattern */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="lattice-drift pointer-events-none absolute -right-16 -top-16 h-80 w-80 text-white/[0.08]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <rect x="80" y="80" width="240" height="240" />
        <rect x="80" y="80" width="240" height="240" transform="rotate(45 200 200)" />
        <circle cx="200" cy="200" r="118" />
        <circle cx="200" cy="200" r="76" />
        <line x1="200" y1="20" x2="200" y2="380" />
        <line x1="20" y1="200" x2="380" y2="200" />
        <line x1="73" y1="73" x2="327" y2="327" />
        <line x1="327" y1="73" x2="73" y2="327" />
      </svg>

      <div className="relative flex items-start justify-between gap-4">
        <span
          className="font-display text-3xl font-semibold tracking-tight"
          style={{ color: '#f6d899' }}
        >
          {initials || 'NR'}
        </span>
        <span className="font-mono text-xs text-white/70 tabular-nums">
          Karachi · BS-SE
        </span>
      </div>

      <div className="relative my-10">
        <p className="font-display text-2xl sm:text-[1.8rem] font-normal italic leading-[1.35] text-white drop-shadow-sm">
          &ldquo;{quote}&rdquo;
        </p>
        <div
          className="mt-5 h-[2px] w-16 rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--secondary) 0%, transparent 100%)',
          }}
        />
        <p className="mt-4 text-sm leading-relaxed text-white/80">{closingDua}</p>
      </div>

      {education.length > 0 && (
        <div className="relative border-t border-white/15 pt-5">
          <p className="text-xs text-white/65 mb-3">Academic Institutions</p>
          <div className="flex flex-wrap items-center gap-3">
            {education.slice(0, 3).map((edu) => (
              <div
                key={edu.id}
                className="flex h-12 items-center justify-center rounded-lg bg-white px-3 py-1.5 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
                title={edu.institution}
              >
                <img
                  src={edu.logo}
                  alt={edu.institution}
                  referrerPolicy="no-referrer"
                  className="h-full max-w-[96px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
