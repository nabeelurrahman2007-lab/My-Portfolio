import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  EducationItem,
  MilestoneItem,
  PaletteId,
  PortfolioData,
  PrincipleItem,
} from '../types/portfolio';

const PALETTES: {
  id: PaletteId;
  name: string;
  description: string;
  primary: string;
  secondary: string;
}[] = [
  {
    id: 'emerald',
    name: 'Emerald & Gold',
    description: 'Deep heritage emerald with warm burnished gold highlights.',
    primary: '#0f6251',
    secondary: '#c99233',
  },
  {
    id: 'sapphire',
    name: 'Royal Sapphire',
    description: 'Academic navy blue paired with classic brass accents.',
    primary: '#1d4e89',
    secondary: '#c88d32',
  },
  {
    id: 'teal',
    name: 'Ocean Teal & Copper',
    description: 'Crisp coastal teal balanced with soft warm copper.',
    primary: '#0f6b75',
    secondary: '#d4894a',
  },
  {
    id: 'slate',
    name: 'Scholarly Slate',
    description: 'Refined steel slate accented with muted bronze.',
    primary: '#2c4257',
    secondary: '#b97d3b',
  },
];

export type EditorTab =
  | 'profile'
  | 'vision'
  | 'education'
  | 'milestones'
  | 'skills'
  | 'style'
  | 'backup';

interface EditorDrawerProps {
  isOpen: boolean;
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  onClose: () => void;
  data: PortfolioData;
  updateData: (updater: (prev: PortfolioData) => PortfolioData, notice?: string) => void;
  onExport: () => void;
  onImport: (file: File) => Promise<boolean>;
  onReset: () => void;
}

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'vision', label: 'Vision' },
  { id: 'education', label: 'Education' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'skills', label: 'Principles' },
  { id: 'style', label: 'Colors' },
  { id: 'backup', label: 'Backup' },
];

const inputClass =
  'w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-[var(--accent)] focus:outline-none';
const labelClass = 'block text-xs font-medium text-zinc-700 mb-1.5';

function readImageAsDataUrl(file: File, onDone: (dataUrl: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onDone(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export function EditorDrawer({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  data,
  updateData,
  onExport,
  onImport,
  onReset,
}: EditorDrawerProps) {
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmReset(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await onImport(file);
    e.target.value = '';
  };

  const addEducation = () => {
    const item: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: 'New Institution',
      program: 'Degree or Program',
      location: 'Karachi, Pakistan',
      period: '2026',
      status: 'Student',
      website: '',
      logo: '',
      summary: 'Brief summary of your studies here.',
      details: 'Add more context about coursework, achievements, or honors.',
    };
    updateData(
      (prev) => ({ ...prev, education: [...prev.education, item] }),
      'Added education entry'
    );
  };

  const moveEducation = (index: number, direction: -1 | 1) => {
    updateData((prev) => {
      const next = [...prev.education];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, education: next };
    });
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    updateData((prev) => ({
      ...prev,
      education: prev.education.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const removeEducation = (id: string) => {
    updateData(
      (prev) => ({
        ...prev,
        education: prev.education.filter((item) => item.id !== id),
      }),
      'Removed education entry'
    );
  };

  const addMilestone = () => {
    const item: MilestoneItem = {
      id: `ms-${Date.now()}`,
      title: 'New Project or Goal',
      category: 'Project',
      period: '2026',
      summary: 'A concise overview of this project, course assignment, or goal.',
      details: 'Describe what you learned, built, or aim to accomplish.',
      link: '',
    };
    updateData(
      (prev) => ({ ...prev, milestones: [item, ...prev.milestones] }),
      'Added milestone'
    );
  };

  const updateMilestone = (id: string, patch: Partial<MilestoneItem>) => {
    updateData((prev) => ({
      ...prev,
      milestones: prev.milestones.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const removeMilestone = (id: string) => {
    updateData(
      (prev) => ({
        ...prev,
        milestones: prev.milestones.filter((item) => item.id !== id),
      }),
      'Removed milestone'
    );
  };

  const updatePrinciple = (id: string, patch: Partial<PrincipleItem>) => {
    updateData((prev) => ({
      ...prev,
      principles: prev.principles.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (data.skills.includes(trimmed)) {
      setNewSkill('');
      return;
    }
    updateData((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }), 'Added skill');
    setNewSkill('');
  };

  return (
    <div
      className="animate-backdrop no-print fixed inset-0 z-50 flex justify-end bg-[#071a16]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Portfolio"
      onClick={onClose}
    >
      <div
        className="animate-drawer flex h-full w-full max-w-xl flex-col border-l border-zinc-200 bg-[#FAFAFA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-zinc-900">
              Edit Portfolio
            </h2>
            <p className="text-xs text-zinc-500">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="overflow-x-auto border-b border-zinc-200 bg-white px-6 py-2.5">
          <div className="flex items-center gap-1 min-w-max">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass} htmlFor="edit-name">
                  Full Name
                </label>
                <input
                  id="edit-name"
                  className={inputClass}
                  value={data.profile.name}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, name: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-role">
                  Short Subtitle
                </label>
                <input
                  id="edit-role"
                  className={inputClass}
                  value={data.profile.role}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, role: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-hero-title">
                  Hero Headline
                </label>
                <input
                  id="edit-hero-title"
                  className={inputClass}
                  value={data.profile.heroTitle}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, heroTitle: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-hero-lead">
                  Introduction Paragraph
                </label>
                <textarea
                  id="edit-hero-lead"
                  rows={4}
                  className={inputClass}
                  value={data.profile.heroLead}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, heroLead: e.target.value },
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="edit-id">
                    Student ID
                  </label>
                  <input
                    id="edit-id"
                    className={`${inputClass} font-mono tabular-nums`}
                    value={data.profile.studentId}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, studentId: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="edit-course">
                    Course
                  </label>
                  <input
                    id="edit-course"
                    className={inputClass}
                    value={data.profile.currentCourse}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, currentCourse: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="edit-instructor">
                    Instructor
                  </label>
                  <input
                    id="edit-instructor"
                    className={inputClass}
                    value={data.profile.instructor}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, instructor: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="edit-location">
                    Location
                  </label>
                  <input
                    id="edit-location"
                    className={inputClass}
                    value={data.profile.location}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, location: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-email">
                  Email Address
                </label>
                <input
                  id="edit-email"
                  type="email"
                  className={inputClass}
                  value={data.profile.email}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, email: e.target.value },
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} htmlFor="edit-github">
                    GitHub URL (Optional)
                  </label>
                  <input
                    id="edit-github"
                    placeholder="https://github.com/..."
                    className={inputClass}
                    value={data.profile.github}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, github: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="edit-linkedin">
                    LinkedIn URL (Optional)
                  </label>
                  <input
                    id="edit-linkedin"
                    placeholder="https://linkedin.com/in/..."
                    className={inputClass}
                    value={data.profile.linkedin}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, linkedin: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-4">
                <label className={labelClass} htmlFor="edit-portrait">
                  Portrait Photo (Optional)
                </label>
                <p className="mb-2 text-xs text-zinc-500">
                  Leave empty to display the geometric monogram frame, or upload your own photo.
                </p>
                <input
                  id="edit-portrait"
                  placeholder="Image URL or upload below"
                  className={inputClass}
                  value={data.profile.portraitUrl}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, portraitUrl: e.target.value },
                    }))
                  }
                />
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        readImageAsDataUrl(file, (url) =>
                          updateData((prev) => ({
                            ...prev,
                            profile: { ...prev.profile, portraitUrl: url },
                          }))
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {data.profile.portraitUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, portraitUrl: '' },
                        }))
                      }
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vision' && (
            <div className="space-y-4">
              <div>
                <label className={labelClass} htmlFor="edit-quote">
                  Featured Quote
                </label>
                <input
                  id="edit-quote"
                  className={inputClass}
                  value={data.vision.quote}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, quote: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-amb-heading">
                  Ambitions Heading
                </label>
                <input
                  id="edit-amb-heading"
                  className={inputClass}
                  value={data.vision.ambitionsHeading}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, ambitionsHeading: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-amb-body">
                  Ambitions Statement
                </label>
                <textarea
                  id="edit-amb-body"
                  rows={5}
                  className={inputClass}
                  value={data.vision.ambitionsBody}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, ambitionsBody: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-step-heading">
                  Education Section Heading
                </label>
                <input
                  id="edit-step-heading"
                  className={inputClass}
                  value={data.vision.firstStepHeading}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, firstStepHeading: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-step-intro">
                  Education Section Intro
                </label>
                <textarea
                  id="edit-step-intro"
                  rows={3}
                  className={inputClass}
                  value={data.vision.firstStepIntro}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, firstStepIntro: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="edit-dua">
                  Closing Prayer / Reflection
                </label>
                <input
                  id="edit-dua"
                  className={inputClass}
                  value={data.vision.closingDua}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      vision: { ...prev.vision, closingDua: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500">
                  {data.education.length} institutions listed
                </p>
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Institution</span>
                </button>
              </div>

              {data.education.map((edu, index) => (
                <div
                  key={edu.id}
                  className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-100">
                    <span className="text-xs font-semibold text-zinc-900 truncate">
                      {index + 1}. {edu.institution}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={index === 0}
                        onClick={() => moveEducation(index, -1)}
                        className="p-1.5 text-zinc-500 hover:text-zinc-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        disabled={index === data.education.length - 1}
                        onClick={() => moveEducation(index, 1)}
                        className="p-1.5 text-zinc-500 hover:text-zinc-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete institution"
                        onClick={() => removeEducation(edu.id)}
                        className="p-1.5 text-zinc-500 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Institution Name</label>
                      <input
                        className={inputClass}
                        value={edu.institution}
                        onChange={(e) =>
                          updateEducation(edu.id, { institution: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Program / Degree</label>
                      <input
                        className={inputClass}
                        value={edu.program}
                        onChange={(e) =>
                          updateEducation(edu.id, { program: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass}>Location</label>
                      <input
                        className={inputClass}
                        value={edu.location}
                        onChange={(e) =>
                          updateEducation(edu.id, { location: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Period</label>
                      <input
                        className={inputClass}
                        value={edu.period}
                        onChange={(e) =>
                          updateEducation(edu.id, { period: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Status</label>
                      <input
                        className={inputClass}
                        value={edu.status}
                        onChange={(e) =>
                          updateEducation(edu.id, { status: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Official Website URL</label>
                    <input
                      className={inputClass}
                      value={edu.website}
                      onChange={(e) =>
                        updateEducation(edu.id, { website: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Logo / Campus Image</label>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white p-1.5">
                        {edu.logo ? (
                          <img
                            src={edu.logo}
                            alt={edu.institution}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="text-[10px] text-zinc-400">No image</span>
                        )}
                      </div>
                      <input
                        className={inputClass}
                        placeholder="Image URL or upload"
                        value={edu.logo}
                        onChange={(e) =>
                          updateEducation(edu.id, { logo: e.target.value })
                        }
                      />
                      <label className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            readImageAsDataUrl(file, (url) =>
                              updateEducation(edu.id, { logo: url })
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Card Summary</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={edu.summary}
                      onChange={(e) =>
                        updateEducation(edu.id, { summary: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Expanded Details (Modal)</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={edu.details}
                      onChange={(e) =>
                        updateEducation(edu.id, { details: e.target.value })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'milestones' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500">
                  {data.milestones.length} entries listed
                </p>
                <button
                  type="button"
                  onClick={addMilestone}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Milestone</span>
                </button>
              </div>

              {data.milestones.map((item) => (
                <div
                  key={item.id}
                  className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-zinc-100">
                    <span className="text-xs font-semibold text-zinc-900 truncate">
                      {item.title}
                    </span>
                    <button
                      type="button"
                      aria-label="Delete milestone"
                      onClick={() => removeMilestone(item.id)}
                      className="p-1.5 text-zinc-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Title</label>
                      <input
                        className={inputClass}
                        value={item.title}
                        onChange={(e) =>
                          updateMilestone(item.id, { title: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Category</label>
                      <select
                        className={inputClass}
                        value={item.category}
                        onChange={(e) =>
                          updateMilestone(item.id, {
                            category: e.target.value as MilestoneItem['category'],
                          })
                        }
                      >
                        <option value="Coursework">Coursework</option>
                        <option value="Project">Project</option>
                        <option value="Scholarship">Scholarship</option>
                        <option value="Goal">Goal</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Timeframe / Context</label>
                      <input
                        className={inputClass}
                        value={item.period}
                        onChange={(e) =>
                          updateMilestone(item.id, { period: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Link (Optional)</label>
                      <input
                        className={inputClass}
                        placeholder="https://..."
                        value={item.link || ''}
                        onChange={(e) =>
                          updateMilestone(item.id, { link: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Summary</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={item.summary}
                      onChange={(e) =>
                        updateMilestone(item.id, { summary: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Full Notes (Modal)</label>
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={item.details}
                      onChange={(e) =>
                        updateMilestone(item.id, { details: e.target.value })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Guiding Principles
                </h3>
                {data.principles.map((principle) => (
                  <div
                    key={principle.id}
                    className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <input
                      className={inputClass}
                      value={principle.title}
                      onChange={(e) =>
                        updatePrinciple(principle.id, { title: e.target.value })
                      }
                    />
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={principle.description}
                      onChange={(e) =>
                        updatePrinciple(principle.id, { description: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-zinc-200 pt-5">
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Focus Areas & Skills
                </h3>
                <div className="flex items-center gap-2">
                  <input
                    className={inputClass}
                    placeholder="Add a skill (e.g. C++, Python, Git)"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="shrink-0 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
                  {data.skills.map((skill, idx) => (
                    <li
                      key={`${skill}-${idx}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-zinc-800"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${skill}`}
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            skills: prev.skills.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-zinc-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'style' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Color Palette
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Choose a color mood for your entire portfolio. Changes apply instantly.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {PALETTES.map((palette) => {
                  const selected = (data.theme || 'emerald') === palette.id;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() =>
                        updateData(
                          (prev) => ({ ...prev, theme: palette.id }),
                          `Applied ${palette.name} theme`
                        )
                      }
                      className={`card-elevated flex items-center gap-4 rounded-xl border p-4 text-left cursor-pointer ${
                        selected
                          ? 'border-[var(--accent)] bg-white ring-1 ring-[var(--accent)]'
                          : 'border-zinc-200 bg-white'
                      }`}
                    >
                      <div className="flex shrink-0 items-center -space-x-2">
                        <span
                          className="h-9 w-9 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: palette.primary }}
                        />
                        <span
                          className="h-9 w-9 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: palette.secondary }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-zinc-900">
                          {palette.name}
                          {selected && (
                            <span
                              className="ml-2 text-xs font-medium"
                              style={{ color: palette.primary }}
                            >
                              Active
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {palette.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div
                className="rounded-xl border p-5 space-y-3"
                style={{
                  borderColor: 'var(--accent-border)',
                  background: 'linear-gradient(135deg, var(--accent-soft) 0%, #ffffff 100%)',
                }}
              >
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Download Full Source Code (.zip)
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Download the complete React, TypeScript, and Tailwind CSS project with all three institution logos and a setup guide so you can customize and host it anywhere.
                </p>
                <div className="pt-1">
                  <a
                    href="/downloads/nabeel-portfolio-source.zip"
                    download="nabeel-portfolio-source.zip"
                    className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Source Code (.zip)</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Save & Restore Backup
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Your edits are saved automatically in this browser. Download a JSON backup to move your portfolio to another device or keep a safe copy.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={onExport}
                    className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Import JSON</span>
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={handleImportFile}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Print or Save as PDF
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Export a clean printable version of your portfolio suitable for academic submissions or sharing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.setTimeout(() => window.print(), 180);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-zinc-900">
                  Restore Original Content
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Reset all text, education entries, and milestones back to the original version created from your PDF.
                </p>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-medium text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reset to Original</span>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onReset();
                        setConfirmReset(false);
                      }}
                      className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-zinc-200 bg-white px-6 py-3.5">
          <span className="text-xs text-zinc-500">
            All changes apply immediately.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
          >
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
