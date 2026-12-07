import { home } from './home';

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

export const about = {
  title: "À propos d'OmniCare",
  heading: 'Notre mission',
  // TO CONFIRM BY CTO
  lead: 'Rendre le suivi de santé simple et sûr pour chaque famille en Tunisie.',
  description: "OmniCare s'adresse aux patients et aux médecins en Tunisie. Le site est en français. L'arabe et l'anglais viendront plus tard.",
  team: { title: 'Équipe', status: 'masque' },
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
  lead: "Bientôt sur l'App Store et Google Play.",
  doctors: home.hero.audiences[1].label,
  home: "Retour à l'accueil",
};
