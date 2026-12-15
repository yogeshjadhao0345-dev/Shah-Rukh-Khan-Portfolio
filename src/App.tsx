/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BackToTop } from './components/BackToTop';
import { FolioFilmography } from './components/FolioFilmography';
import { FolioLegacy } from './components/FolioLegacy';
import { FolioOverview } from './components/FolioOverview';
import { FolioProfile } from './components/FolioProfile';
import { FolioTimeline } from './components/FolioTimeline';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import {
  ARCHIVAL_PHOTOS,
  FOLIO_CHAPTERS,
  type FolioChapter,
} from './data/srkData';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<FolioChapter>('overview');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIdx = FOLIO_CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentMeta = FOLIO_CHAPTERS[currentIdx] ?? FOLIO_CHAPTERS[0];
  const prevChapter = currentIdx > 0 ? FOLIO_CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < FOLIO_CHAPTERS.length - 1 ? FOLIO_CHAPTERS[currentIdx + 1] : null;
  const progressPercent = Math.round(((currentIdx + 1) / FOLIO_CHAPTERS.length) * 100);

  const handleSelectChapter = (chapter: FolioChapter) => {
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-silk text-indigo-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-indigo-royal focus:text-white focus:text-sm focus:font-semibold focus:shadow-md"
      >
        Skip to main content
      </a>

      <Header activeChapter={activeChapter} onSelectChapter={handleSelectChapter} />

      <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        {/* In-Page Folio Progress Bar & Chapter Step Indicator */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-slate-muted">
            <span className="font-mono tabular-nums font-semibold text-amber-marquee">
              Folio {currentMeta.number} / 0{FOLIO_CHAPTERS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-indigo-ink">{currentMeta.subtitle}</span>
          </div>

          <div className="flex items-center gap-3 sm:w-64">
            <div
              className="flex-1 h-1.5 bg-silk-soft rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Folio reading progress"
            >
              <div
                className="h-full bg-amber-marquee transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
            <span className="font-mono tabular-nums text-xs font-semibold text-indigo-royal">
              {progressPercent}%
            </span>
          </div>
        </div>

        {/* Framed Archival Folio Sheet */}
        <section
          aria-label={`${currentMeta.label} chapter`}
          className="bg-paper border border-hairline rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs"
        >
          {activeChapter === 'overview' && (
            <FolioOverview
              onSelectChapter={handleSelectChapter}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />
          )}
          {activeChapter === 'profile' && (
            <FolioProfile onOpenLightbox={(idx) => setLightboxIndex(idx)} />
          )}
          {activeChapter === 'timeline' && (
            <FolioTimeline onOpenLightbox={(idx) => setLightboxIndex(idx)} />
          )}
          {activeChapter === 'filmography' && (
            <FolioFilmography onOpenLightbox={(idx) => setLightboxIndex(idx)} />
          )}
          {activeChapter === 'legacy' && (
            <FolioLegacy onOpenLightbox={(idx) => setLightboxIndex(idx)} />
          )}
        </section>

        {/* Bottom Folio Book Pager (Previous / Next Chapter) */}
        <nav
          aria-label="Chapter pagination"
          className="mt-6 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            disabled={!prevChapter}
            onClick={() => prevChapter && handleSelectChapter(prevChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hairline-strong bg-paper text-sm font-semibold text-indigo-ink hover:border-amber-marquee hover:text-amber-marquee disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{prevChapter ? `Previous: ${prevChapter.label}` : 'First Chapter'}</span>
          </button>

          <button
            type="button"
            disabled={!nextChapter}
            onClick={() => nextChapter && handleSelectChapter(nextChapter.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-royal text-white hover:bg-indigo-ink disabled:opacity-40 disabled:pointer-events-none transition-colors text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>{nextChapter ? `Next: ${nextChapter.label}` : 'End of Folio'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      </main>

      <Footer onSelectChapter={handleSelectChapter} />
      <BackToTop />

      <LightboxModal
        photos={ARCHIVAL_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
