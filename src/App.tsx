import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  GraduationCap,
  Mail,
  Palette,
  Pencil,
  Printer,
} from 'lucide-react';
import { DetailModal, ModalTarget } from './components/DetailModal';
import { EditorDrawer, EditorTab } from './components/EditorDrawer';
import { Header } from './components/Header';
import { HeroMonogram } from './components/HeroMonogram';
import { Reveal } from './components/Reveal';
import { usePortfolio } from './hooks/usePortfolio';
import { MilestoneItem } from './types/portfolio';

type MilestoneFilter = 'All' | MilestoneItem['category'];

const FILTER_OPTIONS: MilestoneFilter[] = [
  'All',
  'Coursework',
  'Project',
  'Scholarship',
  'Goal',
];

const CATEGORY_TEXT_COLOR: Record<MilestoneItem['category'], string> = {
  Coursework: 'var(--accent)',
  Project: '#1d4e89',
  Scholarship: '#9a6b1f',
  Goal: '#0f6b75',
};

function getInstitutionAccent(id: string): { topBar: string; tint: string } {
  const lower = id.toLowerCase();
  if (lower.includes('kiet')) {
    return {
      topBar: 'linear-gradient(90deg, #1d4e89 0%, #e07b1c 100%)',
      tint: 'rgba(29, 78, 137, 0.05)',
    };
  }
  if (lower.includes('hikmah')) {
    return {
      topBar: 'linear-gradient(90deg, #2b77ab 0%, #0f6251 100%)',
      tint: 'rgba(43, 119, 171, 0.06)',
    };
  }
  if (lower.includes('fazaia')) {
    return {
      topBar: 'linear-gradient(90deg, #1f6fa8 0%, #c99233 100%)',
      tint: 'rgba(201, 146, 51, 0.07)',
    };
  }
  return {
    topBar: 'linear-gradient(90deg, var(--accent) 0%, var(--secondary) 100%)',
    tint: 'var(--accent-tint)',
  };
}

function EducationLogo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-zinc-400">
        <GraduationCap className="h-7 w-7" />
        <span className="text-[11px] font-medium text-zinc-500">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="max-h-full max-w-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
    />
  );
}

export default function App() {
  const {
    data,
    updateData,
    resetPortfolio,
    exportPortfolioJson,
    importPortfolioJson,
    lastSavedNotice,
  } = usePortfolio();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [milestoneFilter, setMilestoneFilter] = useState<MilestoneFilter>('All');

  const activeTheme = data.theme || 'emerald';

  const openEditor = (tab: EditorTab = 'profile') => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const filteredMilestones = useMemo(() => {
    if (milestoneFilter === 'All') return data.milestones;
    return data.milestones.filter((item) => item.category === milestoneFilter);
  }, [data.milestones, milestoneFilter]);

  return (
    <div
      id="top"
      data-theme={activeTheme}
      className="min-h-screen bg-[var(--surface-canvas)] text-[#14171A] transition-colors duration-300"
    >
      <Header name={data.profile.name} onOpenEditor={() => openEditor('profile')} />

      <main>
        {/* 1. Atmospheric Split Hero Section */}
        <section className="hero-atmosphere border-b border-zinc-200/70">
          <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Typographic Anchor */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p
                    className="text-sm font-semibold tracking-wide"
                    style={{ color: 'var(--accent)' }}
                  >
                    {data.profile.role}
                  </p>

                  <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-zinc-900">
                    {data.profile.heroTitle}
                  </h1>

                  <div
                    className="mt-5 h-[3px] w-16 rounded-full"
                    style={{
                      background:
                        'linear-gradient(90deg, var(--accent) 0%, var(--secondary) 100%)',
                    }}
                  />

                  <p className="mt-6 max-w-xl text-[16px] leading-[1.72] text-zinc-600">
                    {data.profile.heroLead}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3 no-print">
                    <a
                      href="#education"
                      className="btn-accent inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
                    >
                      {data.profile.ctaLabel || 'Explore Education'}
                    </a>
                    <button
                      type="button"
                      onClick={() => openEditor('style')}
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-800 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)] hover:shadow-[0_10px_24px_-10px_var(--accent-glow)] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Palette className="h-4 w-4" style={{ color: 'var(--secondary)' }} />
                      <span>Colors &amp; Theme</span>
                    </button>
                  </div>
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200/80 pt-5 text-xs font-medium text-zinc-500">
                  <span>{data.profile.location}</span>
                  <span aria-hidden="true" style={{ color: 'var(--secondary)' }}>
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-zinc-600">
                    ID {data.profile.studentId}
                  </span>
                  <span aria-hidden="true" style={{ color: 'var(--secondary)' }}>
                    ·
                  </span>
                  <span>{data.profile.currentCourse}</span>
                </div>
              </div>

              {/* Right Visual Anchor */}
              <div className="lg:col-span-5">
                <HeroMonogram
                  name={data.profile.name}
                  quote={data.vision.quote}
                  portraitUrl={data.profile.portraitUrl}
                  education={data.education}
                  closingDua={data.vision.closingDua}
                />
              </div>
            </div>

            {/* Full-width academic facts card strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: 'Degree Program', value: 'BS Software Engineering', mono: false },
                { label: 'Student ID', value: data.profile.studentId, mono: true },
                { label: 'Featured Course', value: data.profile.currentCourse, mono: false },
                { label: 'Instructor', value: data.profile.instructor, mono: false },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="card-elevated rounded-xl border border-zinc-200/80 bg-white/90 px-5 py-4 backdrop-blur-sm"
                >
                  <p className="text-xs font-medium text-zinc-500">{fact.label}</p>
                  <p
                    className={`mt-1 text-base sm:text-lg font-semibold text-zinc-900 ${
                      fact.mono ? 'font-mono tabular-nums' : 'font-display'
                    }`}
                  >
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tinted Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="marquee-wrap overflow-hidden border-b border-white/10 py-3.5 text-xs font-medium tracking-wide text-white/85 select-none"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-deep) 0%, var(--accent) 50%, var(--accent-deep-end) 100%)',
          }}
        >
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Vision &amp; Character</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
                <span>Software Engineering</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
                <span>KIET University, Karachi</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
                <span>Al Hikmah Institute</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
                <span>Fazaia Degree College, Faisal Base</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
                <span>Small steps today, big dreams tomorrow</span>
                <span style={{ color: 'var(--secondary)' }}>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Vision & Ambitions Section */}
        <section
          id="vision"
          className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24"
        >
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-4">
                  <p
                    className="text-xs font-semibold tracking-wide"
                    style={{ color: 'var(--accent)' }}
                  >
                    Purpose &amp; Direction
                  </p>
                  <button
                    type="button"
                    onClick={() => openEditor('vision')}
                    className="no-print inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-[var(--accent)] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900">
                  {data.vision.ambitionsHeading}
                </h2>

                <blockquote className="deep-panel-gradient relative mt-8 overflow-hidden rounded-2xl p-7 text-white">
                  <div
                    className="mb-3 h-[2px] w-10 rounded-full"
                    style={{ backgroundColor: 'var(--secondary)' }}
                  />
                  <p className="font-display text-xl italic leading-relaxed text-white/95">
                    &ldquo;{data.vision.quote}&rdquo;
                  </p>
                </blockquote>
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <p className="text-[17px] leading-[1.82] text-zinc-700">
                  {data.vision.ambitionsBody}
                </p>

                {/* Guiding Principles */}
                <div className="mt-10 space-y-4">
                  {data.principles.map((principle, index) => (
                    <Reveal key={principle.id} delay={index * 70}>
                      <div className="card-elevated grid grid-cols-1 gap-2 rounded-xl border border-zinc-200/80 bg-white p-5 sm:grid-cols-12 sm:gap-6">
                        <h3
                          className="font-display text-base font-semibold sm:col-span-5"
                          style={{ color: 'var(--accent)' }}
                        >
                          {principle.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-600 sm:col-span-7">
                          {principle.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 3. Education Background Section with Extracted Institution Pictures */}
        <section
          id="education"
          className="relative overflow-hidden border-y border-zinc-200/80 bg-white py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full opacity-40 blur-3xl"
            style={{ backgroundColor: 'var(--accent-soft)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full opacity-45 blur-3xl"
            style={{ backgroundColor: 'var(--secondary-soft)' }}
          />

          <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p
                    className="text-xs font-semibold tracking-wide"
                    style={{ color: 'var(--accent)' }}
                  >
                    Education Background
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900">
                    {data.vision.firstStepHeading}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
                    {data.vision.firstStepIntro}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEditor('education')}
                  className="no-print inline-flex items-center gap-1.5 self-start rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 shadow-sm transition-all hover:border-[var(--accent-border)] hover:text-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer sm:self-end"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit Education</span>
                </button>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
              {data.education.map((edu, index) => {
                const inst = getInstitutionAccent(edu.id);
                return (
                  <Reveal key={edu.id} delay={index * 90} className="h-full">
                    <article
                      onClick={() => setModalTarget({ type: 'education', item: edu })}
                      className="card-elevated group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 hover:border-[var(--accent-border)] cursor-pointer"
                    >
                      {/* Subtle institution-colored hairline crown */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                        style={{ background: inst.topBar }}
                      />

                      {/* Institution Crest / Logo Frame */}
                      <div
                        className="mb-6 mt-1 flex h-36 w-full items-center justify-center rounded-xl border border-zinc-200/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors duration-200"
                        style={{
                          background: `linear-gradient(180deg, #ffffff 0%, ${inst.tint} 100%)`,
                        }}
                      >
                        <EducationLogo src={edu.logo} alt={edu.institution} />
                      </div>

                      <p className="text-xs font-medium text-zinc-500">
                        <span>{edu.period}</span>
                        <span aria-hidden="true" className="mx-1.5" style={{ color: 'var(--secondary)' }}>
                          ·
                        </span>
                        <span>{edu.location}</span>
                      </p>

                      <h3 className="mt-2 font-display text-xl font-semibold text-zinc-900 transition-colors duration-200 group-hover:text-[var(--accent)]">
                        {edu.institution}
                      </h3>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        {edu.program}
                      </p>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">
                        {edu.summary}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 text-xs font-semibold">
                        <span className="text-zinc-700 transition-colors group-hover:text-[var(--accent)]">
                          View Details
                        </span>
                        {edu.website && (
                          <a
                            href={edu.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-zinc-500 transition-colors hover:text-[var(--accent)]"
                          >
                            <span>Website</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            {/* Closing Dua Highlight */}
            <Reveal delay={120}>
              <div
                className="mt-14 rounded-2xl border px-6 py-7 text-center shadow-[0_8px_24px_-16px_var(--accent-glow)]"
                style={{
                  borderColor: 'var(--accent-border)',
                  background:
                    'linear-gradient(135deg, var(--accent-soft) 0%, var(--secondary-soft) 100%)',
                }}
              >
                <p
                  className="font-display text-xl sm:text-2xl italic"
                  style={{ color: 'var(--accent-deep)' }}
                >
                  &ldquo;{data.vision.closingDua}&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Milestones, Coursework & Focus Areas */}
        <section
          id="milestones"
          className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24"
        >
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: 'var(--accent)' }}
                >
                  Journey &amp; Focus
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900">
                  Milestones &amp; Coursework
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Filter milestones"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200/80 bg-white p-1 shadow-[0_4px_14px_-8px_rgba(15,23,42,0.12)]"
                >
                  {FILTER_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={milestoneFilter === option}
                      onClick={() => setMilestoneFilter(option)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        milestoneFilter === option
                          ? 'bg-[var(--accent)] text-white shadow-sm'
                          : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openEditor('milestones')}
                  className="no-print inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 shadow-sm transition-all hover:border-[var(--accent-border)] hover:text-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Manage</span>
                </button>
              </div>
            </div>
          </Reveal>

          {filteredMilestones.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
              <p className="text-sm text-zinc-600">
                No entries in the {milestoneFilter} category yet.
              </p>
              <button
                type="button"
                onClick={() => openEditor('milestones')}
                className="btn-accent mt-4 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Add Entry
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredMilestones.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 70} className="h-full">
                  <article
                    onClick={() => setModalTarget({ type: 'milestone', item })}
                    className="card-elevated group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 hover:border-[var(--accent-border)] cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold">
                        <span style={{ color: CATEGORY_TEXT_COLOR[item.category] }}>
                          {item.category}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-zinc-300">
                          ·
                        </span>
                        <span className="font-medium text-zinc-500">{item.period}</span>
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-zinc-900 transition-colors duration-200 group-hover:text-[var(--accent)]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-semibold text-zinc-700 transition-colors group-hover:text-[var(--accent)]">
                      <span>Read more</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Core Focus Areas / Skills */}
          <Reveal delay={100}>
            <div className="mt-16 rounded-2xl border border-zinc-200/80 bg-white p-7 sm:p-9 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.16)]">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="md:w-64 shrink-0">
                  <h3 className="font-display text-2xl font-semibold text-zinc-900">
                    Core Focus Areas
                  </h3>
                  <div
                    className="mt-3 h-[2px] w-12 rounded-full"
                    style={{ backgroundColor: 'var(--secondary)' }}
                  />
                  <button
                    type="button"
                    onClick={() => openEditor('skills')}
                    className="no-print mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-[var(--accent)] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit Skills</span>
                  </button>
                </div>
                <div className="grid flex-1 grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 text-sm font-medium text-zinc-800">
                  {data.skills.map((skill, idx) => (
                    <div
                      key={`${skill}-${idx}`}
                      className="rounded-xl border border-zinc-200/70 bg-[var(--accent-tint)] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-white hover:shadow-[0_10px_22px_-14px_var(--accent-glow)]"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. Deep Scholarly Contact & Footer */}
        <footer
          id="contact"
          className="relative overflow-hidden text-white pt-16 pb-12"
          style={{
            background:
              'linear-gradient(155deg, var(--accent-deep) 0%, var(--accent-deep-end) 60%, var(--accent-deep) 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: 'var(--secondary)' }}
          />
          <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p
                  className="text-xs font-semibold tracking-wide"
                  style={{ color: '#f3d18d' }}
                >
                  Get in Touch
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Open to learning, mentorship, and meaningful collaboration.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">
                  Reach out for academic collaborations, software engineering discussions, or community initiatives in Karachi and beyond.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 md:col-span-5 md:items-end">
                {data.profile.email && (
                  <a
                    href={`mailto:${data.profile.email}`}
                    className="btn-gold inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{data.profile.email}</span>
                  </a>
                )}

                <div className="no-print flex flex-wrap items-center gap-5 text-xs font-medium text-white/75 pt-2">
                  {data.profile.github && (
                    <a
                      href={data.profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {data.profile.linkedin && (
                    <a
                      href={data.profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditor('style')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white cursor-pointer"
                  >
                    <Palette className="h-3.5 w-3.5" />
                    <span>Change Theme</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / PDF</span>
                  </button>
                  <a
                    href="/downloads/nabeel-portfolio-source.zip"
                    download="nabeel-portfolio-source.zip"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Code (.zip)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openEditor('backup')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white cursor-pointer"
                  >
                    <span>Backup Data</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
              <p>
                &copy; {new Date().getFullYear()} {data.profile.name}
                <span aria-hidden="true" className="mx-2 text-white/35">·</span>
                <span>{data.profile.location}</span>
              </p>
              <p>
                BS-SE ({data.profile.studentId})
                <span aria-hidden="true" className="mx-2 text-white/35">·</span>
                <span>{data.profile.currentCourse}</span>
                <span aria-hidden="true" className="mx-2 text-white/35">·</span>
                <span>{data.profile.instructor}</span>
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals & Editor */}
      <DetailModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onEdit={(tab) => openEditor(tab)}
      />

      <EditorDrawer
        isOpen={editorOpen}
        activeTab={editorTab}
        onTabChange={setEditorTab}
        onClose={() => setEditorOpen(false)}
        data={data}
        updateData={updateData}
        onExport={exportPortfolioJson}
        onImport={importPortfolioJson}
        onReset={resetPortfolio}
      />

      {/* Elevated Toast Feedback */}
      {lastSavedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast no-print fixed bottom-6 left-1/2 z-[60] rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-white shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)]"
          style={{ backgroundColor: 'var(--accent-deep)' }}
        >
          {lastSavedNotice}
        </div>
      )}
    </div>
  );
}
