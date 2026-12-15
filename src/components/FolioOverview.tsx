import { ArrowRight } from 'lucide-react';
import {
  ARCHIVAL_PHOTOS,
  COVER_STATS,
  OVERVIEW_PILLARS,
  type FolioChapter,
} from '../data/srkData';
import { ArchivalImage } from './ArchivalImage';

interface FolioOverviewProps {
  onSelectChapter: (chapter: FolioChapter) => void;
  onOpenLightbox: (photoIndex: number) => void;
}

export function FolioOverview({ onSelectChapter, onOpenLightbox }: FolioOverviewProps) {
  const coverPhoto = ARCHIVAL_PHOTOS[0];

  return (
    <div className="space-y-12">
      {/* Asymmetric Cover Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-marquee">
            Chapter 01 · Indian Cinema &amp; Global Cultural Icon
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold leading-[1.06] tracking-tight text-indigo-ink">
            Shah Rukh Khan
          </h1>
          <p className="mt-3 text-lg sm:text-xl font-medium text-indigo-royal">
            Actor, Producer, Entrepreneur &amp; Global Ambassador of Hindi Cinema
          </p>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-body max-w-[58ch]">
            Born in New Delhi on November 2, 1965, Shah Rukh Khan rose from stage theatre and
            Doordarshan television to appear in more than 90 Hindi films. Widely hailed as the
            “Badshah of Bollywood,” his career spans over three decades of landmark cinema,
            international film festival honours, and philanthropic leadership.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectChapter('filmography')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-indigo-royal hover:bg-indigo-ink rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Explore Filmography</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectChapter('timeline')}
              className="px-5 py-3 text-sm font-semibold text-indigo-ink bg-silk-soft hover:bg-amber-tint border border-hairline-strong rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Read Career Timeline
            </button>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="group block w-full h-full text-left cursor-pointer"
          >
            <div className="aspect-[3/4] lg:aspect-auto lg:h-full min-h-[360px] rounded-xl overflow-hidden bg-indigo-soft border border-hairline-strong">
              <ArchivalImage
                src={coverPhoto.src}
                alt={coverPhoto.title}
                loading="eager"
                fetchPriority="high"
                objectPosition={coverPhoto.objectPosition}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-3 text-xs text-slate-muted leading-relaxed">
              <span className="font-semibold text-indigo-ink">{coverPhoto.event}</span> ·{' '}
              {coverPhoto.location} ({coverPhoto.year}) · Click to inspect
            </figcaption>
          </button>
        </figure>
      </div>

      {/* Full-Width 4-Column Verified KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-hairline">
        {COVER_STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-silk rounded-xl p-5 border border-hairline"
          >
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-amber-marquee">
              {stat.value}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-indigo-ink">{stat.label}</p>
            <p className="mt-1 text-xs text-slate-muted">{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* Three Career Pillars */}
      <div className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-garnet">
              Portfolio Scope
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-indigo-ink">
              Three Pillars of a Remarkable Career
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OVERVIEW_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="bg-silk/75 border border-hairline rounded-xl p-6"
            >
              <p className="font-mono tabular-nums text-xs font-semibold text-amber-marquee">
                {pillar.index}.
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-indigo-ink">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-body">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
