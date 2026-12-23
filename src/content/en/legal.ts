// English draft translation of ../legal.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { site } from './site';

const placeholder = '[À compléter par le juriste]';
const pending = '[À confirmer]';
export const legalNotice = 'Document under legal review.';

const sections = (titles: readonly string[]) => titles.map((title) => ({ title, text: placeholder }));

interface LegalPage {
  slug: string;
  title: string;
  heading: string;
  description: string;
  sections?: readonly { title: string; text: string }[];
  lead?: string;
}

export const legalPages: readonly LegalPage[] = [
  {
    slug: 'confidentialite',
    title: 'Privacy policy',
    heading: 'Privacy policy',
    description: 'The OmniCare privacy policy for patients and doctors. Document under legal review.',
    sections: sections([
      'Data controller', 'Data collected', 'Purposes', 'Legal basis and consent',
      'Recipients', 'Retention period', 'Security', 'Your rights (Organic Law No. 2004-63)', 'Contact',
    ]),
  },
  {
    slug: 'conditions',
    title: 'Terms of use — patients',
    heading: 'Terms of use — patients',
    description: 'The terms of use of the OmniCare app and website for patients. Document under legal review.',
    sections: sections([
      'Purpose', 'Account', 'Services', 'Responsibilities', 'Personal data',
      'Termination and account deletion', 'Governing law',
    ]),
  },
  {
    slug: 'conditions-professionnels',
    title: 'Terms of use — healthcare professionals',
    heading: 'Terms of use — healthcare professionals',
    description: 'OmniCare terms of use for healthcare professionals. Document under legal review.',
    sections: sections([
      'Purpose', 'Registration and verification', 'Services', 'Professional’s obligations',
      'Patient data', 'Fees', 'Termination', 'Governing law',
    ]),
  },
  {
    slug: 'mentions-legales',
    title: 'Legal notice',
    heading: 'Legal notice',
    description: 'The legal notice of the OmniCare website: publisher and host. Document under legal review.',
    sections: [
      { title: 'Publisher', text: pending },
      { title: 'Host', text: pending },
      { title: 'Contact', text: site.email },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookies',
    heading: 'Cookies',
    description: 'This site uses no audience-measurement or advertising cookies. Document under legal review.',
    lead: 'This site uses no audience-measurement or advertising cookies. Only elements strictly necessary for it to work may be used. If this changes, we will ask for your consent.',
  },
];
