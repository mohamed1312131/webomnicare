import { formErrors } from './form-feedback';
import { homeClosing, journey, type HomeStatus } from './home';
import type { DoctorScreenKey } from './screens';

export const doctorJoinHref = '/medecins/rejoindre/';
const pending = '[À confirmer]';

// « Une journée avec OmniCare »: each row shows the computer and the phone at that moment
// (captures in shots.ts, by `screen`; the drawing of the same key is the fallback).
export interface DoctorDayRow {
  time: string;
  title: string;
  text: string;
  screen: DoctorScreenKey;
  status: HomeStatus;
}

const day: readonly DoctorDayRow[] = [
  {
    time: '08:00',
    title: 'Votre journée en un coup d’œil',
    screen: 'today',
    text: 'Les rendez-vous du jour, la salle d’attente et les demandes à traiter, dès l’ouverture.',
    status: 'disponible',
  },
  {
    time: '08:30',
    title: 'Votre secrétaire prépare la journée',
    screen: 'secretary',
    text: 'Elle gère l’agenda et l’accueil avec les droits que vous choisissez. Jamais le dossier médical.',
    status: 'disponible',
  },
  {
    time: '09:00',
    title: 'Les patients arrivent',
    screen: 'waiting',
    text: 'Vous voyez qui est arrivé, depuis quand, et qui passe ensuite.',
    status: 'disponible',
  },
  {
    time: '10:00',
    title: 'Le dossier, avec l’accord du patient',
    screen: 'record',
    text: 'Vous demandez l’accès. Le patient l’accepte depuis son application, pour un temps limité.',
    status: 'disponible',
  },
  {
    time: '10:15',
    title: 'La consultation, étape par étape',
    screen: 'consultation',
    text: 'Motif, examen, diagnostic, traitement, examens et suivi. Tout s’enregistre pendant la saisie.',
    status: 'disponible',
  },
  {
    time: '10:30',
    title: 'L’ordonnance est signée',
    screen: 'prescription',
    text: 'À la fin, l’ordonnance est signée, avec un code QR. Le patient la retrouve dans son application.',
    status: 'disponible',
  },
  {
    time: '14:00',
    title: 'Un imprévu ?',
    screen: 'delay',
    text: 'Bloquez un créneau ou une journée, ou ouvrez un jour en plus. Votre agenda suit.',
    status: 'disponible',
  },
  {
    time: '16:00',
    title: 'Les demandes arrivent',
    screen: 'requests',
    text: 'Acceptez, proposez un autre créneau ou refusez. Sans réponse à temps, la demande expire.',
    status: 'disponible',
  },
];

// Feature sections of /medecins/. Each one says what the doctor really gets today; `bientot`
// marks what is designed but not open yet. `device` = where the capture comes from.
export interface DoctorFeature {
  id: string;
  title: string;
  text: string;
  bullets: readonly string[];
  device: 'web' | 'app';
  status: HomeStatus;
}

const features: readonly DoctorFeature[] = [
  {
    id: 'agenda',
    title: 'Votre agenda, toujours à jour',
    text: 'Vos rendez-vous par jour, par semaine ou par mois, dans chacun de vos cabinets.',
    bullets: [
      'Trois vues : Jour, Semaine et Mois',
      'Un nouveau rendez-vous en trois étapes : le patient, le cabinet, un créneau libre',
      'Le patient n’existe pas encore ? Vous créez sa fiche sans quitter l’agenda',
      'Une recherche dans l’agenda, des filtres et des raccourcis clavier',
      'Un congé ou un créneau à bloquer : ajoutez une exception',
      'Un jour de travail en plus : ajoutez une ouverture exceptionnelle',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'horaires',
    title: 'Vos horaires, vos règles',
    text: 'Vous réglez votre semaine type une fois. Les patients ne voient ensuite que vos créneaux libres.',
    bullets: [
      'Vos heures de travail jour par jour, avec vos pauses',
      'La durée des créneaux : 15, 20, 30, 45 ou 60 minutes',
      'Un lundi bien réglé se copie sur les autres jours ouvrés',
      'Changer vos horaires ne déplace pas les rendez-vous déjà pris',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'demandes',
    title: 'Les demandes de rendez-vous',
    text: 'Les patients demandent un rendez-vous depuis leur application. Vous décidez.',
    bullets: [
      'Accepter : le rendez-vous s’ajoute à votre agenda',
      'Proposer un autre créneau : le patient choisit',
      'Refuser, en donnant un motif',
      'Chaque demande a une heure limite : sans réponse, elle expire',
      'Quatre listes : à traiter, en attente du patient, confirmées, annulées ou expirées',
      'Sur ordinateur comme sur mobile',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'salle-attente',
    title: 'La salle d’attente, en direct',
    text: 'Vous voyez qui est arrivé, depuis quand, et qui passe ensuite.',
    bullets: [
      'Marquer un patient arrivé, le faire entrer, le rappeler ou le marquer absent',
      'Un patient sans rendez-vous s’ajoute en quelques secondes',
      'Trois vues : en file, en tableau ou en frise du jour',
      'L’attente moyenne et le retard sur le planning, calculés pour vous',
      'Un mode discret masque les noms quand votre écran est visible',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'consultation',
    title: 'Une consultation, étape par étape',
    text: 'Une seule page pour tout noter, de la raison de la visite au suivi.',
    bullets: [
      'Motif, histoire de la maladie, examen clinique et diagnostic, provisoire ou confirmé',
      'Le traitement : recherche par nom de médicament ou par DCI, vos favoris, vos ordonnances types',
      'Les examens : analyses choisies dans une liste officielle, imagerie, orientation',
      'Le suivi : aucun, si besoin, ou un contrôle à une date, avec son créneau réservé',
      'Tout s’enregistre pendant la saisie',
      'À côté de la saisie, le dossier que le patient partage avec vous',
      'La prescription reste votre décision : OmniCare ne vérifie pas automatiquement les allergies ni les interactions',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'documents',
    title: 'Des documents signés, à votre en-tête',
    text: 'À la fin de la consultation, l’ordonnance et les documents sont signés. Ils ne peuvent plus être modifiés.',
    bullets: [
      'Six documents : ordonnance, demande d’analyses, demande de radiologie, certificat médical, arrêt de travail, rapport médical',
      'Prêts dès le premier jour : le modèle OmniCare est rempli avec vos informations',
      'Vous préférez votre papier à en-tête ? Ajoutez-le, document par document',
      'Chaque document se télécharge en PDF',
      'Un code QR permet de vérifier le document : valide ou non, médecin et date, sans aucune information médicale',
      'Le patient OmniCare retrouve ses documents dans son application',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'dossier',
    title: 'Le dossier, avec l’accord du patient',
    text: 'Le dossier médical appartient au patient. Vous le lisez quand il vous y autorise.',
    bullets: [
      'Vous demandez l’accès ; le patient l’accepte depuis son application',
      'L’accès est limité dans le temps',
      'Le patient choisit les parties de son dossier qu’il partage',
      'Chaque ouverture est enregistrée, et le patient la voit',
      'Sans accès, vous pouvez quand même terminer la consultation, sans dossier',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'patients',
    title: 'Tous vos patients, au même endroit',
    text: 'Ceux qui utilisent OmniCare, et ceux qui ne l’utilisent pas encore.',
    bullets: [
      'Une recherche par nom ou par téléphone',
      'Patient OmniCare : il gère lui-même ses coordonnées et son dossier',
      'Patient externe : vous créez sa fiche, et OmniCare signale les doublons',
      'Pour un patient externe, vous tenez son dossier et vous y ajoutez ses documents',
      'Une fiche par patient : résumé, historique et documents',
      'Un rendez-vous se planifie depuis la fiche',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'secretaire',
    title: 'Votre secrétaire, avec ses droits',
    text: 'Vous l’invitez par e-mail et vous choisissez ce qu’elle peut faire, cabinet par cabinet.',
    bullets: [
      'Agenda : voir, créer, déplacer et annuler des rendez-vous',
      'Accueil : gérer la salle d’attente et les demandes de rendez-vous',
      'Patients : coordonnées et gestion administrative',
      'Horaires, fermetures et tarifs, si vous le décidez',
      'Jamais la consultation, ni le dossier médical',
      'Vous suspendez, réactivez ou arrêtez son accès à tout moment',
      'Elle travaille sur ordinateur, avec son propre compte',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'profil',
    title: 'Votre profil public',
    text: 'C’est ce que les patients voient quand ils cherchent un médecin dans l’application.',
    bullets: [
      'Photo, spécialité, présentation, langues parlées, formation et certifications',
      'Vos motifs de consultation',
      'Vos modes de consultation : au cabinet, en visite à domicile',
      'Un tarif de consultation, en dinars',
      'Un ou plusieurs cabinets : adresse, téléphone, accessibilité, consignes pour les patients, photos',
    ],
    device: 'web',
    status: 'disponible',
  },
  {
    id: 'mobile',
    title: 'OmniCare dans votre poche',
    text: 'L’application mobile vous suit entre deux consultations.',
    bullets: [
      'L’accueil du jour : vos rendez-vous et ce qui vous attend',
      'Votre agenda, par mois ou par jour',
      'Les demandes de rendez-vous : accepter, proposer un autre créneau ou refuser',
      'Démarrer ou annuler un rendez-vous',
      'Vos notifications',
      'Le reste du tableau de bord se trouve sur ordinateur',
    ],
    device: 'app',
    status: 'disponible',
  },
  {
    id: 'retard',
    title: 'Prévenir vos patients d’un retard',
    text: 'En retard ? Vous le dites une fois, depuis votre téléphone.',
    bullets: [
      'Vous indiquez le retard estimé',
      'Vous voyez les rendez-vous concernés et leur nouvelle heure',
      'Vos patients du jour sont prévenus',
    ],
    device: 'app',
    status: 'bientot',
  },
  {
    id: 'urgences',
    title: 'Les demandes urgentes',
    text: 'Un patient près de vous cherche un médecin rapidement. Vous choisissez d’accepter ou non.',
    bullets: [
      'Vous décidez si vous recevez ces demandes',
      'Accepter maintenant, accepter pour plus tard, ou ignorer, sans conséquence',
      'Le patient choisit parmi les médecins qui acceptent',
    ],
    device: 'app',
    status: 'bientot',
  },
];

export interface DoctorQuestion {
  question: string;
  answer: string;
  status: HomeStatus;
}

// Written from what the dashboard and the mobile app do today. `masque` = waits for a decision.
const faq: readonly DoctorQuestion[] = [
  { question: 'Combien ça coûte ?', answer: pending, status: 'masque' },
  {
    question: 'Qui peut rejoindre OmniCare ?',
    answer: "Les médecins inscrits à l'Ordre des médecins de Tunisie. Notre équipe vérifie chaque demande avant d'activer le compte.",
    status: 'disponible',
  },
  {
    question: 'Comment rejoindre OmniCare ?',
    answer: 'Remplissez le formulaire « Rejoindre OmniCare ». Notre équipe vérifie votre profil, puis vous recevez un e-mail pour créer votre mot de passe. Il vous reste à régler votre cabinet et vos horaires.',
    status: 'disponible',
  },
  { question: 'Combien de temps prend la vérification ?', answer: pending, status: 'masque' },
  {
    question: 'Sur quels appareils ?',
    answer: "Sur ordinateur, depuis votre navigateur : tout le tableau de bord. Sur l'application mobile : votre journée, votre agenda et les demandes de rendez-vous.",
    status: 'disponible',
  },
  {
    question: 'Puis-je travailler avec ma secrétaire ?',
    answer: "Oui. Vous l'invitez par e-mail et vous choisissez ses droits : agenda, salle d'attente, demandes, coordonnées des patients, horaires. Vous pouvez suspendre ou arrêter son accès à tout moment.",
    status: 'disponible',
  },
  {
    question: 'Ma secrétaire voit-elle les dossiers médicaux ?',
    answer: 'Non. Une secrétaire ne voit jamais la consultation ni le dossier médical, quels que soient ses droits.',
    status: 'disponible',
  },
  {
    question: "Comment voir le dossier d'un patient ?",
    answer: "Vous demandez l'accès depuis la fiche du patient. Il l'accepte depuis son application, pour un temps limité, et choisit ce qu'il partage. Chaque ouverture est enregistrée et le patient la voit.",
    status: 'disponible',
  },
  {
    question: "Et si le patient refuse ou n'a pas son téléphone ?",
    answer: "Vous pouvez mener la consultation et la terminer sans dossier. L'ordonnance et les documents sont créés de la même façon.",
    status: 'disponible',
  },
  {
    question: "Et mes patients qui n'ont pas l'application ?",
    answer: "Vous créez leur fiche comme patients externes. Vous tenez alors leur dossier vous-même : consultations, ordonnances et documents restent dans votre cabinet.",
    status: 'disponible',
  },
  {
    question: 'Quels documents puis-je produire ?',
    answer: "Six documents : ordonnance, demande d'analyses, demande de radiologie, certificat médical, arrêt de travail et rapport médical. Ils portent le modèle OmniCare à votre nom, ou votre propre papier à en-tête.",
    status: 'disponible',
  },
  {
    question: 'Comment vérifie-t-on une ordonnance ?',
    answer: "Chaque document signé porte un code QR. En le scannant, on voit si le document est valide, le médecin qui l'a signé et la date. Aucune information médicale n'est affichée.",
    status: 'disponible',
  },
  {
    question: 'Puis-je modifier une consultation terminée ?',
    answer: "Non. Quand vous terminez la consultation, l'ordonnance et les documents sont signés et ne peuvent plus être modifiés. Avant cela, tout s'enregistre pendant la saisie.",
    status: 'disponible',
  },
  {
    question: 'OmniCare vérifie-t-il les interactions entre médicaments ?',
    answer: 'Non. OmniCare ne vérifie pas automatiquement les allergies ni les interactions. La prescription reste votre décision.',
    status: 'disponible',
  },
  {
    question: 'Comment les patients me trouvent-ils ?',
    answer: "Dans l'application patient, par spécialité et par disponibilité. Ils voient votre profil public et vos créneaux libres, puis vous envoient une demande de rendez-vous.",
    status: 'disponible',
  },
  {
    question: 'Les demandes urgentes sont-elles disponibles ?',
    answer: 'Pas encore pour les médecins : elles arrivent bientôt. Vous choisirez de les recevoir ou non.',
    status: 'disponible',
  },
  {
    question: 'Y a-t-il des statistiques et une facturation ?',
    answer: 'Pas encore. Ces pages sont en préparation.',
    status: 'disponible',
  },
  {
    question: 'Les données de mes patients sont-elles protégées ?',
    answer: 'Oui. Les dossiers médicaux sont chiffrés et chaque accès est enregistré. Dans vos réglages, vous voyez les appareils connectés à votre compte et vous pouvez les déconnecter.',
    status: 'disponible',
  },
];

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
  dayTitle: 'Une journée avec OmniCare',
  day,
  devicesLabel: 'Les écrans de la journée, sur ordinateur et sur mobile',
  features,
  processTitle: 'Comment rejoindre',
  faqTitle: homeClosing.faq.title,
  faq,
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
