// English draft translation of ../securite.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { journey, type HomeStatus } from './home';

interface PromiseCopy {
  title: string;
  text: string;
  status: HomeStatus;
}

export const securite = {
  title: 'Security and privacy of your health data',
  description: 'Encrypted medical record, access only with your consent, consultation history: how OmniCare protects your health data.',
  hero: {
    title: 'Your record belongs to you',
    lead: 'Here, in plain words, is how we protect your health data.',
    doors: [{ label: journey.download, href: '/en/app/' }],
  },
  promises: [
    {
      title: 'Encrypted, with a unique key',
      text: 'Your medical record is encrypted with a key that is yours alone.',
      status: 'disponible',
    },
    {
      title: 'Nothing without your consent',
      text: 'A doctor only accesses it with your consent: QR code, code or accepted request.',
      status: 'disponible',
    },
    {
      title: 'Access that closes',
      text: 'The doctor’s access closes at the end of the consultation.',
      status: 'disponible',
    },
    {
      title: 'You choose what you share',
      text: 'Share section by section, and hide a consultation or a document.',
      status: 'disponible',
    },
    {
      title: 'You see who has viewed it',
      text: 'Current access, history of views of your record and a “Report” button.',
      status: 'bientot',
    },
    {
      title: 'No downloads',
      text: 'The doctor views your record without being able to download your files.',
      status: 'disponible',
    },
    {
      title: 'Your family too',
      text: 'Each loved one has their own record, separate from yours.',
      status: 'disponible',
    },
    {
      title: 'Your account under control',
      text: 'Your devices, your sign-in history, and account deletion with 30 days to change your mind.',
      status: 'disponible',
    },
  ] satisfies readonly PromiseCopy[],
  doctors: {
    title: 'For doctors',
    text: 'Every doctor account is verified by our team before activation. No more than two devices signed in at the same time.',
  },
  // TEXT TO BE VALIDATED BY A LAWYER
  rights: {
    title: 'Your rights',
    text: 'You can request access to your data or its correction by writing to support@omnicare.tn. Your personal data is protected by Organic Law No. 2004-63.',
  },
  report: {
    title: 'Report a security issue',
    text: 'Spotted a vulnerability? Write to us at support@omnicare.tn.',
  },
};
