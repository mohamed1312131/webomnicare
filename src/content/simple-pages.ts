import { home } from './home';
import { navigation } from './navigation';

const pending = '[À confirmer]';
const contactLabel = 'Contactez-nous';

export const help = {
  title: 'Aide et questions fréquentes',
  description: "Trouvez des réponses à vos questions sur OmniCare, que vous soyez patient ou médecin, et découvrez comment contacter notre équipe.",
  heading: 'Comment pouvons-nous vous aider ?',
  patients: 'Patients',
  doctors: 'Médecins',
  contactPrompt: 'Une autre question ?',
  contactLabel,
};

export const contact = {
  title: 'Contacter OmniCare',
  description: "Contactez l'équipe OmniCare pour une question sur l'application, votre dossier médical ou votre demande d'inscription médecin.",
  heading: contactLabel,
  fields: {
    name: 'Nom',
    email: 'E-mail',
    subject: 'Sujet',
    message: 'Message',
    consent: "J'accepte que mes informations soient utilisées pour répondre à mon message.",
  },
  subjects: [
    { value: 'patient', label: 'Patient' },
    { value: 'doctor', label: 'Médecin' },
    { value: 'other', label: 'Autre' },
  ],
  privacy: 'Politique de confidentialité',
  notice: 'Ne partagez aucune information médicale.',
  submit: 'Envoyer',
  pending,
  unavailable: 'Le formulaire ouvre bientôt. Écrivez-nous à support@omnicare.tn.',
};

// « À propos » page (CEO brief, French launch version). Rows link only to pages that describe the
// product; `inDevelopment` shows the label « En développement » beside the name.
export const about = {
  title: "À propos d'OmniCare | Santé numérique en Tunisie",
  description: "Découvrez la mission d'OmniCare en Tunisie, ainsi que nos solutions pour les familles, les professionnels de santé, les assureurs et les entreprises.",
  hero: {
    eyebrow: "À propos d'OmniCare",
    title: 'Simplifier le parcours de santé en Tunisie',
    lead: "Chez OmniCare, nous voulons aider chaque famille à organiser ses rendez-vous, à retrouver ses documents médicaux et à comprendre ce que couvre son assurance.",
    link: { label: 'Découvrir notre histoire', href: '#histoire' },
  },
  story: {
    title: 'Pourquoi nous avons créé OmniCare',
    scene: "La veille d'une consultation, vous cherchez un résultat d'analyse. Après le rendez-vous, vous devez retrouver l'ordonnance et vérifier les justificatifs demandés par votre assurance. Pour une famille qui accompagne aussi un enfant ou un parent, ces démarches se multiplient.",
    text: "C'est de ce constat qu'est né OmniCare. Notre objectif est de réunir ces étapes dans un même espace, pour que chacun sache où trouver le bon document et quelle démarche effectuer ensuite.",
  },
  solutions: {
    title: 'Une même consultation, plusieurs besoins',
    lead: "Le patient veut retrouver son ordonnance. Le pharmacien doit pouvoir la consulter au moment de la délivrance. Si le contrat le prévoit, l'assuré souhaite aussi suivre son remboursement. Voici les outils que nous développons pour accompagner chacun à son étape.",
    inDevelopment: 'En développement',
    // TO CONFIRM BY CEO before release: which modules are still being built (`inDevelopment`).
    products: [
      {
        name: 'OmniCare',
        text: 'Pour les patients et leurs familles, un espace pour organiser les rendez-vous et retrouver les documents du passeport médical.',
        inDevelopment: false,
        links: [{ label: 'Patients', href: '/patients/' }],
      },
      {
        name: 'OmniCare Pro',
        text: "Pour les médecins, les pharmacies, les laboratoires, les centres d'imagerie et les cliniques, un portail adapté à chaque métier.",
        inDevelopment: false,
        links: [{ label: 'Médecins', href: '/medecins/' }, { label: 'Partenaires', href: '/partenaires/' }],
      },
      {
        name: 'OmniCare+',
        text: "Pour les assurés, un espace dans l'application pour consulter leurs garanties et suivre leurs remboursements selon leur contrat.",
        inDevelopment: false,
        links: [{ label: 'Assureurs', href: '/assureurs/#omnicare-plus' }],
      },
      {
        name: 'OmniCare TPA',
        text: 'Pour les assureurs, des outils de gestion déléguée pour suivre les demandes de prise en charge et les règlements.',
        inDevelopment: false,
        links: [{ label: 'Assureurs', href: '/assureurs/#tpa' }],
      },
      {
        name: 'OmniCare 360',
        text: 'Pour les entreprises et les services RH, des indicateurs collectifs pour orienter les actions de prévention, sans accès aux dossiers médicaux individuels.',
        inDevelopment: false,
        links: [{ label: 'Assureurs', href: '/assureurs/#omnicare-360' }],
      },
    ],
    note: "Le déploiement est progressif. Les services proposés dépendent des professionnels participants et, pour les prestations d'assurance, des contrats concernés.",
  },
  commitments: {
    title: 'Nos engagements',
    items: [
      { title: 'Des démarches compréhensibles', text: "Nous voulons que chacun puisse savoir ce qui a été fait, ce qui reste à faire et à qui s'adresser." },
      { title: 'Des accès limités au nécessaire', text: 'Notre principe est de limiter les informations accessibles à chaque intervenant à ce dont il a besoin pour sa mission.' },
      { title: 'Une place pour chacun', text: 'Nous pensons aussi aux personnes qui utilisent peu le numérique, notamment en prévoyant une carte physique pour les assurés concernés.' },
    ],
    // Shown only once the policy is published: today /confidentialite/ is still the lawyer's draft.
    privacy: { label: 'Consulter notre politique de confidentialité', href: '/confidentialite/', published: false },
  },
  closing: {
    title: 'Parlons de vos besoins',
    text: 'Vous avez une question ou un projet de collaboration avec OmniCare ?',
    cta: { label: 'Nous contacter', href: '/contact/' },
  },
};

export const verify = {
  title: 'Vérifier une ordonnance',
  description: "Vérifiez l'authenticité d'un document OmniCare, le nom du médecin et si le document est valide ou annulé.",
  heading: 'Vérifier un document OmniCare',
  lead: "Ce service vérifie qu'un document OmniCare est authentique. Il affiche uniquement le nom du médecin et si le document est valide ou annulé. Aucune donnée de santé n'est affichée.",
  code: 'Code de vérification',
  submit: 'Vérifier',
  pending,
  unavailable: 'La vérification en ligne ouvre bientôt.',
};

export const app = {
  title: "L'application OmniCare arrive bientôt",
  heading: "L'application OmniCare arrive bientôt",
  description: "L'application OmniCare arrive bientôt. Bientôt sur l'App Store et Google Play.",
  lead: navigation.footer.tagline,
  stores: ['App Store', 'Google Play'],
  doctors: home.hero.audiences[1].label,
  home: "Retour à l'accueil",
};
