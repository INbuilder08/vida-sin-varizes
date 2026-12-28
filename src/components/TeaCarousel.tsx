import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TeaCarouselCard } from '../config/quizConfig';

interface TeaCarouselProps {
  title: string;
  subtitle: string;
  cards: TeaCarouselCard[];
  prevLabel: string;
  nextLabel: string;
}

export function TeaCarousel({
  title,
  subtitle,
  cards,
  prevLabel,
  nextLabel,
}: TeaCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(cards.length - 1, index));
    const child = track.children[bounded] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({
        left: child.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(bounded);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDiff = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const diff = Math.abs(el.offsetLeft - track.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[clamp(1.65rem,3.2vw,2.25rem)] font-bold text-ink">
            {title}
          </h2>
          <p className="mt-2 text-[17px] text-ink-muted max-w-[54ch]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={prevLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-leaf hover:text-leaf disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex >= cards.length - 1}
            aria-label={nextLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-leaf hover:text-leaf disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal scroll-snap track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
      >
        {cards.map((card) => (
          <article
            key={card.id}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] rounded-2xl bg-surface p-3.5 shadow-[0_8px_24px_rgba(20,38,31,0.05)]"
          >
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-water-soft">
              <img
                src={card.image}
                alt={card.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3.5 px-1 pb-1">
              <p className="text-[14px] font-medium text-ink-muted tabular-nums">
                Recipe {card.number}
              </p>
              <h3 className="mt-0.5 text-[19px] font-bold text-ink leading-snug">
                {card.title}
              </h3>
              <p className="mt-1 text-[16px] text-ink-muted leading-snug">
                {card.subtitle}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible slide indicators */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`View recipe ${card.title}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
              idx === activeIndex ? 'w-7 bg-leaf' : 'w-2.5 bg-line hover:bg-leaf/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
