import {
  ACTOR_DOSSIER,
  ARCHIVAL_PHOTOS,
  VENTURES_PROFILE,
} from '../data/srkData';
import { ArchivalImage } from './ArchivalImage';

interface FolioProfileProps {
  onOpenLightbox: (photoIndex: number) => void;
}

export function FolioProfile({ onOpenLightbox }: FolioProfileProps) {
  const galaPhoto = ARCHIVAL_PHOTOS[1];

  return (
    <div className="space-y-12">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-marquee">
          Chapter 02 · Biographical Dossier
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-indigo-ink leading-tight">
          Actor Profile &amp; Cultural Leadership
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-body max-w-[66ch]">
          From St. Columba’s School and Delhi theatre under Barry John to building one of India’s
          largest motion-picture studios and philanthropic foundations, Shah Rukh Khan’s path blends
          artistic discipline with entrepreneurial vision.
        </p>
      </div>

      {/* 2-Column Dossier + Filmfare Portrait */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <h3 className="font-display text-2xl font-semibold text-indigo-ink">
            Verified Biographical Facts
          </h3>
          <dl className="mt-5 divide-y divide-hairline border-y border-hairline">
            {ACTOR_DOSSIER.map((item) => (
              <div
                key={item.label}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
              >
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wide text-slate-muted">
                  {item.label}
                </dt>
                <dd className="sm:col-span-8 text-sm font-medium text-indigo-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onOpenLightbox(1)}
            className="group block w-full text-left cursor-pointer"
          >
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-indigo-soft border border-hairline-strong">
              <ArchivalImage
                src={galaPhoto.src}
                alt={galaPhoto.title}
                objectPosition={galaPhoto.objectPosition}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <figcaption className="mt-3 text-xs text-slate-muted leading-relaxed">
              <span className="font-semibold text-indigo-ink">{galaPhoto.title}</span> ·{' '}
              {galaPhoto.location} ({galaPhoto.year}) · {galaPhoto.credit}
            </figcaption>
          </button>
        </figure>
      </div>

      {/* Studio, Sport & Philanthropy */}
      <div className="pt-8 border-t border-hairline">
        <p className="text-xs font-semibold tracking-[0.15em] uppercase text-garnet">
          Beyond the Screen
        </p>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-indigo-ink">
          Production, Sport &amp; Philanthropy
        </h3>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {VENTURES_PROFILE.map((venture) => (
            <article
              key={venture.name}
              className="bg-silk rounded-xl p-6 border border-hairline flex flex-col justify-between"
            >
              <div>
                <p className="font-mono tabular-nums text-xs font-semibold text-amber-marquee">
                  Established {venture.founded}
                </p>
                <h4 className="mt-2 font-display text-xl font-semibold text-indigo-ink">
                  {venture.name}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-body">{venture.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
