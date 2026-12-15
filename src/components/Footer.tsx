import { ArrowUpRight } from 'lucide-react';
import { FOLIO_CHAPTERS, type FolioChapter } from '../data/srkData';

interface FooterProps {
  onSelectChapter: (chapter: FolioChapter) => void;
}

export function Footer({ onSelectChapter }: FooterProps) {
  return (
    <footer className="bg-indigo-ink text-white mt-14">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-6">
            <p className="font-display text-2xl font-semibold text-white">Shah Rukh Khan</p>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75 max-w-[44ch]">
              An independent five-chapter interactive folio celebrating the verified cinema
              career, national and international honours, and archival photography of Shah Rukh
              Khan.
            </p>
          </div>

          <div className="md:col-span-6">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-amber-bright">
              Folio Chapters
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-white/80">
              {FOLIO_CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    className="hover:text-amber-bright transition-colors cursor-pointer"
                  >
                    {chapter.number}. {chapter.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            Verified public records · Real Creative Commons &amp; GODL-India archival photography.
          </p>
          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-amber-bright hover:text-[#f6b84b] underline decoration-amber-bright/50 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Designed by Incubation Center, DYPCOEI</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
