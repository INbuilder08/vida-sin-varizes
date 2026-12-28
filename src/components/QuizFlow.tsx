import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Leaf } from 'lucide-react';
import {
  QuizAnswers,
  QuizDetailsStep,
  QuizEducationStep,
  QuizLocaleConfig,
  QuizQuestionStep,
} from '../config/quizConfig';
import { TeacupProgress } from './TeacupProgress';

interface QuizFlowProps {
  config: QuizLocaleConfig;
  stepIndex: number;
  answers: QuizAnswers;
  onUpdateAnswers: (patch: Partial<QuizAnswers>) => void;
  onNext: () => void;
  onBack: () => void;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'weight' | 'height', string>>;

export function QuizFlow({
  config,
  stepIndex,
  answers,
  onUpdateAnswers,
  onNext,
  onBack,
}: QuizFlowProps) {
  const step = config.steps[stepIndex];
  const totalSteps = config.steps.length;
  const progress = (stepIndex + 1) / (totalSteps + 1);
  const autoAdvanceTimer = useRef<number | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current !== null) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, [stepIndex]);

  useEffect(() => {
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stepIndex]);

  const handleSingleSelect = (
    questionId: QuizQuestionStep['id'],
    optionId: string
  ) => {
    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
    }
    onUpdateAnswers({ [questionId]: optionId } as Partial<QuizAnswers>);
    autoAdvanceTimer.current = window.setTimeout(() => {
      onNext();
    }, 260);
  };

  const handleMultiToggle = (stepDef: QuizQuestionStep, optionId: string) => {
    const field = stepDef.id as 'tried' | 'healthPrecautions';
    const current = answers[field];
    const clicked = stepDef.options.find((o) => o.id === optionId);

    let updated: string[];
    if (clicked?.exclusive) {
      updated = current.includes(optionId) ? [] : [optionId];
    } else {
      const exclusiveIds = stepDef.options
        .filter((o) => o.exclusive)
        .map((o) => o.id);
      const withoutExclusive = current.filter((id) => !exclusiveIds.includes(id));
      updated = withoutExclusive.includes(optionId)
        ? withoutExclusive.filter((id) => id !== optionId)
        : [...withoutExclusive, optionId];
    }

    onUpdateAnswers({ [field]: updated } as Partial<QuizAnswers>);
  };

  const handleDetailsSubmit = (e: FormEvent, detailsStep: QuizDetailsStep) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const trimmedName = answers.name.trim();
    if (!trimmedName) {
      nextErrors.name = detailsStep.fields.name.error;
    }

    const trimmedEmail = answers.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = detailsStep.fields.email.error;
    }

    const weightVal = parseFloat(answers.weight.replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(weightVal) || weightVal < 25 || weightVal > 400) {
      nextErrors.weight = detailsStep.fields.weight.error;
    }

    const heightVal = parseFloat(answers.height.replace(/[^0-9.]/g, ''));
    const minH = answers.unitSystem === 'metric' ? 100 : 3.5;
    const maxH = answers.unitSystem === 'metric' ? 250 : 8.5;
    if (!Number.isFinite(heightVal) || heightVal < minH || heightVal > maxH) {
      nextErrors.height = detailsStep.fields.height.error;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onNext();
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-5 py-6 sm:px-6 sm:py-10">
      {/* Navigation & teacup progress bar */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-[16px] font-medium text-ink-muted transition-colors hover:text-ink cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{config.nav.back}</span>
          </button>

          <span className="text-[15px] text-ink-muted tabular-nums whitespace-nowrap">
            {config.nav.stepLabel(stepIndex + 1, totalSteps)}
          </span>
        </div>

        <TeacupProgress progress={progress} />
      </div>

      {/* Step Content */}
      <div key={step.id} className="animate-fade-in">
        {step.kind === 'details' && (
          <form
            onSubmit={(e) => handleDetailsSubmit(e, step)}
            noValidate
            className="rounded-2xl bg-surface p-6 sm:p-8 shadow-[0_10px_30px_rgba(20,38,31,0.05)]"
          >
            <h2 className="text-[clamp(1.65rem,3.4vw,2.2rem)] font-bold text-ink mb-2">
              {step.title}
            </h2>
            <p className="text-[17px] text-ink-muted mb-6">{step.subtitle}</p>

            {/* Unit toggle */}
            <div className="mb-6 flex items-center gap-1 rounded-xl bg-canvas p-1 w-fit">
              <button
                type="button"
                onClick={() => onUpdateAnswers({ unitSystem: 'metric' })}
                className={`rounded-lg px-4 py-2 text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                  answers.unitSystem === 'metric'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {step.unitMetricLabel}
              </button>
              <button
                type="button"
                onClick={() => onUpdateAnswers({ unitSystem: 'imperial' })}
                className={`rounded-lg px-4 py-2 text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                  answers.unitSystem === 'imperial'
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {step.unitImperialLabel}
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="quiz-name"
                  className="block text-[17px] font-bold text-ink mb-1.5"
                >
                  {step.fields.name.label}
                </label>
                <input
                  id="quiz-name"
                  type="text"
                  autoComplete="given-name"
                  value={answers.name}
                  onChange={(e) => {
                    onUpdateAnswers({ name: e.target.value });
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder={step.fields.name.placeholder}
                  className={`w-full rounded-xl border bg-canvas/50 px-4 py-3.5 text-[17px] text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-surface ${
                    errors.name ? 'border-rooibos' : 'border-line focus:border-leaf'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-[15px] font-medium text-rooibos" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quiz-email"
                  className="block text-[17px] font-bold text-ink mb-1.5"
                >
                  {step.fields.email.label}
                </label>
                <input
                  id="quiz-email"
                  type="email"
                  autoComplete="email"
                  value={answers.email}
                  onChange={(e) => {
                    onUpdateAnswers({ email: e.target.value });
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder={step.fields.email.placeholder}
                  className={`w-full rounded-xl border bg-canvas/50 px-4 py-3.5 text-[17px] text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-surface ${
                    errors.email ? 'border-rooibos' : 'border-line focus:border-leaf'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[15px] font-medium text-rooibos" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quiz-weight"
                    className="block text-[17px] font-bold text-ink mb-1.5"
                  >
                    {step.fields.weight.label}
                  </label>
                  <div className="relative">
                    <input
                      id="quiz-weight"
                      type="text"
                      inputMode="decimal"
                      value={answers.weight}
                      onChange={(e) => {
                        onUpdateAnswers({ weight: e.target.value });
                        if (errors.weight)
                          setErrors((prev) => ({ ...prev, weight: undefined }));
                      }}
                      placeholder={
                        answers.unitSystem === 'metric'
                          ? step.fields.weight.placeholderMetric
                          : step.fields.weight.placeholderImperial
                      }
                      className={`w-full rounded-xl border bg-canvas/50 px-4 py-3.5 pr-12 text-[17px] text-ink placeholder:text-ink-muted/60 tabular-nums transition-colors focus:bg-surface ${
                        errors.weight ? 'border-rooibos' : 'border-line focus:border-leaf'
                      }`}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] font-medium text-ink-muted">
                      {answers.unitSystem === 'metric' ? 'kg' : 'lb'}
                    </span>
                  </div>
                  {errors.weight && (
                    <p className="mt-1.5 text-[15px] font-medium text-rooibos" role="alert">
                      {errors.weight}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quiz-height"
                    className="block text-[17px] font-bold text-ink mb-1.5"
                  >
                    {step.fields.height.label}
                  </label>
                  <div className="relative">
                    <input
                      id="quiz-height"
                      type="text"
                      inputMode="decimal"
                      value={answers.height}
                      onChange={(e) => {
                        onUpdateAnswers({ height: e.target.value });
                        if (errors.height)
                          setErrors((prev) => ({ ...prev, height: undefined }));
                      }}
                      placeholder={
                        answers.unitSystem === 'metric'
                          ? step.fields.height.placeholderMetric
                          : step.fields.height.placeholderImperial
                      }
                      className={`w-full rounded-xl border bg-canvas/50 px-4 py-3.5 pr-12 text-[17px] text-ink placeholder:text-ink-muted/60 tabular-nums transition-colors focus:bg-surface ${
                        errors.height ? 'border-rooibos' : 'border-line focus:border-leaf'
                      }`}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] font-medium text-ink-muted">
                      {answers.unitSystem === 'metric' ? 'cm' : 'ft'}
                    </span>
                  </div>
                  {errors.height && (
                    <p className="mt-1.5 text-[15px] font-medium text-rooibos" role="alert">
                      {errors.height}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-4 text-[18px] font-bold text-white transition-colors hover:bg-leaf-dark cursor-pointer min-h-[56px]"
            >
              <span>{step.continueLabel}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="mt-4 text-center text-[15px] text-ink-muted">
              {step.privacyLine}
            </p>
          </form>
        )}

        {step.kind === 'education' && (
          <EducationCard step={step} onNext={onNext} />
        )}

        {step.kind === 'question' && (
          <div className="rounded-2xl bg-surface p-6 sm:p-8 shadow-[0_10px_30px_rgba(20,38,31,0.05)]">
            <h2 className="text-[clamp(1.55rem,3.3vw,2.1rem)] font-bold text-ink mb-2 leading-[1.18]">
              {step.prompt}
            </h2>
            {step.helperText && (
              <p className="text-[16px] text-ink-muted mb-6">{step.helperText}</p>
            )}
            {!step.helperText && <div className="mb-6" />}

            <div className="flex flex-col gap-3">
              {step.options.map((option) => {
                const isMulti = step.type === 'multi';
                const isSelected = isMulti
                  ? (answers[step.id as 'tried' | 'healthPrecautions'] ?? []).includes(
                      option.id
                    )
                  : answers[step.id] === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role={isMulti ? 'checkbox' : 'radio'}
                    aria-checked={isSelected}
                    onClick={() =>
                      isMulti
                        ? handleMultiToggle(step, option.id)
                        : handleSingleSelect(step.id, option.id)
                    }
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border-2 px-5 py-4 text-left text-[17px] leading-snug transition-colors duration-150 cursor-pointer min-h-[60px] ${
                      isSelected
                        ? 'border-leaf bg-water-soft text-ink font-semibold'
                        : 'border-line bg-surface text-ink hover:border-leaf/50 hover:bg-canvas/60'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center transition-colors ${
                        isMulti ? 'rounded-md' : 'rounded-full'
                      } border-2 ${
                        isSelected
                          ? 'border-leaf bg-leaf text-white'
                          : 'border-ink-muted/40 bg-transparent'
                      }`}
                    >
                      {isSelected && <Check className="h-4 w-4 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {step.type === 'multi' && (
              <button
                type="button"
                disabled={
                  (answers[step.id as 'tried' | 'healthPrecautions'] ?? []).length === 0
                }
                onClick={onNext}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-leaf px-6 py-4 text-[18px] font-bold text-white transition-colors hover:bg-leaf-dark disabled:cursor-not-allowed disabled:bg-ink-muted/35 cursor-pointer min-h-[56px]"
              >
                <span>{step.continueLabel ?? 'Continue'}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function EducationCard({
  step,
  onNext,
}: {
  step: QuizEducationStep;
  onNext: () => void;
}) {
  return (
    <div className="rounded-2xl bg-water-soft p-7 sm:p-10 shadow-[0_10px_30px_rgba(20,38,31,0.05)]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-leaf">
        <Leaf className="h-6 w-6" aria-hidden="true" />
      </div>

      <p className="text-[15px] font-bold text-leaf mb-2">{step.kicker}</p>

      <h2 className="text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold text-ink mb-5 leading-[1.15]">
        {step.title}
      </h2>

      <div className="space-y-4 text-[18px] leading-relaxed text-ink">
        {step.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-leaf px-8 py-4 text-[18px] font-bold text-white transition-colors hover:bg-leaf-dark cursor-pointer min-h-[56px]"
      >
        <span>{step.continueLabel}</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
