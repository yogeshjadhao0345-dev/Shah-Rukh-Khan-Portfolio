import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FOLIO_CHAPTERS, type FolioChapter } from '../data/srkData';

interface HeaderProps {
  activeChapter: FolioChapter;
  onSelectChapter: (chapter: FolioChapter) => void;
}

export function Header({ activeChapter, onSelectChapter }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelect = (chapter: FolioChapter) => {
    onSelectChapter(chapter);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b border-hairline">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-indigo-ink hover:text-amber-marquee transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Shah Rukh Khan
          </button>

          {/* Zone 2: Five concise single-line chapter links */}
          <nav
            aria-label="Folio chapters"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {FOLIO_CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelect(chapter.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-indigo-royal font-semibold'
                      : 'text-slate-muted hover:text-indigo-ink'
                  }`}
                >
                  {chapter.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-amber-marquee"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelect('legacy')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-indigo-royal hover:bg-indigo-ink rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cinema Quiz
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open chapter menu"
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg text-indigo-ink hover:bg-silk-soft transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile chapter drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-indigo-ink/40 backdrop-blur-xs md:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter menu"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-paper border-l border-hairline p-6 flex flex-col justify-between shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-hairline">
                <span className="font-display text-xl font-semibold text-indigo-ink">
                  Shah Rukh Khan
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close chapter menu"
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-muted hover:text-indigo-ink hover:bg-silk-soft transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-2">
                {FOLIO_CHAPTERS.map((chapter) => {
                  const isActive = activeChapter === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleSelect(chapter.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-indigo-soft text-indigo-royal font-semibold'
                          : 'text-slate-body hover:text-indigo-ink hover:bg-silk-soft'
                      }`}
                    >
                      <span>{chapter.label}</span>
                      <span className="font-mono tabular-nums text-xs text-amber-marquee">
                        {chapter.number}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => handleSelect('legacy')}
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-indigo-royal hover:bg-indigo-ink rounded-lg transition-colors cursor-pointer"
            >
              Cinema Quiz
            </button>
          </div>
        </div>
      )}
    </>
  );
}
