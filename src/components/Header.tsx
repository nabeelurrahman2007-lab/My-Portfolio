import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  name: string;
  onOpenEditor: () => void;
}

const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Education', href: '#education' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ name, onOpenEditor }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-zinc-200/90 bg-white/90 shadow-[0_8px_28px_-18px_rgba(15,23,42,0.22)]'
          : 'border-zinc-200/50 bg-white/75'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[var(--accent)]"
        >
          {name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative whitespace-nowrap shrink-0 py-1 text-zinc-600 transition-colors duration-200 hover:text-[var(--accent)] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[var(--secondary)] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEditor}
            className="btn-accent hidden md:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Edit Portfolio
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 shadow-sm transition-colors hover:bg-zinc-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left transition-transform duration-150"
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, var(--accent) 0%, var(--secondary) 100%)',
        }}
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="animate-modal md:hidden border-t border-zinc-200 bg-white px-6 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-zinc-700 hover:text-[var(--accent)] border-b border-zinc-100 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEditor();
              }}
              className="btn-accent mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Edit Portfolio
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
