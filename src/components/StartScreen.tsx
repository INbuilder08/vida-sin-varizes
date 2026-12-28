import { ArrowRight, ShieldCheck } from 'lucide-react';
import { QuizLocaleConfig } from '../config/quizConfig';

interface StartScreenProps {
  config: QuizLocaleConfig;
  onStart: () => void;
}

export function StartScreen({ config, onStart }: StartScreenProps) {
  const { start } = config;

  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-16 animate-fade-in">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Primary copy and CTA */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="text-[16px] font-bold tracking-wide text-rooibos mb-4">
            {start.kicker}
          </p>

          <h1 className="text-[clamp(2rem,4.5vw,3.35rem)] font-bold tracking-tight text-ink mb-5 leading-[1.08]">
            {start.headline}
          </h1>

          <p className="text-[19px] sm:text-[20px] leading-relaxed text-ink-muted max-w-[50ch] mb-8">
            {start.subtext}
          </p>

          <button
            type="button"
            onClick={onStart}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-leaf px-8 py-4 text-[18px] font-bold text-white transition-colors duration-150 hover:bg-leaf-dark cursor-pointer min-h-[58px]"
          >
            <span>{start.ctaButton}</span>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <p className="mt-4 text-[15px] text-ink-muted">
            {start.durationNote}
          </p>

          <div className="mt-8 flex items-start gap-3 border-t border-line pt-6 max-w-[48ch]">
            <ShieldCheck
              className="h-5 w-5 text-leaf shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[15px] leading-snug text-ink-muted">
              {start.privacySummary}
            </p>
          </div>
        </div>

        {/* Calm editorial product preview */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-surface p-5 sm:p-6 shadow-[0_12px_32px_rgba(20,38,31,0.06)]">
            <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-water-soft">
              <img
                src={start.previewImage}
                alt={start.previewImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4">
              <p className="font-display text-[19px] font-semibold text-ink">
                {start.previewTitle}
              </p>
              <p className="mt-1 text-[15px] text-ink-muted">
                {start.previewCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
