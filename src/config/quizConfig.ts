export type SupportedLocale = 'en-ZA';
// Future locales such as 'pt' and 'es' can be added to SupportedLocale and QUIZ_LOCALES below.

export type QuizQuestionType = 'single' | 'multi';

export interface QuizOption {
  id: string;
  label: string;
  /** If true, picking this option clears all other choices in a multi-select question. */
  exclusive?: boolean;
  /** If true, selecting this option surfaces a gentle check-with-your-doctor note on the results page. */
  safetyFlag?: boolean;
}

export interface QuizQuestionStep {
  kind: 'question';
  id:
    | 'concern'
    | 'age'
    | 'duration'
    | 'frequency'
    | 'dailyRoutine'
    | 'confidence'
    | 'goal'
    | 'tried'
    | 'timeCommitment'
    | 'healthPrecautions';
  prompt: string;
  helperText?: string;
  type: QuizQuestionType;
  options: QuizOption[];
  continueLabel?: string;
}

export interface QuizDetailsStep {
  kind: 'details';
  id: 'details';
  title: string;
  subtitle: string;
  continueLabel: string;
  fields: {
    name: { label: string; placeholder: string; error: string };
    email: { label: string; placeholder: string; error: string };
    weight: { label: string; placeholderMetric: string; placeholderImperial: string; error: string };
    height: { label: string; placeholderMetric: string; placeholderImperial: string; error: string };
  };
  unitMetricLabel: string;
  unitImperialLabel: string;
  privacyLine: string;
}

export interface QuizEducationStep {
  kind: 'education';
  id: 'education_habits';
  kicker: string;
  title: string;
  paragraphs: string[];
  continueLabel: string;
}

export type QuizStep = QuizDetailsStep | QuizQuestionStep | QuizEducationStep;

export interface QuizAnswers {
  name: string;
  email: string;
  unitSystem: 'metric' | 'imperial';
  weight: string;
  height: string;
  concern?: string;
  age?: string;
  duration?: string;
  frequency?: string;
  dailyRoutine?: string;
  confidence?: string;
  goal?: string;
  tried: string[];
  timeCommitment?: string;
  healthPrecautions: string[];
}

export interface TeaItem {
  rank: number;
  name: string;
  description: string;
  image?: string;
}

export interface ProductItem {
  id: 'guide' | 'tracker';
  title: string;
  shortLabel: string;
  priceLabel: string;
  priceValue: number;
  currency: string;
  paymentNote: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  /** Optional external payment link (PayFast, Yoco, Peach Payments, etc.). Leave empty for the built-in summary screen. */
  checkoutUrl: string;
}

export interface TeaCarouselCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
  rating: number;
  avatar?: string;
  initials: string;
  avatarTint: 'leaf' | 'rooibos' | 'water';
}

export interface PersonalisationRule {
  matchField: 'dailyRoutine' | 'timeCommitment';
  matchValue: string;
  note: string;
}

export interface QuizLocaleConfig {
  locale: SupportedLocale;
  brandName: string;
  currencySymbol: string;
  privacyBadge: string;
  nav: {
    back: string;
    restart: string;
    stepLabel: (current: number, total: number) => string;
  };
  start: {
    kicker: string;
    headline: string;
    subtext: string;
    ctaButton: string;
    durationNote: string;
    privacySummary: string;
    previewTitle: string;
    previewCaption: string;
    previewImage: string;
    previewImageAlt: string;
  };
  steps: QuizStep[];
  building: {
    title: string;
    subtitle: string;
    messages: string[];
    durationMs: number;
  };
  results: {
    kicker: string;
    headline: string;
    personalisedGreeting: (name: string) => string;
    introParagraph: string;
    profileLabels: {
      focus: string;
      routine: string;
      dailyTime: string;
      goal: string;
    };
    teaSectionTitle: string;
    teas: TeaItem[];
    scheduleTitle: string;
    scheduleItems: string[];
    scheduleFooter: string;
    routineBanner: string;
    productsTitle: string;
    productsSubtitle: string;
    products: ProductItem[];
    bundleTitle: string;
    bundleDescription: string;
    bundlePriceLabel: string;
    bundleButtonLabel: string;
    bundleCheckoutUrl: string;
    buyNowLabel: string;
    carouselTitle: string;
    carouselSubtitle: string;
    carouselPrevLabel: string;
    carouselNextLabel: string;
    carouselCards: TeaCarouselCard[];
    forYouTitle: string;
    forYouItems: string[];
    getItNowLabel: string;
    instantAccessTitle: string;
    instantAccessParagraphs: string[];
    instantAccessPoints: string[];
    testimonialsTitle: string;
    testimonialsSubtitle: string;
    testimonials: Testimonial[];
    guaranteeTitle: string;
    guaranteeSubtitle: string;
    guaranteeBody: string;
    safePaymentTitle: string;
    safePaymentPoints: string[];
    retakeQuizLabel: string;
    footerPrivacyNote: string;
    footerCopyright: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    includeBothLabel: string;
    totalLabel: string;
    oneTimeNote: string;
    guaranteeNote: string;
    proceedButton: string;
    closeLabel: string;
    readyTitle: string;
    readyBody: string;
    readyEmailLine: (email: string) => string;
    backToResultsLabel: string;
  };
  rules: {
    routineNotes: PersonalisationRule[];
    timeNotes: PersonalisationRule[];
    defaultRoutineNote: string;
    defaultTimeNote: string;
  };
}

export const INITIAL_ANSWERS: QuizAnswers = {
  name: '',
  email: '',
  unitSystem: 'metric',
  weight: '',
  height: '',
  tried: [],
  healthPrecautions: [],
};

export const QUIZ_LOCALES: Record<SupportedLocale, QuizLocaleConfig> = {
  'en-ZA': {
    locale: 'en-ZA',
    brandName: 'Vida Sin Várices',
    currencySymbol: 'R',
    privacyBadge: 'Private · Stays in your browser',
    nav: {
      back: 'Back',
      restart: 'Start over',
      stepLabel: (current, total) => `Step ${current} of ${total}`,
    },
    start: {
      kicker: 'Limited time offer!',
      headline: 'GET YOUR TEA FOR A LIFE FREE OF VARICOSE VEIN.',
      subtext:
        'Answer a few quick questions and get a daily routine that will grant you a varicose vein-free life.',
      ctaButton: 'Start my 2-minute quiz',
      durationNote: 'Takes about 2 minutes · 100% private',
      privacySummary:
        'Your answers stay right here in your browser. Nothing is sent to a server or permanently stored.',
      previewTitle: 'Inside your daily tea plan',
      previewCaption: '30 natural recipes, daily wellness habits and a simple Tea Tracker.',
      previewImage: '/assets/aistudio/MOCK-UP_1_6b3f670e.png',
      previewImageAlt: 'Vida Sin Várices digital guide mockup showing 30 natural recipes',
    },
    steps: [
      {
        kind: 'details',
        id: 'details',
        title: 'First, tell us a little about you',
        subtitle:
          'We use these details only on this screen to tailor your tea routine preview.',
        continueLabel: 'Continue',
        unitMetricLabel: 'Metric (kg, cm)',
        unitImperialLabel: 'Imperial (lb, ft)',
        privacyLine: 'Kept strictly in your browser tab — nothing is uploaded or saved.',
        fields: {
          name: {
            label: 'What is your name?',
            placeholder: 'e.g. Thandi',
            error: 'Please enter your name.',
          },
          email: {
            label: 'Fill in your email?',
            placeholder: 'e.g. thandi@example.co.za',
            error: 'Please enter a valid email address.',
          },
          weight: {
            label: 'What is your weight?',
            placeholderMetric: 'e.g. 68 kg',
            placeholderImperial: 'e.g. 150 lb',
            error: 'Please enter a realistic weight.',
          },
          height: {
            label: 'What is your height?',
            placeholderMetric: 'e.g. 165 cm',
            placeholderImperial: 'e.g. 5.5 ft',
            error: 'Please enter a realistic height.',
          },
        },
      },
      {
        kind: 'question',
        id: 'concern',
        prompt: 'What concerns you most about your legs right now?',
        type: 'single',
        options: [
          { id: 'visible_veins', label: 'Visible or bulging veins.' },
          { id: 'heavy_tired', label: 'Heavy, tired legs.' },
          { id: 'swollen', label: 'Swollen ankles or calves.' },
          { id: 'itching_burning', label: 'Itching or burning sensations.' },
          { id: 'aching', label: 'Aching or discomfort.' },
          { id: 'night_cramps', label: 'Night-time leg cramps.' },
          {
            id: 'appearance',
            label: "I'm becoming increasingly concerned about the appearance of my legs.",
          },
        ],
      },
      {
        kind: 'question',
        id: 'age',
        prompt: 'Which age group do you belong to?',
        type: 'single',
        options: [
          { id: 'under_30', label: 'Under 30.' },
          { id: '30_44', label: '30–44.' },
          { id: '45_59', label: '45–59.' },
          { id: '60_69', label: '60–69.' },
          { id: '70_plus', label: '70 or older.' },
        ],
      },
      {
        kind: 'question',
        id: 'duration',
        prompt: 'How long have you been dealing with these concerns?',
        type: 'single',
        options: [
          { id: 'few_weeks', label: 'Just a few weeks.' },
          { id: '1_6_months', label: '1–6 months.' },
          { id: '6_12_months', label: '6–12 months.' },
          { id: '1_3_years', label: '1–3 years.' },
          { id: 'over_3_years', label: 'More than 3 years.' },
        ],
      },
      {
        kind: 'question',
        id: 'frequency',
        prompt: 'How often do you experience discomfort or notice changes in your legs?',
        type: 'single',
        options: [
          { id: 'occasionally', label: 'Occasionally.' },
          { id: 'few_times_week', label: 'A few times a week.' },
          { id: 'almost_every_day', label: 'Almost every day.' },
          { id: 'every_day', label: 'Every day, throughout the day.' },
          {
            id: 'visible_no_pain',
            label: "My veins are visible, but I don't experience discomfort.",
          },
        ],
      },
      {
        kind: 'question',
        id: 'dailyRoutine',
        prompt: 'Which best describes your typical day?',
        type: 'single',
        options: [
          { id: 'mostly_standing', label: 'I spend most of the day standing.' },
          { id: 'mostly_sitting', label: 'I spend most of the day sitting.' },
          {
            id: 'on_feet_moving',
            label: "I'm on my feet and moving around most of the day.",
          },
          {
            id: 'mixture',
            label: 'My day is a mixture of sitting, standing and moving.',
          },
        ],
      },
      {
        kind: 'education',
        id: 'education_habits',
        kicker: 'Good to know',
        title: 'Small daily habits make a real difference to leg comfort',
        paragraphs: [
          'Your daily habits can influence how comfortable your legs feel. Long periods of sitting or standing can contribute to discomfort, while regular movement helps activate the calf muscles.',
          'Understanding your daily routine is an important first step towards building healthier habits.',
        ],
        continueLabel: 'Continue quiz',
      },
      {
        kind: 'question',
        id: 'confidence',
        prompt: 'How have these changes in your legs affected your confidence or lifestyle?',
        type: 'single',
        options: [
          { id: 'less_confident', label: 'I feel less confident showing my legs.' },
          { id: 'avoid_clothes', label: 'I avoid wearing dresses, skirts or shorts.' },
          {
            id: 'avoid_activities',
            label: 'I sometimes avoid activities involving long walks or standing.',
          },
          {
            id: 'uncomfortable_daily',
            label: 'I feel uncomfortable during everyday activities.',
          },
          {
            id: 'worry_future',
            label: 'I worry about how my legs may look in the future.',
          },
          {
            id: 'not_affected',
            label: "They haven't affected my confidence or lifestyle yet.",
          },
        ],
      },
      {
        kind: 'question',
        id: 'goal',
        prompt: 'What would you most like to improve about your legs?',
        type: 'single',
        options: [
          { id: 'lighter_less_tired', label: 'Feel lighter and less tired.' },
          { id: 'less_swelling', label: 'Experience less swelling and discomfort.' },
          { id: 'more_confident', label: 'Feel more confident showing my legs.' },
          {
            id: 'enjoy_walking',
            label: 'Enjoy walking and everyday activities comfortably.',
          },
          { id: 'improve_appearance', label: 'Improve the appearance of my legs.' },
          {
            id: 'comfortable_evening',
            label: 'Feel more comfortable at the end of the day.',
          },
          {
            id: 'daily_routine',
            label: 'Build a consistent daily leg-care routine.',
          },
        ],
      },
      {
        kind: 'question',
        id: 'tried',
        prompt: 'What have you tried so far to improve your leg concerns?',
        helperText: 'Select all that apply.',
        type: 'multi',
        continueLabel: 'Continue',
        options: [
          { id: 'compression', label: 'Compression stockings.' },
          { id: 'creams_gels', label: 'Creams or gels.' },
          { id: 'herbal_teas', label: 'Herbal teas or natural remedies.' },
          { id: 'elevation', label: 'Leg elevation.' },
          { id: 'walking', label: 'Walking or exercising.' },
          { id: 'medical', label: 'Medical treatment or advice.' },
          {
            id: 'several_things',
            label: "I've tried several things, but I'm still looking for the right approach.",
          },
          { id: 'nothing_yet', label: 'Nothing yet.', exclusive: true },
        ],
      },
      {
        kind: 'question',
        id: 'timeCommitment',
        prompt: 'How much time could you realistically dedicate to a daily leg-care routine?',
        type: 'single',
        options: [
          { id: '5_min', label: 'Around 5 minutes.' },
          { id: '10_min', label: 'Around 10 minutes.' },
          { id: '15_min', label: 'Around 15 minutes.' },
          { id: 'over_15_min', label: 'More than 15 minutes.' },
          { id: 'depends', label: 'It depends on the day.' },
        ],
      },
      {
        kind: 'question',
        id: 'healthPrecautions',
        prompt: 'Before exploring herbal wellness options, do any of these apply to you?',
        helperText: 'Select all that apply. Your answers stay strictly on your device.',
        type: 'multi',
        continueLabel: 'See my tea plan',
        options: [
          { id: 'pregnant', label: "I'm pregnant or breastfeeding.", safetyFlag: true },
          {
            id: 'blood_thinners',
            label: 'I take blood-thinning medication.',
            safetyFlag: true,
          },
          {
            id: 'prescription',
            label: 'I take regular prescription medication.',
            safetyFlag: true,
          },
          { id: 'diabetes', label: 'I have diabetes.', safetyFlag: true },
          {
            id: 'organ_condition',
            label: 'I have a heart, kidney or liver condition.',
            safetyFlag: true,
          },
          {
            id: 'circulation_condition',
            label: 'I have a diagnosed circulation condition.',
            safetyFlag: true,
          },
          { id: 'none', label: 'None of these apply.', exclusive: true },
        ],
      },
    ],
    building: {
      title: 'Building your plan',
      subtitle: 'Preparing your personalised herbal tea routine right in your browser...',
      messages: [
        'Reviewing your leg-comfort priorities',
        'Matching teas to your daily rhythm',
        'Finalising your 60-day schedule',
      ],
      durationMs: 2600,
    },
    results: {
      kicker: 'Your personalised assessment',
      headline: 'Here is your leg-comfort profile.',
      personalisedGreeting: (name) => `Prepared for ${name}`,
      introParagraph:
        'We have carefully analysed your profile and reviewed your responses to identify a selection of teas suited to your preferences and needs. Based on this assessment, we have prepared a personalised tea plan for you.',
      profileLabels: {
        focus: 'Primary focus',
        routine: 'Typical day',
        dailyTime: 'Daily time',
        goal: 'Main goal',
      },
      teaSectionTitle: 'Your Recommended Tea Selection',
      teas: [
        {
          rank: 1,
          name: 'Japanese Gotu Kola Tea',
          description: 'The main tea featured in your recommended plan.',
          image: '/assets/aistudio/TEA1_63efe48b.png',
        },
        {
          rank: 2,
          name: 'Rooibos Tea with Lemon',
          description: 'A naturally caffeine-free beverage option.',
        },
        {
          rank: 3,
          name: 'Lemon Balm and Mint Infusion',
          description: 'An optional herbal beverage to add variety to your tea selection.',
        },
      ],
      scheduleTitle: 'Suggested Tea Schedule',
      scheduleItems: [
        'Enjoy Gotu Kola Tea twice daily.',
        'Follow the suggested plan consistently for 60 days.',
      ],
      scheduleFooter:
        'Your tea plan is designed to provide a simple and organised approach to incorporating these herbal beverages into your daily routine.',
      routineBanner: 'Try following your routine for 21 days for a varicose vein-free life.',
      productsTitle: 'Everything you need to start today',
      productsSubtitle:
        'One-time payment in South African Rand. Instant digital access on your phone, tablet or computer.',
      products: [
        {
          id: 'guide',
          title: 'Vida Sin Várices',
          shortLabel: 'Complete digital guide',
          priceLabel: 'R200',
          priceValue: 200,
          currency: 'ZAR',
          paymentNote: 'One-time payment',
          description:
            'The complete 68-page guide featuring 30 natural recipes and daily wellness habits, including teas, juices, therapeutic soaks, gels, food ideas and gentle exercises.',
          highlights: [
            '68-page illustrated digital guide',
            '30 home recipes: teas, juices, soaks & gels',
            'Simple daily food ideas and gentle exercises',
          ],
          image: '/assets/aistudio/MOCK-UP_1_6b3f670e.png',
          imageAlt: 'Vida Sin Várices 68-page digital recipe guide mockup',
          checkoutUrl: 'https://pay.lojou.app/PJMmm',
        },
        {
          id: 'tracker',
          title: 'Vida Sem Varizes Tea Tracker',
          shortLabel: 'Phone-based organiser',
          priceLabel: 'R100',
          priceValue: 100,
          currency: 'ZAR',
          paymentNote: 'One-time payment',
          description:
            'Record every cup you prepare and drink. Organise your daily tea routine, monitor your consistency and build healthier daily habits.',
          highlights: [
            'Log prepared and consumed cups daily',
            'See weekly and monthly consistency at a glance',
            'Simple mobile layout for everyday habit building',
          ],
          image: '/assets/aistudio/MOCK-UP_2_ea04b5bd.png',
          imageAlt: 'Vida Sem Varizes Tea Tracker mobile organiser mockup',
          checkoutUrl: 'https://pay.lojou.app/PJMmm',
        },
      ],
      bundleTitle: 'Get both together',
      bundleDescription: 'Vida Sin Várices guide + Tea Tracker organiser for one simple daily routine.',
      bundlePriceLabel: 'R250',
      bundleButtonLabel: 'Get both for R250',
      bundleCheckoutUrl: 'https://pay.lojou.app/PJMmm',
      buyNowLabel: 'BUY NOW',
      carouselTitle: 'Some of the teas and recipes inside',
      carouselSubtitle: 'A glimpse at the illustrated recipe cards included in your guide.',
      carouselPrevLabel: 'Previous card',
      carouselNextLabel: 'Next card',
      carouselCards: [
        {
          id: 'tea1',
          number: '02',
          title: 'Japanese Gotu Kola Tea',
          subtitle: 'The main tea featured in your daily plan.',
          image: '/assets/aistudio/TEA1_63efe48b.png',
          imageAlt: 'Japanese Gotu Kola Tea recipe card',
        },
        {
          id: 'tea2',
          number: '06',
          title: 'Red Garden Juice Tea',
          subtitle: 'Rich in antioxidants and simple to prepare.',
          image: '/assets/aistudio/TEA2_28030acb.png',
          imageAlt: 'Red Garden Juice Tea recipe card',
        },
        {
          id: 'tea3',
          number: '07',
          title: 'Cold Cucumber and Witch Hazel Mask',
          subtitle: 'A cooling mask for the end of a hot day · 18 min.',
          image: '/assets/aistudio/TEA3_0a14cc88.png',
          imageAlt: 'Cold Cucumber and Witch Hazel Mask recipe card',
        },
        {
          id: 'tea4',
          number: '21',
          title: 'Rocket Salad with Walnuts',
          subtitle: 'A crisp side with vitamin C and healthy fats · 10 min.',
          image: '/assets/aistudio/TEA4_48412bdd.png',
          imageAlt: 'Rocket Salad with Walnuts recipe card',
        },
        {
          id: 'tea5',
          number: '22',
          title: 'Red Onion and Thyme Broth',
          subtitle: 'A light, savoury soup for supper · 30 min.',
          image: '/assets/aistudio/TEA5_93cb5cac.png',
          imageAlt: 'Red Onion and Thyme Broth recipe card',
        },
        {
          id: 'tea6',
          number: '23',
          title: 'Chickpea, Turmeric and Tahini Spread',
          subtitle: 'A creamy snack with plant protein · 10 min.',
          image: '/assets/aistudio/TEA6_7c80dfa1.png',
          imageAlt: 'Chickpea, Turmeric and Tahini Spread recipe card',
        },
        {
          id: 'tea7',
          number: '24',
          title: 'Spinach Omelette with Pumpkin Seeds',
          subtitle: 'A nutrient-rich meal for lasting energy · 15 min.',
          image: '/assets/aistudio/TEA7_34c4df9d.png',
          imageAlt: 'Spinach Omelette with Pumpkin Seeds recipe card',
        },
        {
          id: 'tea8',
          number: '25',
          title: 'Banana and Cocoa Night Smoothie',
          subtitle: 'A soothing drink for a restful night · 5 min.',
          image: '/assets/aistudio/TEA8_1281b654.png',
          imageAlt: 'Banana and Cocoa Night Smoothie recipe card',
        },
      ],
      forYouTitle: 'This product is for you if you...',
      forYouItems: [
        'Feel less confident showing your legs in public.',
        'Avoid wearing dresses, skirts or shorts because of the appearance of your legs.',
        'Feel uncomfortable when wearing clothes that reveal your legs.',
        'Often choose long trousers to hide visible veins.',
        'Feel self-conscious about the appearance of varicose or spider veins.',
        'Avoid taking photos where your legs are visible.',
        'Wish you could feel more comfortable and confident in your own skin.',
        'Want to explore natural herbal tea options as part of your daily wellness routine and get rid of your varicose vein.',
        'Are looking for simple ways to incorporate herbal teas into your everyday life.',
        'Want a more organised approach to your daily habits.',
      ],
      getItNowLabel: 'GET IT NOW',
      instantAccessTitle: 'Instant Digital Access',
      instantAccessParagraphs: [
        'Complete your payment and get instant access to your product. No waiting, no physical delivery and no complicated process.',
        'Access your guide and digital resources directly from your device, whenever and wherever you need them.',
      ],
      instantAccessPoints: [
        'No waiting or courier fees',
        'Open on phone, tablet or laptop',
        'Keep forever with a one-time payment',
      ],
      testimonialsTitle: 'Customer Experiences',
      testimonialsSubtitle: 'Stories from women across South Africa building a calmer daily leg-care routine.',
      testimonials: [
        {
          id: 'thandi',
          quote:
            "I used to feel uncomfortable showing my legs, especially when wearing dresses. I'm happy to have found a simple guide to help me explore better daily habits and get rid of varicose veins",
          name: 'Thandi M.',
          city: 'Johannesburg',
          rating: 5,
          avatar: '/src/assets/images/avatar_thandi_1798484885902.jpg',
          initials: 'TM',
          avatarTint: 'leaf',
        },
        {
          id: 'zanele',
          quote:
            'I am always outside now, at the beach, walking and I feel so confident, my legs are amazingly sexy.',
          name: 'Zanele D.',
          city: 'Nelspruit',
          rating: 5,
          avatar: '/src/assets/images/avatar_zanele_1798484887698.jpg',
          initials: 'ZD',
          avatarTint: 'water',
        },
        {
          id: 'nomsa',
          quote:
            'The variety of teas is amazing! I discovered options I had never considered before, and I enjoy making them part of my routine.',
          name: 'Nomsa K.',
          city: 'Durban',
          rating: 5,
          avatar: '/src/assets/images/avatar_nomsa_1798484887749.jpg',
          initials: 'NK',
          avatarTint: 'rooibos',
        },
        {
          id: 'lerato',
          quote:
            'What I love most is how simple everything is. No complicated instructions, just easy-to-follow information.',
          name: 'Lerato P.',
          city: 'Pretoria',
          rating: 5,
          avatar: '/src/assets/images/avatar_lerato_1798484887583.jpg',
          initials: 'LP',
          avatarTint: 'water',
        },
        {
          id: 'ayanda',
          quote:
            "I've always wanted to learn more about herbal teas. This guide made it much easier to get started and fix my confident.",
          name: 'Ayanda N.',
          city: 'Cape Town',
          rating: 5,
          avatar: '/src/assets/images/avatar_ayanda_1798484887362.jpg',
          initials: 'AN',
          avatarTint: 'leaf',
        },
        {
          id: 'precious',
          quote:
            'The Tea Tracker is such a useful addition. I can organise what I drink and keep track of my daily habits.',
          name: 'Precious M.',
          city: 'Soweto',
          rating: 5,
          avatar: '/src/assets/images/avatar_precious_1798484888060.jpg',
          initials: 'PM',
          avatarTint: 'rooibos',
        },
        {
          id: 'nomvula',
          quote:
            'I appreciate how everything is explained in one place. It saves me time searching for different tea ideas.',
          name: 'Nomvula S.',
          city: 'Polokwane',
          rating: 5,
          initials: 'NS',
          avatarTint: 'leaf',
        },
        {
          id: 'michelle',
          quote:
            "I've started paying more attention to my daily wellness habits, and this guide has been a lovely resource.",
          name: 'Michelle T.',
          city: 'Bloemfontein',
          rating: 5,
          initials: 'MT',
          avatarTint: 'water',
        },
        {
          id: 'nokuthula',
          quote:
            'The recipes are easy to understand, and I love discovering new ways to enjoy herbal teas.',
          name: 'Nokuthula B.',
          city: 'Nelspruit',
          rating: 5,
          initials: 'NB',
          avatarTint: 'rooibos',
        },
      ],
      guaranteeTitle: '30-Day Money-Back Guarantee',
      guaranteeSubtitle: 'Try it calmly with safe payment protection.',
      guaranteeBody:
        'Take 30 full days to explore Vida Sin Várices and the Tea Tracker. If you decide it is not right for you for any reason, simply request a full refund within 30 days of purchase — no awkward questions asked.',
      safePaymentTitle: 'Safe & Simple Payment',
      safePaymentPoints: [
        'Encrypted checkout protection',
        'One-time payment — no hidden subscriptions',
        '30-day full money-back guarantee',
      ],
      retakeQuizLabel: 'Retake the quiz',
      footerPrivacyNote:
        'Privacy promise: Your quiz answers stayed strictly in your browser tab. Nothing was sent to a server or permanently stored.',
      footerCopyright: `© ${new Date().getFullYear()} Vida Sin Várices`,
    },
    checkout: {
      title: 'Your Digital Order Summary',
      subtitle: 'Select what you would like instant access to today.',
      includeBothLabel: 'Include both (Guide + Tea Tracker)',
      totalLabel: 'One-time total',
      oneTimeNote: 'Paid once in South African Rand. No monthly renewals.',
      guaranteeNote: 'Backed by our 30-day money-back guarantee & safe payment protection.',
      proceedButton: 'Continue to secure checkout',
      closeLabel: 'Close',
      readyTitle: 'Order selection confirmed',
      readyBody:
        'Direct online checkout is ready to be linked by the site owner. No payment has been taken and none of your quiz answers were sent anywhere.',
      readyEmailLine: (email) =>
        email ? `Instant access link destination: ${email}` : 'Instant digital delivery once connected.',
      backToResultsLabel: 'Back to my tea plan',
    },
    rules: {
      routineNotes: [
        {
          matchField: 'dailyRoutine',
          matchValue: 'mostly_standing',
          note: 'Because you spend most of the day standing, pair your second cup with a short leg-elevation break in the late afternoon.',
        },
        {
          matchField: 'dailyRoutine',
          matchValue: 'mostly_sitting',
          note: 'Because you spend most of the day sitting, use each tea break as a gentle reminder to stand up and roll your ankles for a minute.',
        },
        {
          matchField: 'dailyRoutine',
          matchValue: 'on_feet_moving',
          note: 'Because you stay active on your feet all day, an evening Rooibos with Lemon helps you wind down without caffeine.',
        },
        {
          matchField: 'dailyRoutine',
          matchValue: 'mixture',
          note: 'With your balanced mix of sitting, standing and moving, pairing your two daily cups with morning and evening transitions keeps your routine effortless.',
        },
      ],
      timeNotes: [
        {
          matchField: 'timeCommitment',
          matchValue: '5_min',
          note: 'Keeping it quick: your twice-daily tea brew takes under 5 minutes total.',
        },
        {
          matchField: 'timeCommitment',
          matchValue: '10_min',
          note: 'With around 10 minutes a day, you can comfortably brew your tea and log both cups in the Tea Tracker.',
        },
        {
          matchField: 'timeCommitment',
          matchValue: '15_min',
          note: 'With 15 minutes a day, you have time for both tea cups plus a cooling soak or gentle stretch from the guide.',
        },
        {
          matchField: 'timeCommitment',
          matchValue: 'over_15_min',
          note: 'With more than 15 minutes a day, you can pair the 60-day tea schedule with the food ideas, gels and evening rituals in the guide.',
        },
        {
          matchField: 'timeCommitment',
          matchValue: 'depends',
          note: 'Flexible pace: the Tea Tracker helps you stay consistent even on busy days.',
        },
      ],
      defaultRoutineNote:
        'Anchor your morning and evening tea cups to existing daily moments so the routine stays simple.',
      defaultTimeNote:
        'A few quiet minutes twice a day is plenty to build a consistent tea habit.',
    },
  },
};

export function getOptionLabel(
  config: QuizLocaleConfig,
  questionId: QuizQuestionStep['id'],
  optionId?: string
): string | undefined {
  if (!optionId) return undefined;
  const step = config.steps.find(
    (s): s is QuizQuestionStep => s.kind === 'question' && s.id === questionId
  );
  return step?.options.find((o) => o.id === optionId)?.label.replace(/\.$/, '');
}

export function hasSafetyFlag(config: QuizLocaleConfig, selectedIds: string[]): boolean {
  const step = config.steps.find(
    (s): s is QuizQuestionStep => s.kind === 'question' && s.id === 'healthPrecautions'
  );
  if (!step) return false;
  return step.options.some((o) => o.safetyFlag && selectedIds.includes(o.id));
}

export function getPersonalisedNotes(config: QuizLocaleConfig, answers: QuizAnswers) {
  const routineNote =
    config.rules.routineNotes.find((r) => r.matchValue === answers.dailyRoutine)?.note ??
    config.rules.defaultRoutineNote;
  const timeNote =
    config.rules.timeNotes.find((r) => r.matchValue === answers.timeCommitment)?.note ??
    config.rules.defaultTimeNote;
  return { routineNote, timeNote };
}
