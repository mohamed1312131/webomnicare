// English draft translation of ../simple-pages.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import { home } from './home';
import { navigation } from './navigation';

const pending = '[À confirmer]';
const contactLabel = 'Contact us';

export const help = {
  title: 'Help and frequently asked questions',
  description: 'Find answers to your questions about OmniCare, whether you are a patient or a doctor, and see how to contact our team.',
  heading: 'How can we help you?',
  patients: 'Patients',
  doctors: 'Doctors',
  contactPrompt: 'Another question?',
  contactLabel,
};

export const contact = {
  title: 'Contact OmniCare',
  description: 'Contact the OmniCare team with a question about the app, your medical record or your doctor registration request.',
  heading: contactLabel,
  fields: {
    name: 'Name',
    email: 'E-mail',
    subject: 'Subject',
    message: 'Message',
    consent: 'I agree that my information may be used to reply to my message.',
  },
  subjects: [
    { value: 'patient', label: 'Patient' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'other', label: 'Other' },
  ],
  privacy: 'Privacy policy',
  notice: 'Do not share any medical information.',
  submit: 'Send',
  pending,
  unavailable: 'The form opens soon. Write to us at support@omnicare.tn.',
};

// « À propos » page (CEO brief, French launch version). Rows link only to pages that describe the
// product; `inDevelopment` shows the label « En développement » beside the name.
export const about = {
  title: 'About OmniCare | Digital health in Tunisia',
  description: 'Discover OmniCare’s mission in Tunisia, and our solutions for families, healthcare professionals, insurers and companies.',
  hero: {
    eyebrow: 'About OmniCare',
    title: 'Simplifying the healthcare journey in Tunisia',
    lead: 'At OmniCare, we want to help every family organise their appointments, find their medical documents and understand what their insurance covers.',
    link: { label: 'Discover our story', href: '#histoire' },
  },
  story: {
    title: 'Why we created OmniCare',
    scene: 'The day before a consultation, you look for a test result. After the appointment, you have to find the prescription and check the supporting documents your insurance asks for. For a family that also looks after a child or a parent, these tasks multiply.',
    text: 'OmniCare was born from this observation. Our goal is to bring these steps together in one place, so that everyone knows where to find the right document and what to do next.',
  },
  solutions: {
    title: 'One consultation, several needs',
    lead: 'The patient wants to find their prescription. The pharmacist must be able to view it at the time of dispensing. If the contract provides for it, the insured member also wants to follow their reimbursement. Here are the tools we are developing to support each person at their step.',
    inDevelopment: 'In development',
    // TO CONFIRM BY CEO before release: which modules are still being built (`inDevelopment`).
    products: [
      {
        name: 'OmniCare',
        text: 'For patients and their families, a space to organise appointments and find the documents of the medical passport.',
        inDevelopment: false,
        links: [{ label: 'Patients', href: '/en/patients/' }],
      },
      {
        name: 'OmniCare Pro',
        text: 'For doctors, pharmacies, laboratories, imaging centres and clinics, a portal suited to each profession.',
        inDevelopment: false,
        links: [{ label: 'Doctors', href: '/en/medecins/' }, { label: 'Partners', href: '/en/partenaires/' }],
      },
      {
        name: 'OmniCare+',
        text: 'For insured members, a space in the app to view their cover and follow their reimbursements, depending on their contract.',
        inDevelopment: false,
        links: [{ label: 'Insurers', href: '/en/assureurs/#omnicare-plus' }],
      },
      {
        name: 'OmniCare TPA',
        text: 'For insurers, third-party administration tools to follow pre-authorisation requests and payments.',
        inDevelopment: false,
        links: [{ label: 'Insurers', href: '/en/assureurs/#tpa' }],
      },
      {
        name: 'OmniCare 360',
        text: 'For companies and HR teams, aggregated indicators to guide prevention actions, with no access to individual medical records.',
        inDevelopment: false,
        links: [{ label: 'Insurers', href: '/en/assureurs/#omnicare-360' }],
      },
    ],
    note: 'The rollout is gradual. The services offered depend on the participating professionals and, for insurance benefits, on the contracts concerned.',
  },
  commitments: {
    title: 'Our commitments',
    items: [
      { title: 'Steps you can understand', text: 'We want everyone to know what has been done, what remains to be done and who to ask.' },
      { title: 'Access limited to what is needed', text: 'Our principle is to limit the information each person can access to what they need for their task.' },
      { title: 'A place for everyone', text: 'We also think of people who use digital tools little, notably by planning a physical card for the insured members concerned.' },
    ],
    // Shown only once the policy is published: today /confidentialite/ is still the lawyer's draft.
    privacy: { label: 'Read our privacy policy', href: '/en/confidentialite/', published: false },
  },
  closing: {
    title: 'Let’s talk about your needs',
    text: 'Do you have a question or a collaboration project with OmniCare?',
    cta: { label: 'Contact us', href: '/en/contact/' },
  },
};

export const verify = {
  title: 'Verify a prescription',
  description: 'Check the authenticity of an OmniCare document, the doctor’s name and whether the document is valid or cancelled.',
  heading: 'Verify an OmniCare document',
  lead: 'This service checks that an OmniCare document is authentic. It only shows the doctor’s name and whether the document is valid or cancelled. No health data is shown.',
  code: 'Verification code',
  submit: 'Verify',
  pending,
  unavailable: 'Online verification opens soon.',
};

export const app = {
  title: 'The OmniCare app is coming soon',
  heading: 'The OmniCare app is coming soon',
  description: 'The OmniCare app is coming soon. Soon on the App Store and Google Play.',
  lead: navigation.footer.tagline,
  stores: ['App Store', 'Google Play'],
  doctors: home.hero.audiences[1].label,
  home: 'Back to home',
};
