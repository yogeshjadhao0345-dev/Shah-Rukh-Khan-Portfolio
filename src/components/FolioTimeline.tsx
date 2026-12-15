import { ARCHIVAL_PHOTOS, TIMELINE_EVENTS } from '../data/srkData';
import { ArchivalImage } from './ArchivalImage';

interface FolioTimelineProps {
  onOpenLightbox: (photoIndex: number) => void;
}

export function FolioTimeline({ onOpenLightbox }: FolioTimelineProps) {
  const berlinPhoto = ARCHIVAL_PHOTOS[2];
  const iffiPhoto = ARCHIVAL_PHOTOS[3];

  return (
    <div className="space-y-12">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-marquee">
          Chapter 03 · Career Chronology
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-indigo-ink leading-tight">
          Six Decades: 1965 to 2025
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-body max-w-[66ch]">
          From his Delhi school years and Doordarshan breakthrough to global film festivals, record
          box-office milestones, Locarno’s Career Leopard, and the 71st National Film Award.
        </p>
      </div>

      {/* Timeline + Side Festival Photographs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <ol className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
          {TIMELINE_EVENTS.map((event) => (
            <li
              key={event.year}
              className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
            >
              <div className="sm:col-span-3">
                <p className="font-mono tabular-nums text-sm font-semibold text-amber-marquee">
                  {event.year}
                </p>
                <p className="text-xs text-slate-muted">{event.era}</p>
              </div>
              <div className="sm:col-span-9">
                <h3 className="font-display text-xl font-semibold text-indigo-ink leading-snug">
                  {event.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-body">
                  {event.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lg:col-span-5 space-y-6">
          <figure>
            <button
              type="button"
              onClick={() => onOpenLightbox(2)}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-indigo-soft border border-hairline-strong">
                <ArchivalImage
                  src={berlinPhoto.src}
                  alt={berlinPhoto.title}
                  objectPosition={berlinPhoto.objectPosition}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-muted leading-relaxed">
                <span className="font-semibold text-indigo-ink">{berlinPhoto.title}</span> ·{' '}
                {berlinPhoto.location} ({berlinPhoto.year})
              </figcaption>
            </button>
          </figure>

          <figure>
            <button
              type="button"
              onClick={() => onOpenLightbox(3)}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-indigo-soft border border-hairline-strong">
                <ArchivalImage
                  src={iffiPhoto.src}
                  alt={iffiPhoto.title}
                  objectPosition={iffiPhoto.objectPosition}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-muted leading-relaxed">
                <span className="font-semibold text-indigo-ink">{iffiPhoto.title}</span> ·{' '}
                {iffiPhoto.location} ({iffiPhoto.year})
              </figcaption>
            </button>
          </figure>
        </div>
      </div>
    </div>
  );
}
