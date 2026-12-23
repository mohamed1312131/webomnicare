// English draft translation of ../insurers.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { doctorJoin } from './doctors';
import { formErrors } from './form-feedback';
import type { HomeStatus } from './home';
import type { InsurerScreenKey } from '../screens';

export const insurersHref = '/en/assureurs/';
export const insurerFormId = 'demonstration';
const pending = '[À confirmer]';

export type InsurerIcon =
  | 'shield-check' | 'smartphone' | 'building' | 'credit-card' | 'wallet' | 'chart' | 'alert'
  | 'headset' | 'eye' | 'key' | 'receipt' | 'briefcase' | 'activity' | 'history' | 'watch'
  | 'syringe' | 'qr-code' | 'layers' | 'search' | 'users' | 'bell' | 'file-text' | 'lock'
  | 'heart-pulse' | 'stethoscope' | 'calendar' | 'hospital' | 'pill' | 'flask' | 'scan' | 'umbrella';

export interface InsurerFeature {
  text: string;
  status: HomeStatus;
}

export interface InsurerGroup {
  icon: InsurerIcon;
  title: string;
  features: readonly InsurerFeature[];
}

export interface InsurerProduct {
  // Anchor of the product section and value of the form's “Solution souhaitée”.
  id: string;
  icon: InsurerIcon;
  name: string;
  audience: string;
  title: string;
  text: string;
  cta: string;
}

// Source: the CEO brief “Assureurs” (2026-12-22). Every visible text below comes from it;
// the short lines the brief does not give are marked TO CONFIRM BY CEO. Screens show
// fictional figures only and are labelled “Données fictives” on the page.
const products = [
  {
    id: 'tpa',
    icon: 'shield-check',
    name: 'OmniCare TPA',
    audience: 'Insurance companies',
    title: 'Optimise how you manage claims and benefits.',
    text: 'A third-party administration solution to digitise, automate and steer your health insurance operations.',
    cta: 'Discover OmniCare TPA',
  },
  {
    id: 'omnicare-plus',
    icon: 'smartphone',
    name: 'OmniCare+',
    audience: 'Members and beneficiaries',
    title: 'Make everyday life easier for your members.',
    text: 'A digital experience that lets your members understand their coverage, access care and follow their reimbursements.',
    cta: 'Discover OmniCare+',
  },
  {
    id: 'omnicare-360',
    icon: 'building',
    name: 'OmniCare 360',
    audience: 'Companies and HR departments',
    title: 'Give your group contracts a new dimension.',
    text: 'A space for companies to support prevention, well-being and the follow-up of aggregated health indicators.',
    cta: 'Discover OmniCare 360',
  },
] as const satisfies readonly InsurerProduct[];

const feature = (text: string, status: HomeStatus = 'disponible'): InsurerFeature => ({ text, status });

export const insurers = {
  title: 'Insurers: TPA and health solutions in Tunisia',
  description: 'OmniCare TPA, OmniCare+ and OmniCare 360: a digital ecosystem that connects insurers, companies, healthcare professionals and members in Tunisia.',
  soon: 'Coming soon',
  demoData: 'Sample data',
  // TO CONFIRM BY CEO: labels of the expanders that hold the full lists.
  allFeatures: 'See all features',
  hero: {
    imageAlt: 'Illustration of OmniCare solutions for health insurance: an OmniCare TPA dashboard on a computer, the OmniCare+ app on a phone, OmniCare 360 on a tablet and a member card with a QR code, with sample data.',
    title: 'Let us reinvent health insurance together.',
    lead: 'A digital ecosystem that connects insurers, companies, healthcare professionals and members for simpler, more transparent and more efficient management.',
    doors: [
      { label: 'Request a demo', href: `#${insurerFormId}` },
      { label: 'Discover our solutions', href: '#solutions' },
    ],
    // TO CONFIRM BY CEO: the detail line under each value proposition.
    facts: [
      { title: 'Digitised management', detail: 'Pre-authorisations and reimbursements online' },
      { title: 'Connected care network', detail: 'Doctors, pharmacies, laboratories and clinics linked together' },
      { title: 'Real-time steering', detail: 'Dashboards for every benefit' },
    ],
  },
  solutions: {
    eyebrow: 'OUR SOLUTIONS',
    title: 'One ecosystem. Three complementary solutions.',
    note: 'The screens shown on this page are illustrations with sample data.',
    items: products,
  },
  tpa: {
    eyebrow: 'OMNICARE TPA',
    title: 'Stay in control of your health benefits.',
    lead: 'Third-party administration, better visibility and optimised processes.',
    screen: 'tpa' as InsurerScreenKey,
    // The 11 features of the brief, grouped so they can be scanned. TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'file-text', title: 'Pre-authorisations and reimbursements', features: [
        feature('Management of pre-authorisation requests'),
        feature('Direct billing management'),
        feature('Processing of reimbursement requests'),
      ] },
      { icon: 'search', title: 'Checks', features: [
        feature('Verification of rights and cover'),
        feature('Medical and administrative review'),
        feature('Anomaly detection and fraud prevention'),
      ] },
      { icon: 'wallet', title: 'Network and payments', features: [
        feature('Care network management'),
        feature('Automated payment orders after validation'),
        feature('Follow-up of financial flows'),
      ] },
      { icon: 'chart', title: 'Steering', features: [
        feature('Real-time dashboards and reporting'),
        feature('Traceability and history of operations'),
      ] },
    ] satisfies readonly InsurerGroup[],
    control: {
      title: 'You stay in charge',
      text: 'You set the delegations and the validation rules. OmniCare handles each file according to those rules, and your teams keep visibility on every decision.',
    },
    cta: 'Discover our TPA solution',
  },
  member: {
    eyebrow: 'OMNICARE+',
    title: 'Your health insurance, always within reach.',
    lead: 'An experience designed for your members and their families.',
    screen: 'member' as InsurerScreenKey,
    activation: 'OmniCare+ is activated in the OmniCare app, for eligible members.',
    // TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'credit-card', title: 'My coverage', features: [
        feature('Digital insurance card'),
        feature('View your cover'),
        feature('Ceilings and available balances'),
      ] },
      { icon: 'stethoscope', title: 'My care', features: [
        feature('Search for in-network healthcare professionals'),
        feature('Direct billing depending on the contract cover'),
        feature('Access to your personal medical passport'),
      ] },
      { icon: 'file-text', title: 'My requests', features: [
        feature('Pre-authorisation requests'),
        feature('Reimbursement requests'),
        feature('Real-time follow-up of your files'),
      ] },
      { icon: 'users', title: 'My family and my history', features: [
        feature('Management of beneficiaries and dependants'),
        feature('Notifications and history of benefits'),
      ] },
    ] satisfies readonly InsurerGroup[],
    card: {
      // The physical card drawn on the page (fictional member).
      product: 'OmniCare+',
      name: 'Amira Ben Salah',
      plan: 'Family contract',
      number: 'N° 0000 0000 00',
      description: 'Fictional illustration of the OmniCare+ member card with its QR code.',
    },
    extras: [
      {
        icon: 'qr-code',
        title: 'A member card with a QR code',
        // TO CONFIRM BY CEO
        text: 'For members who do not use a smartphone: the OmniCare+ card identifies them at the healthcare professional.',
      },
      {
        icon: 'headset',
        title: 'Support and customer service',
        // TO CONFIRM BY CEO
        text: 'A team that answers questions about coverage, procedures and the follow-up of files.',
      },
    ] satisfies readonly { icon: InsurerIcon; title: string; text: string }[],
    cta: 'Discover the member experience',
  },
  company: {
    eyebrow: 'OMNICARE 360',
    title: 'A 360° view of health in the workplace.',
    lead: 'Support your corporate clients in their prevention and workplace well-being strategies.',
    views: [
      { id: 'rh', label: 'Human Resources space', screen: 'hr' as InsurerScreenKey },
      { id: 'direction', label: 'Executive management space', screen: 'direction' as InsurerScreenKey },
    ],
    viewsLabel: 'Choose a space',
    // TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'activity', title: 'Aggregated indicators', features: [
        feature('Overview of aggregated health indicators'),
        feature('Trend in absenteeism'),
        feature('Aggregated analysis of sick leave'),
        feature('Seasonal trends'),
      ] },
      { icon: 'syringe', title: 'Prevention and well-being', features: [
        feature('Prevention and vaccination campaigns'),
        feature('Organisation of health check-ups'),
        feature('Workplace well-being indicators'),
        feature('Follow-up of participation in prevention programmes'),
      ] },
      { icon: 'chart', title: 'Reports', features: [
        feature('Custom reports for companies'),
        feature('Aggregated indicators from connected devices, optional', 'bientot'),
      ] },
    ] satisfies readonly InsurerGroup[],
    privacy: {
      title: 'Aggregated data, never individual',
      points: [
        'Aggregated indicators only',
        'A minimum number of people per group',
        'Access depending on each person\'s role',
        'No employer access to medical records, diagnoses, prescriptions or personal biometric data',
      ],
    },
    value: 'Strengthen the loyalty of your corporate clients by offering them high-value prevention services.',
    cta: 'Discover OmniCare 360',
  },
  network: {
    eyebrow: 'CARE NETWORK',
    title: 'A care network at the heart of your insurance.',
    lead: 'OmniCare connects every player in the journey, from the medical appointment to the payment of the benefit.',
    centre: 'OmniCare',
    hint: 'Choose a player to see their role.',
    // TO CONFIRM BY CEO: the one-line role of each actor.
    nodes: [
      { id: 'medecins', icon: 'stethoscope', label: 'Doctors', text: 'See patients, prescribe and send pre-authorisation requests.' },
      { id: 'cliniques', icon: 'hospital', label: 'Clinics', text: 'Welcome members and send their invoices online.' },
      { id: 'pharmacies', icon: 'pill', label: 'Pharmacies', text: 'Dispense treatments with direct billing, depending on the cover.' },
      { id: 'laboratoires', icon: 'flask', label: 'Laboratories', text: 'Carry out the prescribed tests and share their invoices.' },
      { id: 'radiologie', icon: 'scan', label: 'Radiology centres', text: 'Carry out imaging exams within the same journey.' },
      { id: 'assures', icon: 'users', label: 'Members', text: 'Follow their coverage, their care and their reimbursements.' },
      { id: 'entreprises', icon: 'building', label: 'Companies', text: 'Steer prevention with aggregated indicators.' },
      { id: 'assureurs', icon: 'umbrella', label: 'Insurance companies', text: 'Set the rules and keep visibility on every benefit.' },
    ] satisfies readonly { id: string; icon: InsurerIcon; label: string; text: string }[],
    map: {
      title: 'A national ambition',
      text: 'The care network is being built step by step, region by region, with healthcare professionals.',
      description: 'Illustrative map of Tunisia, with no indication of coverage.',
    },
  },
  journey: {
    eyebrow: 'HOW IT WORKS',
    title: 'From the first appointment to the payment of the benefit.',
    devicesLabel: 'The journey seen by the insurer, on a computer, and by the member, on their phone',
    webTag: 'Insurer',
    appTag: 'Member',
    // One row per step: the laptop shows the insurer's side, the phone the insured member's
    // side (screens in journeyScreens, same order). TO CONFIRM BY CEO: `who` and `text`.
    steps: [
      { who: 'Healthcare professional', title: 'Identification of the member', text: 'Digital card or OmniCare+ card with a QR code.' },
      { who: 'OmniCare', title: 'Verification of cover', text: 'Rights and ceilings checked according to the contract.' },
      { who: 'Healthcare professional', title: 'Consultation and pre-authorisation request if needed', text: 'The healthcare professional sends the request online.' },
      { who: 'Insurer', title: 'Validation according to the contract rules', text: 'Direct approval or review, depending on your rules.' },
      { who: 'Healthcare professional', title: 'Invoice submission', text: 'The provider sends their invoice, paper-free.' },
      { who: 'OmniCare', title: 'Review and validation of the payment', text: 'Medical and administrative review before payment.' },
      { who: 'OmniCare', title: 'Payment and bank reconciliation', text: 'Payment order issued, then reconciled.' },
      { who: 'Insurer', title: 'Follow-up and reporting', text: 'Every step stays visible in your dashboards.' },
    ],
    // TO CONFIRM BY CEO: the whole out-of-network journey.
    outside: {
      title: 'And out of network?',
      lead: 'For out-of-network care, the member sends their own reimbursement request.',
      steps: [
        { title: 'Out-of-network care', text: 'The member sees the provider and pays for their care themselves.' },
        { title: 'Sending the request', text: 'They submit their request and supporting documents in the app.' },
        { title: 'File review', text: 'Verification of cover and supporting documents.' },
        { title: 'Reimbursement', text: 'Reimbursement according to the cover in the contract.' },
        { title: 'Follow-up', text: 'The member follows their file and receives a notification.' },
      ],
    },
  },
  trust: {
    eyebrow: 'SECURITY AND TRUST',
    title: 'Trust at the heart of our technology.',
    // TO CONFIRM BY CEO: the one-line explanation of each point.
    items: [
      // The first four show; the others open with “See all principles”.
      { icon: 'shield-check', title: 'Protection of personal data', text: 'Each piece of data is processed for a specific purpose.' },
      { icon: 'heart-pulse', title: 'Confidentiality of medical data', text: 'Medical information is reserved for authorised professionals.' },
      { icon: 'layers', title: 'Separation of medical and insurance spaces', text: 'The insurer sees what is needed to pay, not the medical record.' },
      { icon: 'history', title: 'Traceability of operations', text: 'Every action is recorded and can be traced.' },
      { icon: 'lock', title: 'Data encryption', text: 'Sensitive data is encrypted.' },
      { icon: 'key', title: 'Access management by profile', text: 'Each user sees only what their role allows.' },
      { icon: 'eye', title: 'Control of access to sensitive information', text: 'Access to sensitive information is limited and controlled.' },
    ] satisfies readonly { icon: InsurerIcon; title: string; text: string }[],
    link: { label: 'Our approach to security', href: '/en/securite/' },
    shown: 4,
    more: 'See all principles',
  },
  final: {
    title: 'Let us build the health insurance of tomorrow together.',
    lead: 'Find out how OmniCare can support the digital transformation of your insurance company.',
    secondary: { label: 'Contact our team', href: '/en/contact/' },
  },
};

export const insurerForm = {
  // Read by screen readers as the form's name; the section title is the final call to action.
  label: 'Demo request',
  lead: 'Tell us about your company in a few lines. Our team will get back to you to arrange a demo.',
  notice: 'Do not share any medical information in this form.',
  fields: {
    name: 'Full name',
    company: 'Insurance company',
    role: 'Job title',
    email: 'Work e-mail address',
    phone: 'Phone number',
    solution: 'Solution of interest',
    message: 'Message (optional)',
    consent: 'I agree that my information may be used to review my request.',
  },
  solutions: [
    ...products.map(({ id, name }) => ({ value: id, label: name })),
    { value: 'toutes', label: 'All three solutions' },
    { value: 'a-definir', label: 'I do not know yet' },
  ],
  choose: 'Choose',
  phoneHint: doctorJoin.phoneHint,
  privacy: 'Privacy policy',
  submit: 'Schedule a demo',
  pending,
  errors: { ...formErrors, phone: doctorJoin.errors.phone },
  unavailable: 'Online requests open soon. Write to us at support@omnicare.tn.',
};
