// English draft translation of ../doctors.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { formErrors } from './form-feedback';
import { homeClosing, journey, type HomeStatus } from './home';
import type { DoctorScreenKey } from '../screens';

export const doctorJoinHref = '/en/medecins/rejoindre/';
const pending = '[À confirmer]';

// « Une journée avec OmniCare »: each row shows the computer and the phone at that moment
// (captures in shots.ts, by `screen`; the drawing of the same key is the fallback).
export interface DoctorDayRow {
  time: string;
  title: string;
  text: string;
  screen: DoctorScreenKey;
  status: HomeStatus;
}

const day: readonly DoctorDayRow[] = [
  {
    time: '08:00',
    title: 'Your day at a glance',
    screen: 'today',
    text: "Today's appointments, the waiting room and the requests to handle, from the moment you open.",
    status: 'disponible',
  },
  {
    time: '08:30',
    title: 'Your assistant prepares the day',
    screen: 'secretary',
    text: 'They manage the diary and reception with the rights you choose. Never the medical record.',
    status: 'disponible',
  },
  {
    time: '09:00',
    title: 'Patients arrive',
    screen: 'waiting',
    text: "You see who has arrived, since when, and who is next.",
    status: 'disponible',
  },
  {
    time: '10:00',
    title: "The record, with the patient's consent",
    screen: 'record',
    text: 'You request access. The patient accepts from their app, for a limited time.',
    status: 'disponible',
  },
  {
    time: '10:15',
    title: 'The consultation, step by step',
    screen: 'consultation',
    text: 'Reason, examination, diagnosis, treatment, tests and follow-up. Everything is saved as you type.',
    status: 'disponible',
  },
  {
    time: '10:30',
    title: 'The prescription is signed',
    screen: 'prescription',
    text: 'At the end, the prescription is signed, with a QR code. The patient finds it in their app.',
    status: 'disponible',
  },
  {
    time: '14:00',
    title: 'Something unexpected?',
    screen: 'delay',
    text: 'Block a slot or a day, or open an extra day. Your diary follows.',
    status: 'disponible',
  },
  {
    time: '16:00',
    title: 'Requests come in',
    screen: 'requests',
    text: 'Accept, suggest another slot or decline. With no reply in time, the request expires.',
    status: 'disponible',
  },
];

// Feature sections of /medecins/. Each one says what the doctor really gets today; `bientot`
// marks what is designed but not open yet. `device` = where the capture comes from.
export interface DoctorFeature {
  id: string;
  title: string;
  text: string;
  bullets: readonly string[];
  device: 'web' | 'app';
  status: HomeStatus;
}

const features: readonly DoctorFeature[] = [
  {
    id: 'agenda',
    title: 'Your diary, always up to date',
    text: 'Your appointments by day, week or month, in each of your practices.',
    bullets: [
      'Three views: Day, Week and Month',
      'A new appointment in three steps: the patient, the practice, a free slot',
      "The patient doesn't exist yet? You create their file without leaving the diary",
      'A search in the diary, filters and keyboard shortcuts',
      'A leave day or a slot to block: add an exception',
      'An extra working day: add an exceptional opening',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'horaires',
    title: 'Your hours, your rules',
    text: 'You set your typical week once. Patients then only see your free slots.',
    bullets: [
      'Your working hours day by day, with your breaks',
      'Slot length: 15, 20, 30, 45 or 60 minutes',
      'A Monday you have set up well can be copied to the other working days',
      'Changing your hours does not move appointments already booked',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'demandes',
    title: 'Appointment requests',
    text: 'Patients request an appointment from their app. You decide.',
    bullets: [
      'Accept: the appointment is added to your diary',
      'Suggest another slot: the patient chooses',
      'Decline, giving a reason',
      'Each request has a deadline: with no reply, it expires',
      'Four lists: to handle, waiting for the patient, confirmed, cancelled or expired',
      'On computer and on mobile',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'salle-attente',
    title: 'The waiting room, live',
    text: "You see who has arrived, since when, and who is next.",
    bullets: [
      'Mark a patient as arrived, call them in, call them again or mark them absent',
      'A patient without an appointment is added in a few seconds',
      'Three views: queue, table or timeline of the day',
      'Average wait and delay against the schedule, calculated for you',
      'A discreet mode hides names when your screen is visible',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'consultation',
    title: 'A consultation, step by step',
    text: 'One page to note everything, from the reason for the visit to the follow-up.',
    bullets: [
      'Reason, history of the illness, clinical examination and diagnosis, provisional or confirmed',
      'Treatment: search by medicine name or INN, your favourites, your template prescriptions',
      'Tests: laboratory tests chosen from an official list, imaging, referral',
      'Follow-up: none, if needed, or a check-up on a date, with its slot reserved',
      'Everything is saved as you type',
      'Next to the notes, the record the patient shares with you',
      'The prescription remains your decision: OmniCare does not automatically check allergies or interactions',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'documents',
    title: 'Signed documents, on your letterhead',
    text: 'At the end of the consultation, the prescription and documents are signed. They can no longer be changed.',
    bullets: [
      'Six documents: prescription, laboratory request, radiology request, medical certificate, sick note, medical report',
      'Ready from day one: the OmniCare template is filled in with your details',
      'Prefer your own letterhead? Add it, document by document',
      'Each document can be downloaded as a PDF',
      'A QR code lets anyone verify the document: valid or not, doctor and date, with no medical information',
      'The OmniCare patient finds their documents in their app',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'dossier',
    title: "The record, with the patient's consent",
    text: 'The medical record belongs to the patient. You read it when they allow you to.',
    bullets: [
      'You request access; the patient accepts from their app',
      'Access is limited in time',
      'The patient chooses which parts of their record they share',
      'Every opening is logged, and the patient can see it',
      'Without access, you can still finish the consultation, without the record',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'patients',
    title: 'All your patients, in one place',
    text: 'Those who use OmniCare, and those who do not use it yet.',
    bullets: [
      'Search by name or by phone number',
      'OmniCare patient: they manage their own contact details and record',
      'External patient: you create their file, and OmniCare flags duplicates',
      'For an external patient, you keep their record and add their documents to it',
      'One file per patient: summary, history and documents',
      'An appointment can be booked from the file',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'secretaire',
    title: 'Your assistant, with their rights',
    text: 'You invite them by e-mail and choose what they can do, practice by practice.',
    bullets: [
      'Diary: view, create, move and cancel appointments',
      'Reception: manage the waiting room and appointment requests',
      'Patients: contact details and administrative management',
      'Hours, closures and fees, if you decide so',
      'Never the consultation, nor the medical record',
      'You suspend, reactivate or end their access at any time',
      'They work on a computer, with their own account',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'profil',
    title: 'Your public profile',
    text: 'This is what patients see when they look for a doctor in the app.',
    bullets: [
      'Photo, specialty, introduction, languages spoken, training and certifications',
      'Your reasons for consultation',
      'Your consultation types: at the practice, home visits',
      'A consultation fee, in dinars',
      'One or more practices: address, phone, accessibility, instructions for patients, photos',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'mobile',
    title: 'OmniCare in your pocket',
    text: 'The mobile app follows you between consultations.',
    bullets: [
      "Today's home: your appointments and what is coming up",
      'Your diary, by month or by day',
      'Appointment requests: accept, suggest another slot or decline',
      'Start or cancel an appointment',
      'Your notifications',
      'The rest of the dashboard is on computer',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'retard',
    title: 'Let your patients know about a delay',
    text: "Running late? You say so once, from your phone.",
    bullets: [
      'You enter the estimated delay',
      'You see the appointments concerned and their new time',
      "Your patients for the day are notified",
    ],
    device: 'app',
    status: 'bientot',
  },
  {
    id: 'urgences',
    title: 'Urgent requests',
    text: 'A patient near you is looking for a doctor quickly. You choose whether to accept.',
    bullets: [
      'You decide whether you receive these requests',
      'Accept now, accept for later, or ignore, with no consequence',
      'The patient chooses among the doctors who accept',
    ],
    device: 'app',
    status: 'bientot',
  },
];

export interface DoctorQuestion {
  question: string;
  answer: string;
  status: HomeStatus;
}

// Written from what the dashboard and the mobile app do today. `masque` = waits for a decision.
const faq: readonly DoctorQuestion[] = [
  { question: 'How much does it cost?', answer: pending, status: 'masque' },
  {
    question: 'Who can join OmniCare?',
    answer: "Doctors registered with the Tunisian Medical Association. Our team checks each request before activating the account.",
    status: 'disponible',
  },
  {
    question: 'How do I join OmniCare?',
    answer: 'Fill in the “Join OmniCare” form. Our team checks your profile, then you receive an e-mail to create your password. You then set up your practice and your hours.',
    status: 'disponible',
  },
  { question: 'How long does the check take?', answer: pending, status: 'masque' },
  {
    question: 'On which devices?',
    answer: "On a computer, from your browser: the whole dashboard. On the mobile app: your day, your diary and appointment requests.",
    status: 'disponible',
  },
  {
    question: 'Can I work with my assistant?',
    answer: "Yes. You invite them by e-mail and choose their rights: diary, waiting room, requests, patient contact details, hours. You can suspend or end their access at any time.",
    status: 'disponible',
  },
  {
    question: 'Can my assistant see medical records?',
    answer: 'No. An assistant never sees the consultation or the medical record, whatever their rights.',
    status: 'disponible',
  },
  {
    question: "How do I see a patient's record?",
    answer: "You request access from the patient's file. They accept from their app, for a limited time, and choose what they share. Every opening is logged and the patient can see it.",
    status: 'disponible',
  },
  {
    question: "What if the patient declines or doesn't have their phone?",
    answer: "You can carry out the consultation and finish it without the record. The prescription and documents are created in the same way.",
    status: 'disponible',
  },
  {
    question: "What about my patients who don't have the app?",
    answer: "You create their file as external patients. You then keep their record yourself: consultations, prescriptions and documents stay in your practice.",
    status: 'disponible',
  },
  {
    question: 'Which documents can I produce?',
    answer: "Six documents: prescription, laboratory request, radiology request, medical certificate, sick note and medical report. They use the OmniCare template in your name, or your own letterhead.",
    status: 'disponible',
  },
  {
    question: 'How is a prescription verified?',
    answer: "Each signed document carries a QR code. By scanning it, you can see whether the document is valid, the doctor who signed it and the date. No medical information is shown.",
    status: 'disponible',
  },
  {
    question: 'Can I edit a finished consultation?',
    answer: "No. When you finish the consultation, the prescription and documents are signed and can no longer be changed. Before that, everything is saved as you type.",
    status: 'disponible',
  },
  {
    question: 'Does OmniCare check drug interactions?',
    answer: 'No. OmniCare does not automatically check allergies or interactions. The prescription remains your decision.',
    status: 'disponible',
  },
  {
    question: 'How do patients find me?',
    answer: "In the patient app, by specialty and availability. They see your public profile and your free slots, then send you an appointment request.",
    status: 'disponible',
  },
  {
    question: 'Are urgent requests available?',
    answer: 'Not yet for doctors: they are coming soon. You will choose whether to receive them.',
    status: 'disponible',
  },
  {
    question: 'Are there statistics and invoicing?',
    answer: 'Not yet. These pages are being prepared.',
    status: 'disponible',
  },
  {
    question: 'Is my patients’ data protected?',
    answer: 'Yes. Medical records are encrypted and every access is logged. In your settings, you see the devices connected to your account and you can sign them out.',
    status: 'disponible',
  },
];

export const doctors = {
  title: 'Software for medical practices in Tunisia',
  description: "Diary, appointment requests, waiting room, consultation and prescriptions with a QR code: OmniCare simplifies daily life for doctors in Tunisia.",
  hero: {
    title: journey.features.doctorTitle,
    lead: "Diary, requests, waiting room, consultation and documents: your daily work in one place.",
    doors: [
      { label: journey.join, href: doctorJoinHref },
      { label: 'See a day', href: '#journee' },
    ],
    facts: [
      { title: 'Verified', detail: 'by our team' },
      { title: 'Web and mobile', detail: 'with your assistant' },
      { title: 'Prescriptions', detail: 'with a verification QR code' },
    ],
    imageAlt: "A smiling doctor holds a tablet; in the background, an assistant at reception and patients in the waiting room.",
  },
  dayTitle: 'A day with OmniCare',
  day,
  devicesLabel: "The day's screens, on computer and on mobile",
  features,
  processTitle: 'How to join',
  faqTitle: homeClosing.faq.title,
  faq,
};

export const doctorJoin = {
  title: 'Doctor registration request',
  description: 'A doctor in Tunisia? Ask to join OmniCare. Our team checks your profile, then you receive an e-mail to create your password.',
  heading: journey.join,
  lead: 'Fill in this form. Our team checks your profile before any activation.',
  nextSteps: 'Check → E-mail to create your password → Setting up your practice',
  notice: 'Do not share any medical information in this form.',
  fields: {
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone',
    email: 'Email address',
    specialty: 'Specialty',
    registration: 'Medical Association registration number',
    governorate: 'Governorate',
    consent: 'I agree that my information may be used to review my request.',
  },
  governorates: [
    'Ariana', 'Béja', 'Ben Arous', 'Bizerte', 'Gabès', 'Gafsa', 'Jendouba',
    'Kairouan', 'Kasserine', 'Kébili', 'Le Kef', 'Mahdia', 'La Manouba',
    'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sidi Bouzid', 'Siliana',
    'Sousse', 'Tataouine', 'Tozeur', 'Tunis', 'Zaghouan',
  ],
  phoneHint: '+216, 8 digits',
  privacy: 'Privacy policy',
  pending,
  submit: 'Send my request',
  errors: {
    ...formErrors,
    phone: 'Enter a number in the format +216 followed by 8 digits.',
  },
  unavailable: 'Online requests open soon. Write to us at support@omnicare.tn.',
};

export const doctorThanks = {
  title: 'Request received',
  description: "Thank you. Our team is reviewing your request and will e-mail you as soon as it is approved.",
  homeLink: 'Back to home',
};
