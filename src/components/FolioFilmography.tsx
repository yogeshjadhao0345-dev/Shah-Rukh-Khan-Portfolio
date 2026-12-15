import { useState } from 'react';
import {
  ARCHIVAL_PHOTOS,
  LANDMARK_FILMS,
  MAJOR_HONOURS,
  type FilmEntry,
} from '../data/srkData';
import { ArchivalImage } from './ArchivalImage';

type FilmFilter = 'All' | FilmEntry['era'];

const FILM_FILTERS: { id: FilmFilter; label: string }[] = [
  { id: 'All', label: 'All Films' },
  { id: '1990s', label: '1990s Classics' },
  { id: '2000s', label: '2000s Acclaimed' },
  { id: '2020s', label: '2020s Comeback' },
];

interface FolioFilmographyProps {
  onOpenLightbox: (photoIndex: number) => void;
}

export function FolioFilmography({ onOpenLightbox }: FolioFilmographyProps) {
  const [filter, setFilter] = useState<FilmFilter>('All');
  const berlin2008Photo = ARCHIVAL_PHOTOS[4];

  const visibleFilms =
    filter === 'All'
      ? LANDMARK_FILMS
      : LANDMARK_FILMS.filter((film) => film.era === filter);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-marquee">
            Chapter 04 · Landmark Cinema &amp; Recognition
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-indigo-ink leading-tight">
            Filmography &amp; Major Honours
          </h2>
        </div>

        {/* Interactive Era Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter landmark films by decade"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-silk-soft border border-hairline rounded-lg"
        >
          {FILM_FILTERS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-indigo-royal text-white shadow-xs'
                    : 'text-slate-muted hover:text-indigo-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verified Landmark Filmography Table */}
      <div className="overflow-x-auto rounded-xl border border-hairline bg-paper">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-indigo-soft/75 border-b border-hairline text-xs font-semibold uppercase tracking-wider text-slate-muted">
              <th className="py-3.5 px-4">Year</th>
              <th className="py-3.5 px-4">Film Title</th>
              <th className="py-3.5 px-4">Character Role</th>
              <th className="py-3.5 px-4">Director</th>
              <th className="py-3.5 px-4">Verified Milestone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline text-sm">
            {visibleFilms.map((film) => (
              <tr key={`${film.year}-${film.title}`} className="hover:bg-silk/70 transition-colors">
                <td className="py-3.5 px-4 font-mono tabular-nums font-semibold text-amber-marquee">
                  {film.year}
                </td>
                <td className="py-3.5 px-4 font-semibold text-indigo-ink">{film.title}</td>
                <td className="py-3.5 px-4 text-slate-body">{film.role}</td>
                <td className="py-3.5 px-4 text-slate-muted">{film.director}</td>
                <td className="py-3.5 px-4 text-xs sm:text-sm text-slate-body">
                  {film.distinction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* National, International & Humanitarian Honours */}
      <div className="pt-8 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <p className="text-xs font-semibold tracking-[0.15em] uppercase text-garnet">
            State, Global &amp; Film Distinctions
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-indigo-ink">
            Major Verified Honours
          </h3>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MAJOR_HONOURS.map((honour) => (
              <article
                key={honour.title}
                className="bg-silk rounded-xl p-5 border border-hairline flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums font-semibold text-amber-marquee">
                      {honour.year}
                    </span>
                    <span className="font-medium text-garnet">{honour.category}</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-semibold text-indigo-ink leading-snug">
                    {honour.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-muted">{honour.body}</p>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-body">
                    {honour.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <figure className="lg:col-span-4">
          <button
            type="button"
            onClick={() => onOpenLightbox(4)}
            className="group block w-full text-left cursor-pointer"
          >
            <div className="aspect-[5/4] rounded-xl overflow-hidden bg-indigo-soft border border-hairline-strong">
              <ArchivalImage
                src={berlin2008Photo.src}
                alt={berlin2008Photo.title}
                objectPosition={berlin2008Photo.objectPosition}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-3 text-xs text-slate-muted leading-relaxed">
              <span className="font-semibold text-indigo-ink">{berlin2008Photo.title}</span> ·{' '}
              {berlin2008Photo.location} ({berlin2008Photo.year}) · {berlin2008Photo.credit}
            </figcaption>
          </button>
        </figure>
      </div>
    </div>
  );
}
