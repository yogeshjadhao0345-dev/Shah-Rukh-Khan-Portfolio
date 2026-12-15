import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ARCHIVAL_PHOTOS,
  QUIZ_QUESTIONS,
  VERIFIED_SOURCES,
} from '../data/srkData';
import { ArchivalImage } from './ArchivalImage';

interface FolioLegacyProps {
  onOpenLightbox: (photoIndex: number) => void;
}

export function FolioLegacy({ onOpenLightbox }: FolioLegacyProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0,
  );

  const handleAnswer = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => setAnswers({});

  return (
    <div className="space-y-12">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-marquee">
          Chapter 05 · Interactive Quiz, Visual Archive &amp; Citations
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-indigo-ink leading-tight">
          Legacy, Cinema Quiz &amp; Verified Sources
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-body max-w-[66ch]">
          Test your knowledge of Shah Rukh Khan’s verified career milestones, inspect all five
          open-licensed archival photographs, and review the public record citations behind this
          folio.
        </p>
      </div>

      {/* Interactive Cinema Knowledge Quiz */}
      <section
        aria-labelledby="quiz-heading"
        className="bg-silk rounded-2xl p-6 sm:p-8 border border-hairline"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-garnet">
              Interactive Check
            </p>
            <h3 id="quiz-heading" className="mt-1 font-display text-2xl font-semibold text-indigo-ink">
              Shah Rukh Khan Career Quiz
            </h3>
          </div>

          <div className="flex items-center gap-4">
            <p className="font-mono tabular-nums text-sm font-semibold text-indigo-royal">
              Score: {correctCount} / {QUIZ_QUESTIONS.length}{' '}
              <span className="font-normal text-slate-muted">({answeredCount} answered)</span>
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-ink bg-paper border border-hairline-strong hover:border-amber-marquee rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const selected = answers[q.id];
            const isAnswered = selected !== undefined;
            const isCorrect = selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className="bg-paper rounded-xl p-5 border border-hairline"
              >
                <p className="text-sm sm:text-base font-semibold text-indigo-ink">
                  <span className="font-mono tabular-nums text-amber-marquee mr-2">
                    0{idx + 1}.
                  </span>
                  {q.question}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    const isRightOption = optIdx === q.correctIndex;

                    let buttonStyle =
                      'bg-silk/70 border-hairline text-indigo-ink hover:border-indigo-royal hover:bg-indigo-soft/60';
                    if (isAnswered) {
                      if (isRightOption) {
                        buttonStyle =
                          'bg-amber-tint border-amber-marquee text-indigo-ink font-semibold';
                      } else if (isPicked) {
                        buttonStyle =
                          'bg-garnet-tint border-garnet text-garnet font-semibold';
                      } else {
                        buttonStyle = 'bg-silk/40 border-hairline text-slate-muted';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(q.id, optIdx)}
                        className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${buttonStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p
                    className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                      isCorrect ? 'text-indigo-royal font-medium' : 'text-garnet font-medium'
                    }`}
                  >
                    {isCorrect ? 'Correct — ' : 'Not quite — '}
                    <span className="font-normal text-slate-body">{q.explanation}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 5-Photo Curated Strip */}
      <section aria-labelledby="archive-strip-heading" className="pt-4">
        <p className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-marquee">
          Archival Gallery
        </p>
        <h3
          id="archive-strip-heading"
          className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-indigo-ink"
        >
          Verified Real Photographs (Click Any Frame to Inspect)
        </h3>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ARCHIVAL_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(index)}
              className="group text-left bg-paper border border-hairline rounded-xl overflow-hidden hover:border-amber-marquee transition-colors cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden bg-indigo-soft">
                <ArchivalImage
                  src={photo.src}
                  alt={photo.title}
                  objectPosition={photo.objectPosition}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <p className="font-mono tabular-nums text-xs font-semibold text-amber-marquee">
                  {photo.year}
                </p>
                <p className="mt-1 text-xs font-semibold text-indigo-ink leading-snug line-clamp-2">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Verified Sources & Photo Credits */}
      <section
        aria-labelledby="sources-heading"
        className="pt-8 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-6">
          <h3 id="sources-heading" className="font-display text-2xl font-semibold text-indigo-ink">
            Verified Public Sources
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
            {VERIFIED_SOURCES.map((source) => (
              <li key={source} className="leading-relaxed">
                {source}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <h3 className="font-display text-2xl font-semibold text-indigo-ink">
            Photograph Attributions
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-body">
            {ARCHIVAL_PHOTOS.map((photo) => (
              <li key={photo.id} className="leading-relaxed">
                <span className="font-semibold text-indigo-ink">{photo.title}</span> ({photo.year})
                — {photo.credit}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
