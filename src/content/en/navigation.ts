// English draft translation of ../navigation.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
export const pendingHref = '[À confirmer]';
export const accountDeletionLink = { label: 'Delete my account', href: pendingHref } as const;

export const navigation = {
  // The site has no separate home page: the logo and « Retour à l'accueil » open the patient page.
  home: '/en/patients/',
  announcement: {
    enabled: false,
    text: 'OmniCare is coming to Tunisia.',
    linkLabel: 'Doctors: request your access',
    href: '/en/medecins/rejoindre/',
  },
  labels: {
    logo: 'OmniCare, home',
    primary: 'Main navigation',
    footer: 'Footer',
    menu: 'Menu',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    skip: 'Skip to content',
    audience: 'Choose your profile',
  },
  main: [
    { label: 'Patients', href: '/en/patients/' },
    { label: 'Doctors', href: '/en/medecins/' },
    { label: 'Partners', href: '/en/partenaires/' },
    { label: 'Insurers', href: '/en/assureurs/' },
    { label: 'About', href: '/en/a-propos/' },
  ],
  // The language menu (header, mobile menu and footer). Each language is named in its own
  // language; `live: false` shows it with « Bientôt » until its pages exist.
  languages: {
    label: 'Language',
    menu: 'Choose a language',
    items: [
      { lang: 'fr', dir: 'ltr', short: 'FR', label: 'Français', live: true },
      { lang: 'en', dir: 'ltr', short: 'EN', label: 'English', live: true },
      { lang: 'ar', dir: 'rtl', short: 'ع', label: 'العربية', live: false },
    ],
  },
  // `short`: the header button's label, which has the wordmark's size and a fixed width.
  download: { label: 'Download the app', short: 'Get the app', href: '/en/app/' },
  join: { label: 'Join OmniCare', href: '/en/medecins/rejoindre/' },
  partner: { label: 'Become a partner', href: '/en/partenaires/#collaboration' },
  insurer: { label: 'Request a demo', short: 'Request a demo', href: '/en/assureurs/#demonstration' },
  // The capsule header: the selected profile decides the main button (download or join).
  audiences: [
    { key: 'patient', label: 'Patient', href: '/en/patients/' },
    { key: 'doctor', label: 'Doctor', href: '/en/medecins/' },
    { key: 'partner', label: 'Partner', href: '/en/partenaires/' },
    { key: 'insurer', label: 'Insurer', href: '/en/assureurs/' },
  ],
  footer: {
    tagline: 'Your whole family’s health, made simple.',
    stores: 'Coming soon on the App Store and Google Play',
    copyright: '© 2026 OmniCare',
    columns: [
      {
        title: 'Patients',
        links: [
          { label: 'How it works', href: '/en/patients/#comment-ca-marche' },
          { label: 'Features', href: '/en/patients/#fonctionnalites' },
          { label: 'Ma Santé', href: '/en/patients/#ma-sante' },
        ],
      },
      {
        title: 'Doctors',
        links: [
          { label: 'Why OmniCare', href: '/en/medecins/' },
          { label: 'Join OmniCare', href: '/en/medecins/rejoindre/' },
        ],
      },
      {
        title: 'OmniCare',
        links: [
          { label: 'About', href: '/en/a-propos/' },
          { label: 'Partners', href: '/en/partenaires/' },
          { label: 'Insurers', href: '/en/assureurs/' },
          { label: 'Security', href: '/en/securite/' },
          { label: 'Help', href: '/en/aide/' },
          { label: 'Contact', href: '/en/contact/' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy', href: '/en/confidentialite/' },
          { label: 'Patient terms', href: '/en/conditions/' },
          { label: 'Professional terms', href: '/en/conditions-professionnels/' },
          { label: 'Legal notice', href: '/en/mentions-legales/' },
          { label: 'Cookies', href: '/en/cookies/' },
          accountDeletionLink,
        ],
      },
    ],
  },
} as const;

