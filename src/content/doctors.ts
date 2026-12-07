import { formErrors } from './form-feedback';
import { homeClosing, journey } from './home';

export const doctorJoinHref = '/medecins/rejoindre/';
const pending = '[À confirmer]';

export const doctors = {
  title: 'Logiciel pour cabinet médical en Tunisie',
  description: "Agenda, demandes de rendez-vous, salle d'attente, consultation et ordonnances avec code QR : OmniCare simplifie le quotidien des médecins en Tunisie.",
  hero: {
    title: journey.features.doctorTitle,
    lead: "Agenda, demandes, salle d'attente, consultation et documents : votre quotidien au même endroit.",
    doors: [
      { label: journey.join, href: doctorJoinHref },
      { label: 'Voir une journée', href: '#journee' },
    ],
    facts: [
      { title: 'Vérifié', detail: 'par notre équipe' },
      { title: 'Web et mobile', detail: 'avec votre secrétaire' },
      { title: 'Ordonnances', detail: 'avec code QR de vérification' },
    ],
    imageAlt: "Un médecin souriant tient une tablette ; au fond, une secrétaire à l'accueil et des patients en salle d'attente.",
  },
  processTitle: 'Comment rejoindre',
  faqTitle: homeClosing.faq.title,
  faq: [
    { question: 'Combien ça coûte ?', answer: pending },
    {
      question: 'Qui peut rejoindre OmniCare ?',
      answer: "Les médecins inscrits à l'Ordre des médecins de Tunisie. Notre équipe vérifie chaque demande avant d'activer le compte.",
    },
    { question: 'Combien de temps prend la vérification ?', answer: pending },
    {
      question: 'Les données de mes patients sont-elles protégées ?',
      answer: 'Oui. Les dossiers médicaux sont chiffrés et chaque accès est enregistré. Un patient OmniCare partage son dossier avec vous par code QR, par code ou sur demande.',
    },
    { question: 'Puis-je travailler avec ma secrétaire ?', answer: 'Oui, avec les droits que vous choisissez.' },
    { question: 'Sur quels appareils ?', answer: "Sur ordinateur, depuis votre navigateur, et sur l'application mobile." },
  ],
};

export const doctorJoin = {
  title: "Demande d'inscription médecin",
  description: 'Médecin en Tunisie ? Demandez à rejoindre OmniCare. Notre équipe vérifie votre profil, puis vous recevez un e-mail pour créer votre mot de passe.',
  heading: journey.join,
  lead: 'Remplissez ce formulaire. Notre équipe vérifie votre profil avant toute activation.',
  nextSteps: 'Vérification → E-mail pour créer votre mot de passe → Configuration de votre cabinet',
  notice: 'Ne partagez aucune information médicale dans ce formulaire.',
  fields: {
    firstName: 'Prénom',
    lastName: 'Nom',
    phone: 'Téléphone',
    email: 'E-mail',
    specialty: 'Spécialité',
    registration: "Numéro d'inscription à l'Ordre",
    governorate: 'Gouvernorat',
    consent: "J'accepte que mes informations soient utilisées pour étudier ma demande.",
  },
  governorates: [
    'Ariana', 'Béja', 'Ben Arous', 'Bizerte', 'Gabès', 'Gafsa', 'Jendouba',
    'Kairouan', 'Kasserine', 'Kébili', 'Le Kef', 'Mahdia', 'La Manouba',
    'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sidi Bouzid', 'Siliana',
    'Sousse', 'Tataouine', 'Tozeur', 'Tunis', 'Zaghouan',
  ],
  phoneHint: '+216, 8 chiffres',
  privacy: 'Politique de confidentialité',
  pending,
  submit: 'Envoyer ma demande',
  errors: {
    ...formErrors,
    phone: 'Saisissez un numéro au format +216 suivi de 8 chiffres.',
  },
  unavailable: 'Les demandes en ligne ouvrent bientôt. Écrivez-nous à support@omnicare.tn.',
};

export const doctorThanks = {
  title: 'Demande reçue',
  description: "Merci. Notre équipe étudie votre demande et vous écrit par e-mail dès qu'elle est validée.",
  homeLink: "Retour à l'accueil",
};
