import { useState } from 'react';
import {
  Check,
  Clock,
  Lock,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import {
  getOptionLabel,
  getPersonalisedNotes,
  QuizAnswers,
  QuizLocaleConfig,
  Testimonial,
} from '../config/quizConfig';
import { TeaCarousel } from './TeaCarousel';

interface ResultsPageProps {
  config: QuizLocaleConfig;
  answers: QuizAnswers;
  onRetake: () => void;
}

export function ResultsPage({ config, answers, onRetake }: ResultsPageProps) {
  const { results } = config;

  const concernLabel = getOptionLabel(config, 'concern', answers.concern);
  const routineLabel = getOptionLabel(config, 'dailyRoutine', answers.dailyRoutine);
  const timeLabel = getOptionLabel(config, 'timeCommitment', answers.timeCommitment);
  const goalLabel = getOptionLabel(config, 'goal', answers.goal);
  const { routineNote, timeNote } = getPersonalisedNotes(config, answers);

  return (
    <div className="animate-fade-in">
      {/* 1. Profile Headline & Summary */}
      <section className="mx-auto w-full max-w-5xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14">
        <div className="max-w-3xl">
          <p className="text-[16px] font-bold text-leaf mb-2">
            {answers.name.trim()
              ? results.personalisedGreeting(answers.name.trim())
              : results.kicker}
          </p>
          <h1 className="text-[clamp(2rem,4.4vw,3.15rem)] font-bold text-ink leading-[1.08]">
            {results.headline}
          </h1>
          <p className="mt-4 text-[18px] sm:text-[19px] leading-relaxed text-ink-muted">
            {results.introParagraph}
          </p>
        </div>

        {/* Clean 4-column unboxed profile summary row */}
        {(concernLabel || routineLabel || timeLabel || goalLabel) && (
          <dl className="mt-9 grid grid-cols-1 gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
            {concernLabel && (
              <div>
                <dt className="text-[14px] font-medium text-ink-muted">
                  {results.profileLabels.focus}
                </dt>
                <dd className="mt-1 text-[17px] font-bold text-ink leading-snug">
                  {concernLabel}
                </dd>
              </div>
            )}
            {routineLabel && (
              <div>
                <dt className="text-[14px] font-medium text-ink-muted">
                  {results.profileLabels.routine}
                </dt>
                <dd className="mt-1 text-[17px] font-bold text-ink leading-snug">
                  {routineLabel}
                </dd>
              </div>
            )}
            {timeLabel && (
              <div>
                <dt className="text-[14px] font-medium text-ink-muted">
                  {results.profileLabels.dailyTime}
                </dt>
                <dd className="mt-1 text-[17px] font-bold text-ink leading-snug">
                  {timeLabel}
                </dd>
              </div>
            )}
            {goalLabel && (
              <div>
                <dt className="text-[14px] font-medium text-ink-muted">
                  {results.profileLabels.goal}
                </dt>
                <dd className="mt-1 text-[17px] font-bold text-ink leading-snug">
                  {goalLabel}
                </dd>
              </div>
            )}
          </dl>
        )}
      </section>

      {/* 2. Recommended Tea Selection & Schedule */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-surface p-6 sm:p-8 shadow-[0_10px_30px_rgba(20,38,31,0.05)]">
            <h2 className="text-[clamp(1.55rem,3vw,2rem)] font-bold text-ink mb-6">
              {results.teaSectionTitle}
            </h2>

            <ol className="space-y-5">
              {results.teas.map((tea) => (
                <li
                  key={tea.rank}
                  className="flex items-start gap-4 border-b border-line pb-5 last:border-b-0 last:pb-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf text-[16px] font-bold text-white tabular-nums">
                    {tea.rank}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-bold text-ink leading-snug">
                      {tea.name}
                    </h3>
                    <p className="mt-1 text-[17px] text-ink-muted">
                      {tea.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-leaf p-6 sm:p-8 text-white">
            <div>
              <h2 className="text-[clamp(1.5rem,2.8vw,1.9rem)] font-bold text-white mb-5">
                {results.scheduleTitle}
              </h2>

              <ul className="space-y-3.5 text-[18px]">
                {results.scheduleItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="h-5 w-5 shrink-0 mt-1 text-water"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[17px] leading-relaxed text-white/90">
                {results.scheduleFooter}
              </p>

              <div className="mt-6 border-t border-white/20 pt-5 space-y-2.5 text-[16px] text-white/90">
                <p>{routineNote}</p>
                <p>{timeNote}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 21-day highlight banner */}
        <div className="mt-8 rounded-2xl bg-water px-6 py-7 text-center sm:px-10">
          <p className="font-display text-[clamp(1.35rem,2.8vw,1.85rem)] font-bold text-ink leading-snug max-w-3xl mx-auto">
            {results.routineBanner}
          </p>
        </div>
      </section>

      {/* 3. Product Offer Section (Mock-up 1 & Mock-up 2) */}
      <section
        id="products"
        className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-[clamp(1.8rem,3.6vw,2.5rem)] font-bold text-ink">
            {results.productsTitle}
          </h2>
          <p className="mt-2.5 text-[18px] text-ink-muted">
            {results.productsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-stretch">
          {results.products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col rounded-2xl bg-surface p-6 sm:p-7 shadow-[0_12px_32px_rgba(20,38,31,0.06)]"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-water-soft">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-1 flex-col">
                <p className="text-[15px] font-medium text-leaf">
                  {product.shortLabel}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[24px] font-bold text-ink leading-tight">
                    {product.title}
                  </h3>
                  <span className="font-display text-[28px] font-bold text-rooibos tabular-nums">
                    {product.priceLabel}
                  </span>
                </div>
                <p className="mt-1 text-[14px] text-ink-muted">
                  {product.paymentNote}
                </p>

                <p className="mt-4 text-[17px] text-ink-muted leading-relaxed">
                  {product.description}
                </p>

                <ul className="mt-5 space-y-2.5 text-[16px] text-ink">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-5 w-5 text-leaf shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Combined bundle offer CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl bg-water-soft p-6 sm:flex-row sm:px-8">
          <div className="text-center sm:text-left">
            <h3 className="text-[22px] font-bold text-ink">
              {results.bundleTitle} · {results.bundlePriceLabel}
            </h3>
            <p className="mt-1 text-[17px] text-ink-muted">
              {results.bundleDescription}
            </p>
          </div>
          <a
            href={results.bundleCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center rounded-xl bg-rooibos px-9 py-4 text-[18px] font-bold text-white transition-colors hover:bg-rooibos-dark cursor-pointer whitespace-nowrap min-h-[56px]"
          >
            {results.bundleButtonLabel}
          </a>
        </div>
      </section>

      {/* 4. Tea Cards Carousel (TEA1 to TEA8) */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8">
        <TeaCarousel
          title={results.carouselTitle}
          subtitle={results.carouselSubtitle}
          cards={results.carouselCards}
          prevLabel={results.carouselPrevLabel}
          nextLabel={results.carouselNextLabel}
        />
      </section>

      {/* 5. This Product Is For You If... */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-surface p-7 sm:p-10 shadow-[0_10px_30px_rgba(20,38,31,0.05)]">
          <h2 className="text-[clamp(1.65rem,3.3vw,2.25rem)] font-bold text-ink mb-7">
            {results.forYouTitle}
          </h2>

          <ul className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {results.forYouItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[17px] leading-snug text-ink"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-water-soft text-leaf"
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex justify-center sm:justify-start">
            <a
              href={results.bundleCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-rooibos px-10 py-4 text-[18px] font-bold text-white tracking-wide transition-colors hover:bg-rooibos-dark cursor-pointer min-h-[58px]"
            >
              {results.getItNowLabel}
            </a>
          </div>
        </div>
      </section>

      {/* 6. Instant Digital Access */}
      <section className="w-full bg-water/70 py-14 sm:py-16">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.65rem,3.2vw,2.2rem)] font-bold text-ink">
                {results.instantAccessTitle}
              </h2>
              <div className="mt-4 space-y-3 text-[18px] text-ink leading-relaxed">
                {results.instantAccessParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-4">
                {results.instantAccessPoints.map((point, idx) => {
                  const Icon = idx === 0 ? Clock : idx === 1 ? Smartphone : Check;
                  return (
                    <li
                      key={point}
                      className="flex items-center gap-3.5 text-[18px] font-bold text-ink"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-leaf">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Experiences */}
      <section className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.4rem)] font-bold text-ink">
            {results.testimonialsTitle}
          </h2>
          <p className="mt-2.5 text-[18px] text-ink-muted">
            {results.testimonialsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {results.testimonials.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </section>

      {/* 8. 30-Day Money-Back Guarantee & Safe Payment */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-surface p-7 sm:p-10 shadow-[0_12px_32px_rgba(20,38,31,0.06)]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-leaf bg-water-soft text-center text-leaf">
                <span className="font-display text-[36px] font-bold leading-none tabular-nums">
                  30
                </span>
                <span className="mt-1 text-[13px] font-bold tracking-wide uppercase">
                  Days Guarantee
                </span>
              </div>
            </div>

            <div className="lg:col-span-9">
              <h2 className="text-[clamp(1.65rem,3.2vw,2.2rem)] font-bold text-ink">
                {results.guaranteeTitle}
              </h2>
              <p className="mt-1 text-[18px] font-semibold text-leaf">
                {results.guaranteeSubtitle}
              </p>
              <p className="mt-3 text-[17px] text-ink-muted leading-relaxed">
                {results.guaranteeBody}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5">
                {results.safePaymentPoints.map((point, idx) => {
                  const Icon = idx === 0 ? Lock : ShieldCheck;
                  return (
                    <span
                      key={point}
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink"
                    >
                      <Icon className="h-4 w-4 text-leaf shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </span>
                  );
                })}
              </div>

              <div className="mt-7">
                <a
                  href={results.bundleCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-rooibos px-10 py-4 text-[18px] font-bold text-white transition-colors hover:bg-rooibos-dark cursor-pointer min-h-[56px]"
                >
                  {results.getItNowLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Quiet Footer & Privacy Promise */}
      <footer className="border-t border-line bg-canvas py-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="max-w-xl">
            <p className="text-[15px] font-semibold text-ink">
              {results.footerCopyright}
            </p>
            <p className="mt-1 text-[14px] text-ink-muted">
              {results.footerPrivacyNote}
            </p>
          </div>
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:border-leaf hover:text-leaf cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{results.retakeQuizLabel}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const [imgFailed, setImgFailed] = useState(false);

  const tintClasses = {
    leaf: 'bg-leaf text-white',
    rooibos: 'bg-rooibos text-white',
    water: 'bg-water text-ink',
  }[testimonial.avatarTint];

  const showPhoto = Boolean(testimonial.avatar) && !imgFailed;

  return (
    <article className="flex flex-col justify-between rounded-2xl bg-surface p-6 shadow-[0_8px_24px_rgba(20,38,31,0.05)]">
      <div>
        <div
          className="mb-3 flex items-center gap-1 text-rooibos"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: testimonial.rating }).map((_, idx) => (
            <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
          ))}
        </div>

        <blockquote className="text-[17px] leading-relaxed text-ink">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <footer className="mt-6 flex items-center gap-3.5 border-t border-line pt-4">
        {showPhoto ? (
          <img
            src={testimonial.avatar}
            alt={`Portrait of ${testimonial.name}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-12 w-12 rounded-full object-cover object-top shrink-0 bg-water-soft"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-[16px] font-bold ${tintClasses}`}
          >
            {testimonial.initials}
          </div>
        )}
        <div>
          <p className="text-[16px] font-bold text-ink leading-tight">
            {testimonial.name}
          </p>
          <p className="text-[14px] text-ink-muted leading-tight mt-0.5">
            {testimonial.city}
          </p>
        </div>
      </footer>
    </article>
  );
}
