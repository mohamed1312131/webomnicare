// English draft translation of ../home.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import type { PatientScreenKey, SituationScreenKey } from '../screens';

export const home = {
  title: 'OmniCare: find a doctor and book online in Tunisia',
  description: 'Find a doctor in Tunisia, book appointments online and keep your whole family’s medical record safe. Free for patients.',
  ecosystemImageAlt: 'Conceptual illustration of a doctor using a tablet, surrounded by digital health symbols.',
  hero: {
    title: 'Your whole family’s health',
    lead: 'Find a doctor in Tunisia, book appointments online and keep your medical record safe. Free for patients.',
    audiences: [
      { key: 'patient', label: 'I am a patient' },
      { key: 'medecin', label: 'I am a doctor' },
    ],
    choice: {
      prompt: 'Who are you?',
      descriptions: {
        patient: 'Find a doctor, your record, your family',
        medecin: 'Manage your practice, join OmniCare',
      },
    },
    illustration: 'Illustration: My medical record',
    facts: [
      { title: 'Free', detail: 'for patients' },
      { title: 'Verified doctors', detail: 'by our team' },
      { title: 'Encrypted record', detail: 'it belongs only to you' },
    ],
  },
} as const;

export type HomeStatus = 'disponible' | 'bientot' | 'masque';

export function visible<T extends { status: HomeStatus }>(items: readonly T[]) {
  return items.filter(({ status }) => status !== 'masque');
}

interface CardCopy {
  title: string;
  status: HomeStatus;
}
interface StepCopy extends CardCopy {
  text: string;
  badge?: string;
}
interface JourneyCopy {
  process: {
    eyebrow: string;
    title: string;
    chapters: readonly (CardCopy & { label: string; steps: readonly (StepCopy & { screen: PatientScreenKey })[] })[];
    doctor: readonly StepCopy[];
    privacyTitle: string;
    privacy: readonly CardCopy[];
  };
  features: {
    eyebrow: string;
    patientTitle: string;
    doctorTitle: string;
    patient: readonly (StepCopy & { id: string; bullets: readonly string[]; size: 'large' | 'small' })[];
    rail: { label: string; previous: string; next: string; more: string };
    // Home page: everyday situations. `features` = ids in `patient` whose details the panel lists.
    situations: readonly (StepCopy & { id: string; screen: SituationScreenKey; panel: PatientScreenKey; features: readonly string[] })[];
  };
  download: string;
  join: string;
  closeLabel: string;
  soon: string;
}

export const journey: JourneyCopy = {
  process: {
    eyebrow: "HOW IT WORKS",
    title: "Simple for you. Safe for your health.",
    chapters: [
      {
        label: "PROTECT",
        title: "Your record, under your control",
        status: "disponible",
        steps: [
          {
            title: "Create your account",
            screen: "account",
            text: "With your number and an SMS code. Your medical record is created automatically.",
            status: "disponible"
          },
          {
            title: "You decide who sees it",
            screen: "share",
            text: "A doctor can only open it with your consent. Access closes at the end of the consultation.",
            status: "disponible"
          },
          {
            title: "The whole family",
            screen: "family",
            text: "Your children and your parents in a single account, each with their own record.",
            status: "disponible"
          }
        ]
      },
      {
        label: "CONSULT",
        title: "The right doctor, at the right time",
        status: "disponible",
        steps: [
          {
            title: "Find a doctor",
            screen: "search",
            text: "By specialty or by availability: today, or as soon as possible.",
            status: "disponible"
          },
          {
            title: "Book or make an urgent request",
            screen: "booking",
            text: "An appointment in seconds, or an urgent request at the practice or at home.",
            status: "disponible"
          },
          {
            title: "Your documents in one place",
            screen: "documents",
            text: "Prescription, lab results, sick note: everything arrives in your record.",
            status: "disponible"
          }
        ]
      },
      {
        label: "FOLLOW",
        title: "Ma Santé, every day",
        status: "disponible",
        steps: [
          {
            title: "Your treatments and those of your loved ones",
            screen: "familyDay",
            text: "One view for the whole family.",
            status: "disponible"
          },
          {
            title: "One reminder, one tap",
            screen: "reminder",
            text: "Mark “Taken” with a single tap.",
            status: "disponible",
            badge: "100% free"
          }
        ]
      }
    ],
    doctor: [
      {
        title: "Ask to join",
        text: "A short form on omnicare.tn.",
        status: "disponible"
      },
      {
        title: "Verification",
        text: "Our team checks your profile before anything is activated.",
        status: "disponible"
      },
      {
        title: "Activate your account",
        text: "Create your password from the email you receive.",
        status: "disponible"
      },
      {
        title: "Become visible",
        text: "Profile, fee, practice, hours: a step-by-step guide.",
        status: "disponible"
      },
      {
        title: "Work anywhere",
        text: "On the web and on your phone, with your assistant.",
        status: "disponible"
      }
    ],
    privacyTitle: "No doctor sees your record without your consent.",
    privacy: [
      {
        title: "Encrypted, with a key that is yours alone",
        status: "disponible"
      },
      {
        title: "Access closed at the end of the consultation",
        status: "disponible"
      },
      {
        title: "You can see who has viewed your record",
        status: "disponible"
      }
    ]
  },
  features: {
    eyebrow: "FEATURES",
    patientTitle: "All your health, in one app",
    doctorTitle: "Your practice, simpler every day",
    patient: [
      {
        id: "feature-1",
        title: "My medical record",
        text: "Your whole health history, protected.",
        bullets: [
          "History, allergies, treatments, documents and consultations",
          "Filters to find everything",
          "Share section by section",
          "Hide a consultation or a document",
          "Share by QR code or by code"
        ],
        size: "large",
        status: "disponible"
      },
      {
        id: "feature-2",
        title: "Ma Santé",
        text: "Today’s treatments, for the whole family.",
        bullets: [
          "Your day and your loved ones’ day",
          "“Taken” or “All taken” with one tap",
          "Discreet reminders, with no medical detail",
          "My week at a glance",
          "100% free"
        ],
        size: "large",
        status: "disponible"
      },
      {
        id: "feature-3",
        title: "My family",
        text: "One account, several records.",
        bullets: [
          "Children and dependent parents",
          "A separate record for each person",
          "30 days to cancel a deletion"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-4",
        title: "Find and book",
        text: "The right doctor, at the right time.",
        bullets: [
          "Search by specialty",
          "Today or earliest available",
          "Doctor’s profile and fee",
          "My appointments, with a reminder the day before",
          "Cancel online up to 4 hours before"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-5",
        title: "Emergencies",
        text: "At the practice or at home.",
        bullets: [
          "Your request goes to available doctors near you",
          "You choose among those who accept",
          "You decide whether to share your record"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-6",
        title: "Consultation and documents",
        text: "Everything arrives in your record.",
        bullets: [
          "Prescription with a verification QR code",
          "Lab test requests",
          "Sick note and certificates",
          "Follow-up appointment suggested by the doctor",
          "Downloadable documents"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-7",
        title: "My account and security",
        text: "You stay in control.",
        bullets: [
          "My devices",
          "Login history",
          "Who has viewed my record, and “Report”",
          "Account deletion, with 30 days to change your mind"
        ],
        size: "small",
        status: "disponible"
      }
    ],
    rail: { label: "Everyday situations", previous: "Previous", next: "Next", more: "See details" },
    situations: [
      {
        id: "situation-1",
        title: "A new doctor?",
        text: "Your health history follows you. You share it by QR code, for the length of the consultation.",
        screen: "newDoctor",
        panel: "share",
        features: ["feature-1"],
        status: "disponible"
      },
      {
        id: "situation-2",
        title: "The whole family’s treatments",
        text: "Every day, your treatments and those of your loved ones. “Taken” with one tap.",
        badge: "100% free",
        screen: "familyTreatments",
        panel: "familyDay",
        features: ["feature-2", "feature-3"],
        status: "disponible"
      },
      {
        id: "situation-3",
        title: "A doctor today",
        text: "Search by specialty and book the first available slot.",
        screen: "doctorToday",
        panel: "search",
        features: ["feature-4"],
        status: "disponible"
      },
      {
        id: "situation-4",
        title: "An urgent need",
        text: "Your request goes to available doctors near you, at the practice or at home.",
        screen: "urgentNeed",
        panel: "booking",
        features: ["feature-5"],
        status: "disponible"
      },
      {
        id: "situation-5",
        title: "A prescription you won’t lose again",
        text: "It arrives in your record, with a verification QR code.",
        screen: "prescription",
        panel: "documents",
        features: ["feature-6"],
        status: "disponible"
      },
      {
        id: "situation-6",
        title: "Who has seen your record?",
        text: "Every access is visible. Doubtful? You report it.",
        screen: "accessLog",
        panel: "share",
        features: ["feature-7"],
        status: "disponible"
      }
    ]
  },
  download: "Download the app",
  join: "Join OmniCare",
  closeLabel: "Close",
  soon: "Coming soon"
};

export const illustrationLabel = (subject: string) => `Illustration: ${subject}`;

interface ClosingCopy {
  privacyLink: { label: string; href: string; status: HomeStatus };
  maSante: StepCopy & { illustration: string };
  doctor: CardCopy & { benefits: readonly StepCopy[] };
  faq: CardCopy & {
    helpLink: { label: string; href: string };
    items: readonly { question: string; answer: string; status: HomeStatus }[];
  };
  finalCall: CardCopy;
  trust: { status: 'masque' };
  testimonials: { status: 'masque' };
}

export const homeClosing: ClosingCopy = {
  privacyLink: { label: 'Learn more about security', href: '/en/securite/', status: 'disponible' },
  maSante: {
    title: 'Your treatments, nothing forgotten',
    text: 'Every day, Ma Santé reminds you of your treatments and your family’s.',
    badge: '100% free',
    illustration: 'My day',
    // Hidden on the home page: the situations rail tells this in its second card.
    status: 'masque',
  },
  doctor: {
    title: 'Join OmniCare',
    status: 'disponible',
    benefits: [
      { title: 'Save time', text: 'Diary, requests and consultation in one place.', status: 'disponible' },
      { title: 'Get found', text: 'Patients find you by specialty and by availability.', status: 'disponible' },
      { title: 'Documents ready to go', text: 'Prescriptions and certificates with a verification QR code.', status: 'disponible' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    status: 'disponible',
    helpLink: { label: 'See all help', href: '/en/aide/' },
    items: [
      {
        question: 'Is it free?',
        answer: 'Yes. OmniCare is free for patients: creating an account, booking appointments, managing your record and using Ma Santé cost nothing. You pay for the consultation directly to your doctor.',
        status: 'disponible',
      },
      {
        question: 'Who sees my medical record?',
        answer: 'Only you, by default. A doctor can only open it with your consent (QR code, code or an accepted request), and access closes at the end of the consultation. You can see who has viewed your record.',
        status: 'disponible',
      },
      {
        question: 'How does a doctor join OmniCare?',
        answer: 'They fill in the “Join OmniCare” form. Our team checks their profile, then they receive an email to create their password and set up their practice.',
        status: 'disponible',
      },
      { question: 'In which cities?', answer: '[À confirmer]', status: 'disponible' },
      {
        question: 'What about emergencies?',
        answer: 'OmniCare urgent requests help you quickly find an available doctor, at the practice or at home. They do not replace emergency services: in a life-threatening emergency, call SAMU on 190.',
        status: 'disponible',
      },
      {
        question: 'How do I delete my account?',
        answer: 'In the app: My account, then Delete my account. You have 30 days to change your mind.',
        status: 'disponible',
      },
    ],
  },
  finalCall: { title: 'Your health starts here', status: 'disponible' },
  trust: { status: 'masque' },
  testimonials: { status: 'masque' },
};
