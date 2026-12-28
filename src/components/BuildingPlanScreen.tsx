import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { QuizLocaleConfig } from '../config/quizConfig';
import { TeacupProgress } from './TeacupProgress';

interface BuildingPlanScreenProps {
  config: QuizLocaleConfig;
  onComplete: () => void;
}

export function BuildingPlanScreen({
  config,
  onComplete,
}: BuildingPlanScreenProps) {
  const { building } = config;
  const [progress, setProgress] = useState(0.12);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    const duration = building.durationMs;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out fill
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(0.12 + eased * 0.88);

      const messageIdx = Math.min(
        building.messages.length - 1,
        Math.floor(ratio * building.messages.length)
      );
      setActiveIndex(messageIdx);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    let rafId = window.requestAnimationFrame(frame);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, duration + 250);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [building.durationMs, building.messages.length, onComplete]);

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-5 py-12 text-center animate-fade-in">
      <div className="w-full rounded-2xl bg-surface p-8 sm:p-10 shadow-[0_12px_32px_rgba(20,38,31,0.06)]">
        <TeacupProgress progress={progress} size="large" label={building.title} />

        <h2 className="mt-6 text-[clamp(1.75rem,3.5vw,2.25rem)] font-bold text-ink">
          {building.title}
        </h2>
        <p className="mt-2 text-[17px] text-ink-muted max-w-[38ch] mx-auto">
          {building.subtitle}
        </p>

        <ul className="mt-8 space-y-3 text-left max-w-sm mx-auto">
          {building.messages.map((msg, idx) => {
            const done = idx < activeIndex || progress >= 0.99;
            const current = idx === activeIndex && !done;
            return (
              <li
                key={msg}
                className={`flex items-center gap-3 text-[17px] transition-opacity duration-200 ${
                  done || current ? 'opacity-100 text-ink' : 'opacity-40 text-ink-muted'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    done
                      ? 'bg-leaf text-white'
                      : current
                        ? 'bg-rooibos/20 text-rooibos'
                        : 'bg-canvas text-ink-muted'
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-current" />
                  )}
                </span>
                <span>{msg}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
