// English draft translation of ../patients.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { home, homeClosing, journey, type HomeStatus } from './home';

// One section per feature of the patient app, in the order a patient meets them. Every line says
// something the app does today (checked screen by screen on 2026-12-10); what is not ready is marked
// « Bientôt ». `id` is the section anchor and the key of its capture in shots.ts.
export interface PatientFeature {
  id: string;
  title: string;
  text: string;
  bullets: readonly string[];
  status: HomeStatus;
}

const features: readonly PatientFeature[] = [
  {
    id: 'dossier',
    title: 'My medical record',
    text: 'In the app, it is called your medical passport. A doctor only sees it during a consultation, and only what you allow.',
    bullets: [
      'Your identity, blood group, allergies and chronic conditions',
      'Your current and past treatments, your height and weight',
      'You complete and correct your own information',
      'Three tabs: Summary, History and Documents',
      'A sharing setting for each part: past consultations, treatments, documents, certificates, medical history and measurements',
      'A padlock to hide a consultation or a document from all doctors',
      'Blood group, allergies and critical conditions stay visible to the doctor treating you: it could save your life',
      'During the consultation, you allow the doctor or show your medical QR code',
      'The QR code is temporary: it expires by itself',
    ],
    status: 'disponible',
  },
  {
    id: 'consultations',
    title: 'Consultations and documents',
    text: 'After each consultation, everything arrives in your record.',
    bullets: [
      'For each consultation: the date, the doctor, the reason, the diagnosis and the follow-up',
      'Its documents right below: prescription, lab test request, sick note, certificate',
      'A preview on screen and download as PDF',
      'Search and filters to find everything',
      'You can also add your own documents: PDF or photo',
    ],
    status: 'disponible',
  },
  {
    id: 'ma-sante',
    title: 'Ma Santé (My Health)',
    text: 'Today’s treatments, for you and your loved ones.',
    bullets: [
      'The day’s doses, moment by moment: waking up, morning, noon, evening',
      '“Taken” in one tap, “All taken” to log everything, “Undo” if you make a mistake',
      'One ring per person shows where each one stands',
      'My week: the logged doses, day by day',
      '100% free',
    ],
    status: 'disponible',
  },
  {
    id: 'rappels',
    title: 'Reminders at your own pace',
    text: 'A reminder at the right moment, without bothering you for nothing.',
    bullets: [
      'You set your times: waking up, meals and bedtime, for each person',
      'A single reminder per moment for the whole family',
      'One or two follow-ups, only if the dose is not logged',
      'Quiet times at night, and a pause whenever you want',
      'First names only show if you ask for it, with the phone unlocked',
    ],
    status: 'disponible',
  },
  {
    id: 'famille',
    title: 'The whole family, one account',
    text: 'Your loved ones in your account, each with their own record.',
    bullets: [
      'Add your spouse, your children, your parents, your brothers and sisters',
      'A separate medical passport for each person',
      'Book an appointment or request an urgent consultation for a loved one',
      'Follow their treatments in Ma Santé',
    ],
    status: 'disponible',
  },
  {
    id: 'medecin',
    title: 'Find the right doctor',
    text: 'By specialty, by name or near you.',
    bullets: [
      'A “Today” filter and an “Earliest available” sort',
      'On each profile: the distance, the fee, the languages spoken and the next slots',
      'The full profile: experience, areas of care, practice',
      'A badge marks verified doctors',
      'Your usual doctors are suggested as soon as you search',
    ],
    status: 'disponible',
  },
  {
    id: 'rendez-vous',
    title: 'Book an appointment',
    text: 'A free slot, chosen in a few seconds.',
    bullets: [
      'Choose the day and time among the doctor’s free slots',
      'Before sending: the practice, the route and the fee, to be paid on site',
      'My appointments: upcoming and history, for the whole family',
      'Your doctor can suggest a follow-up appointment: you confirm or decline',
      'Online cancellation up to 4 h before the appointment',
    ],
    status: 'disponible',
  },
  {
    id: 'urgences',
    title: 'Emergencies',
    text: 'Need a doctor quickly? Request an urgent consultation at the practice.',
    bullets: [
      'For you or for a loved one',
      'Describe the problem: intensity from 1 to 10, symptoms, area of the body',
      'The list of doctors available near you, right now',
      'You choose the doctor and follow their reply',
      'Emergency at home: coming soon',
    ],
    status: 'disponible',
  },
  {
    id: 'compte',
    title: 'A well-protected account',
    text: 'You see everything that happens on your account.',
    bullets: [
      'Your phone number is protected by two-step verification',
      'An app lock for when you leave it',
      'My devices: sign out one device, or all the others',
      'Sign-in history over 30 days, with “It wasn’t me”',
      'Your notifications in one place: appointments and health',
    ],
    status: 'disponible',
  },
];

export interface PatientQuestion {
  question: string;
  answer: string;
  status: HomeStatus;
}

/**
 * Questions of the patient page. Every answer repeats what the patient app shows today
 * (same source as the feature list above). A question whose answer is not confirmed yet stays
 * in the list with the status « masque »: one word to change once the answer is known.
 */
const faq: readonly PatientQuestion[] = [
  {
    question: 'Is it free?',
    answer:
      'Yes. OmniCare is free for patients: creating an account, booking appointments, managing your record and using Ma Santé cost nothing. You pay for the consultation directly to your doctor.',
    status: 'disponible',
  },
  {
    question: 'How do I create my account?',
    answer:
      'In the app, in three steps: your e-mail address and a password, your identity, then your Tunisian phone number, confirmed by a code received by SMS. You must be at least 18. Your children and loved ones are then added to your account.',
    status: 'disponible',
  },
  {
    question: 'Who sees my medical record?',
    answer:
      'A doctor only sees your record during a consultation, and only the parts you allow. To give access, you allow the doctor in the app or you show your medical QR code.',
    status: 'disponible',
  },
  {
    question: 'Can I hide part of my record?',
    answer:
      'Yes. You set sharing part by part: past consultations, treatments, documents, certificates, medical history and measurements. A padlock hides a consultation or a document from all doctors. One exception only: your blood group, allergies and critical conditions stay visible to the doctor treating you, because it could save your life.',
    status: 'disponible',
  },
  {
    question: 'What is the medical QR code for?',
    answer:
      'You show it to the doctor during the consultation so they can access your record. This code is temporary: it expires by itself.',
    status: 'disponible',
  },
  {
    question: 'Where do I find my prescriptions?',
    answer:
      'In your record, after each consultation: prescription, lab test request, sick note or certificate. You can view them and download them as PDF. You can also add your own documents, as PDF or photo, up to 15 MB per file.',
    status: 'disponible',
  },
  {
    question: 'How do treatment reminders work?',
    answer:
      'Your doctor says how many times a day to take the treatment; you choose the time. Ma Santé sends you a reminder at each moment of the day, then one or two follow-ups if the dose is not logged. You can turn reminders off at night or pause them.',
    status: 'disponible',
  },
  {
    question: 'Can I manage my family’s health?',
    answer:
      'Yes, with a single account. You add your spouse, your children, your parents, your brothers and sisters. Each has their own record. You book appointments for them and follow their treatments in Ma Santé.',
    status: 'disponible',
  },
  {
    question: 'Are the doctors verified?',
    answer:
      'Yes. Our team checks a doctor’s profile before they join OmniCare. In the app, a badge marks verified doctors.',
    status: 'disponible',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'Search for a doctor by specialty, by name or near you. Choose a day and time among their free slots, then send the request. The doctor replies within 24 h at most, and always before the appointment: you receive a notification. No online payment: you pay at the practice.',
    status: 'disponible',
  },
  {
    question: 'Can I cancel an appointment?',
    answer:
      'Yes, in “My appointments”, up to 4 h before. After that, you can only let the practice know. If you cannot come, always let them know, even at the last minute: the slot may go to another patient.',
    status: 'disponible',
  },
  {
    question: 'What about emergencies?',
    answer:
      'An urgent request helps you quickly find an available doctor near you, at their practice. Emergency at home is coming soon. These requests do not replace emergency services: in a life-threatening emergency, call SAMU on 190.',
    status: 'disponible',
  },
  {
    question: 'Is my account well protected?',
    answer:
      'Yes. Your phone number is protected by two-step verification, and you can lock the app. “My devices” shows the phones signed in to your account: you can sign them out. The history keeps your sign-ins from the last 30 days; if one is not yours, report it with “It wasn’t me”.',
    status: 'disponible',
  },
  // Hidden until the CTO confirms the list of cities.
  { question: 'In which cities?', answer: '[À confirmer]', status: 'masque' },
  // Hidden: in the app, the button « Supprimer mon compte » does not delete the account yet.
  {
    question: 'How do I delete my account?',
    answer: 'In the app: My account, then Delete my account.',
    status: 'masque',
  },
];

export const patients = {
  title: 'Book a doctor’s appointment in Tunisia',
  description: 'Find a doctor by specialty and availability, book online and manage your whole family’s medical records. Free of charge.',
  hero: {
    title: 'Your health, under your control',
    lead: 'Book an appointment with a doctor, find your health documents and follow your loved ones’ treatments in one place.',
    doors: [
      { label: journey.download, href: '/en/app/' },
      { label: 'See the features', href: '#fonctionnalites' },
    ],
    facts: home.hero.facts,
    imageAlt: 'A woman smiles while holding her phone; in the background, a nurse talks with a seated patient.',
  },
  processTitle: 'How it works',
  features,
  faqTitle: homeClosing.faq.title,
  faq,
};
