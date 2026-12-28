/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BuildingPlanScreen } from './components/BuildingPlanScreen';
import { QuizFlow } from './components/QuizFlow';
import { ResultsPage } from './components/ResultsPage';
import { StartScreen } from './components/StartScreen';
import {
  INITIAL_ANSWERS,
  QUIZ_LOCALES,
  QuizAnswers,
  SupportedLocale,
} from './config/quizConfig';

type Stage = 'start' | 'quiz' | 'building' | 'results';

export default function App() {
  // All quiz copy, questions and rules come from one config file keyed by locale.
  const activeLocale: SupportedLocale = 'en-ZA';
  const config = QUIZ_LOCALES[activeLocale];

  // Answers stay strictly in React state in the visitor's browser tab.
  // Nothing is sent to any server or permanently stored.
  const [stage, setStage] = useState<Stage>('start');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_ANSWERS);

  const handleUpdateAnswers = (patch: Partial<QuizAnswers>) => {
    setAnswers((prev) => ({ ...prev, ...patch }));
  };

  const handleStart = () => {
    setStepIndex(0);
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (stepIndex < config.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setStage('building');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    } else {
      setStage('start');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBuildingComplete = () => {
    setStage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setAnswers(INITIAL_ANSWERS);
    setStepIndex(0);
    setStage('start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Minimal single-row top bar */}
      <header className="w-full border-b border-line bg-canvas/95">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={handleRetake}
            className="font-display text-[20px] font-bold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            {config.brandName}
          </button>

          {stage === 'quiz' ? (
            <button
              type="button"
              onClick={handleRetake}
              className="text-[15px] font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              {config.nav.restart}
            </button>
          ) : (
            <span className="text-[14px] text-ink-muted whitespace-nowrap shrink-0 hidden sm:inline">
              {config.privacyBadge}
            </span>
          )}
        </div>
      </header>

      <main className="flex-1">
        {stage === 'start' && (
          <StartScreen config={config} onStart={handleStart} />
        )}

        {stage === 'quiz' && (
          <QuizFlow
            config={config}
            stepIndex={stepIndex}
            answers={answers}
            onUpdateAnswers={handleUpdateAnswers}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {stage === 'building' && (
          <BuildingPlanScreen
            config={config}
            onComplete={handleBuildingComplete}
          />
        )}

        {stage === 'results' && (
          <ResultsPage
            config={config}
            answers={answers}
            onRetake={handleRetake}
          />
        )}
      </main>
    </div>
  );
}
