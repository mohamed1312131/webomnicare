// English draft translation of ../partners.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { doctorJoin } from './doctors';
import { formErrors } from './form-feedback';
import type { HomeStatus } from './home';
import type { PartnerScreenKey } from '../screens';

export const partnersHref = '/en/partenaires/';
export const partnerFormId = 'collaboration';
const pending = '[À confirmer]';

export type PartnerPhotoKey = 'clinic' | 'pharmacy' | 'laboratory' | 'radiology';
export type PartnerIcon = 'hospital' | 'pill' | 'flask' | 'scan' | 'umbrella';

export interface Partner {
  // Anchor of the row and value of the form's “Type of organisation”.
  id: string;
  status: HomeStatus;
  icon: PartnerIcon;
  name: string;
  // Singular name, for the form.
  type: string;
  title: string;
  text: string;
  points: readonly string[];
  screen: PartnerScreenKey;
  // A photo replaces the drawn close-up when there is one (file in src/assets/brand/).
  photo?: { key: PartnerPhotoKey; alt: string };
}

// TO CONFIRM BY CEO: every line below. It only states what OmniCare already does for
// patients and doctors; nothing here announces a partner feature or names a real partner.
export const partners = {
  title: 'Healthcare partners in Tunisia',
  description: 'Clinic, pharmacy, laboratory or radiology centre in Tunisia? Discover OmniCare and request a collaboration with our team.',
  hero: {
    title: 'Become an OmniCare partner',
    lead: 'Clinics, pharmacies, laboratories and radiology centres: let us build a simpler healthcare journey for families in Tunisia together.',
    doors: [
      { label: 'Request a collaboration', href: `#${partnerFormId}` },
      { label: 'See the partners', href: '#partenaires' },
    ],
    imageAlt: 'A pharmacist, a biologist at a microscope, a radiographer, a clinic assistant and an administrative manager, each at their workstation.',
  },
  intro: {
    eyebrow: 'PARTNERS',
    title: 'A place for every healthcare player',
    lead: 'OmniCare connects patients and their doctors. We want to build what comes next with the other healthcare players in Tunisia.',
    jump: 'Jump to',
  },
  cta: 'Request a collaboration',
  items: [
    {
      id: 'clinique',
      status: 'disponible',
      icon: 'hospital',
      name: 'Clinics',
      type: 'Clinic',
      title: 'Your doctors and their patients, better connected',
      text: 'OmniCare doctors keep their calendar, their requests and their waiting room in one place, on computer and mobile.',
      points: [
        'Calendar and waiting room, with the assistant',
        "The patient's record, shared with their consent",
        'Prescriptions with a verification QR code',
      ],
      screen: 'clinic',
      photo: {
        key: 'clinic',
        alt: 'At a clinic reception, a doctor shows the computer screen to an assistant; in the background, a patient waits.',
      },
    },
    {
      id: 'pharmacie',
      status: 'disponible',
      icon: 'pill',
      name: 'Pharmacies',
      type: 'Pharmacy',
      title: 'Clear, verifiable prescriptions',
      text: 'The doctor chooses medicines from the official list. Every OmniCare prescription carries a verification QR code.',
      points: [
        'A typed prescription, easy to read',
        'A verification QR code on every prescription',
        'The patient keeps it in their record, without losing it',
      ],
      screen: 'pharmacy',
      photo: {
        key: 'pharmacy',
        alt: 'At a pharmacy counter, a patient shows a QR code on her phone; the pharmacist scans it with a reader.',
      },
    },
    {
      id: 'laboratoire',
      status: 'disponible',
      icon: 'flask',
      name: 'Medical laboratories',
      type: 'Medical laboratory',
      title: 'Precise test requests',
      text: "The doctor chooses tests with their official codes. The request arrives in the patient's record, on their phone.",
      points: [
        'Tests with their official codes',
        'A typed request, easy to read',
        'The patient finds it in their record',
      ],
      screen: 'laboratory',
      photo: {
        key: 'laboratory',
        alt: 'In a medical laboratory, a biologist in a white coat works at her computer, next to a microscope and sample tubes.',
      },
    },
    {
      id: 'radiologie',
      status: 'disponible',
      icon: 'scan',
      name: 'Radiology centres',
      type: 'Radiology centre',
      title: "The patient's record, with their consent",
      text: "The OmniCare record brings together the patient's health documents. We want to build the place of imaging in this record with you.",
      points: [
        'Sharing by QR code, by code or on request',
        'Every access to the record is logged',
        'The patient sees who has viewed their record',
      ],
      screen: 'radiology',
      photo: {
        key: 'radiology',
        alt: 'In a radiology room, next to the imaging machine, a radiographer in green scrubs explains the exam to a patient.',
      },
    },
    // Insurers have their own page since 2026-12-22 (CEO): /assureurs/. Kept hidden here.
    {
      id: 'assureur',
      status: 'masque',
      icon: 'umbrella',
      name: 'Insurers',
      type: 'Insurer',
      title: 'Families, better supported',
      text: 'With OmniCare, a family follows its appointments, treatments and health documents in a single account.',
      points: [
        'The whole family in a single account',
        'Treatment reminders for each loved one',
        'The patient decides who sees their record',
      ],
      screen: 'insurer',
    },
  ] satisfies readonly Partner[],
};

export const partnerForm = {
  eyebrow: 'COLLABORATION',
  heading: 'Collaboration request',
  lead: 'Tell us about your organisation in a few lines. Our team reviews every request and gets back to you.',
  notice: 'Do not share any medical information in this form.',
  fields: {
    type: 'Type of organisation',
    organization: 'Organisation name',
    firstName: 'First name',
    lastName: 'Last name',
    role: 'Job title',
    email: 'Work e-mail',
    phone: 'Phone',
    governorate: 'Governorate',
    message: 'Your project (optional)',
    consent: 'I agree that my information may be used to review my request.',
  },
  other: 'Other',
  choose: 'Choose',
  phoneHint: doctorJoin.phoneHint,
  governorates: doctorJoin.governorates,
  privacy: 'Privacy policy',
  submit: 'Send my request',
  pending,
  errors: { ...formErrors, phone: doctorJoin.errors.phone },
  unavailable: 'Online requests open soon. Write to us at support@omnicare.tn.',
};
