import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { PortfolioData } from '../types/portfolio';

const STORAGE_KEY = 'nabeel_portfolio_v1';

function isValidPortfolio(value: unknown): value is PortfolioData {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<PortfolioData>;
  return (
    Boolean(candidate.profile && typeof candidate.profile.name === 'string') &&
    Boolean(candidate.vision && typeof candidate.vision.quote === 'string') &&
    Array.isArray(candidate.education) &&
    Array.isArray(candidate.milestones) &&
    Array.isArray(candidate.principles) &&
    Array.isArray(candidate.skills)
  );
}

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (isValidPortfolio(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default portfolio if local storage is unavailable or corrupted
    }
    return DEFAULT_PORTFOLIO;
  });

  const [lastSavedNotice, setLastSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [data]);

  const showNotice = useCallback((message: string) => {
    setLastSavedNotice(message);
    window.setTimeout(() => {
      setLastSavedNotice((current) => (current === message ? null : current));
    }, 2200);
  }, []);

  const updateData = useCallback(
    (updater: (prev: PortfolioData) => PortfolioData, notice?: string) => {
      setData((prev) => ({
        ...updater(prev),
        updatedAt: new Date().toISOString(),
      }));
      if (notice) showNotice(notice);
    },
    [showNotice]
  );

  const resetPortfolio = useCallback(() => {
    setData({ ...DEFAULT_PORTFOLIO, updatedAt: new Date().toISOString() });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showNotice('Restored original portfolio');
  }, [showNotice]);

  const exportPortfolioJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${data.profile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-portfolio.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showNotice('Downloaded portfolio backup');
  }, [data, showNotice]);

  const importPortfolioJson = useCallback(
    async (file: File): Promise<boolean> => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!isValidPortfolio(parsed)) {
          showNotice('Invalid portfolio JSON file');
          return false;
        }
        setData({ ...parsed, updatedAt: new Date().toISOString() });
        showNotice('Imported portfolio data');
        return true;
      } catch {
        showNotice('Could not read JSON file');
        return false;
      }
    },
    [showNotice]
  );

  return {
    data,
    updateData,
    resetPortfolio,
    exportPortfolioJson,
    importPortfolioJson,
    lastSavedNotice,
  };
}
