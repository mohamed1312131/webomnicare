export const pendingHref = '[À confirmer]';
export const accountDeletionLink = { label: 'Supprimer mon compte', href: pendingHref } as const;

export const navigation = {
  // The site has no separate home page: the logo and « Retour à l'accueil » open the patient page.
  home: '/patients/',
  announcement: {
    enabled: false,
    text: 'OmniCare arrive en Tunisie.',
    linkLabel: 'Médecins : demandez votre accès',
    href: '/medecins/rejoindre/',
  },
  labels: {
    logo: 'OmniCare, accueil',
    primary: 'Navigation principale',
    footer: 'Pied de page',
    menu: 'Menu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skip: 'Aller au contenu',
    audience: 'Choisir votre profil',
  },
  main: [
    { label: 'Patients', href: '/patients/' },
    { label: 'Médecins', href: '/medecins/' },
    { label: 'Partenaires', href: '/partenaires/' },
    { label: 'Assureurs', href: '/assureurs/' },
    { label: 'À propos', href: '/a-propos/' },
  ],
  // The language menu (header, mobile menu and footer). Each language is named in its own
  // language; `live: false` shows it with « Bientôt » until its pages exist.
  languages: {
    label: 'Langue',
    menu: 'Choisir la langue',
    items: [
      { lang: 'fr', dir: 'ltr', short: 'FR', label: 'Français', live: true },
      { lang: 'en', dir: 'ltr', short: 'EN', label: 'English', live: true },
      { lang: 'ar', dir: 'rtl', short: 'ع', label: 'العربية', live: false },
    ],
  },
  // `short`: the header button's label, which has the wordmark's size and a fixed width.
  download: { label: "Télécharger l'application", short: "Télécharger l'app", href: '/app/' },
  join: { label: 'Rejoindre OmniCare', href: '/medecins/rejoindre/' },
  partner: { label: 'Devenir partenaire', href: '/partenaires/#collaboration' },
  insurer: { label: 'Demander une démonstration', short: 'Demander une démo', href: '/assureurs/#demonstration' },
  // The capsule header: the selected profile decides the main button (download or join).
  audiences: [
    { key: 'patient', label: 'Patient', href: '/patients/' },
    { key: 'doctor', label: 'Médecin', href: '/medecins/' },
    { key: 'partner', label: 'Partenaire', href: '/partenaires/' },
    { key: 'insurer', label: 'Assureur', href: '/assureurs/' },
  ],
  footer: {
    tagline: 'La santé de toute la famille, simplement.',
    stores: "Bientôt sur l'App Store et Google Play",
    copyright: '© 2026 OmniCare',
    columns: [
      {
        title: 'Patients',
        links: [
          { label: 'Comment ça marche', href: '/patients/#comment-ca-marche' },
          { label: 'Fonctionnalités', href: '/patients/#fonctionnalites' },
          { label: 'Ma Santé', href: '/patients/#ma-sante' },
        ],
      },
      {
        title: 'Médecins',
        links: [
          { label: 'Pourquoi OmniCare', href: '/medecins/' },
          { label: 'Rejoindre OmniCare', href: '/medecins/rejoindre/' },
        ],
      },
      {
        title: 'OmniCare',
        links: [
          { label: 'À propos', href: '/a-propos/' },
          { label: 'Partenaires', href: '/partenaires/' },
          { label: 'Assureurs', href: '/assureurs/' },
          { label: 'Sécurité', href: '/securite/' },
          { label: 'Aide', href: '/aide/' },
          { label: 'Contact', href: '/contact/' },
        ],
      },
      {
        title: 'Légal',
        links: [
          { label: 'Confidentialité', href: '/confidentialite/' },
          { label: 'Conditions patients', href: '/conditions/' },
          { label: 'Conditions professionnels', href: '/conditions-professionnels/' },
          { label: 'Mentions légales', href: '/mentions-legales/' },
          { label: 'Cookies', href: '/cookies/' },
          accountDeletionLink,
        ],
      },
    ],
  },
} as const;

