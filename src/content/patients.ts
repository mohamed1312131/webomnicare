import { home, homeClosing, journey, type HomeStatus } from './home';

// One section per feature of the patient app, in the order a patient meets them. Every line says
// something the app does today (checked screen by screen on 2026-12-10); what is not ready is marked
// « Bientôt ». `id` is the section anchor and the key of its capture in shots.ts.
export interface PatientFeature {
  id: string;
  title: string;
  text: string;
  bullets: readonly string[];
  status: HomeStatus;
}

const features: readonly PatientFeature[] = [
  {
    id: 'dossier',
    title: 'Mon dossier médical',
    text: 'Dans l’application, il s’appelle votre passeport médical. Un médecin ne le voit que pendant une consultation, et seulement ce que vous autorisez.',
    bullets: [
      'Votre identité, votre groupe sanguin, vos allergies et vos maladies chroniques',
      'Vos traitements actuels et anciens, votre taille et votre poids',
      'Vous complétez et corrigez vos informations vous-même',
      'Trois onglets : Résumé, Historique et Documents',
      'Un réglage de partage par partie : consultations passées, traitements, documents, certificats, antécédents et mesures',
      'Un cadenas pour masquer une consultation ou un document à tous les médecins',
      'Groupe sanguin, allergies et maladies critiques restent visibles par le médecin qui vous soigne : cela peut vous sauver la vie',
      'Pendant la consultation, vous autorisez le médecin ou vous présentez votre code QR médical',
      'Le code QR est temporaire : il expire tout seul',
    ],
    status: 'disponible',
  },
  {
    id: 'consultations',
    title: 'Consultations et documents',
    text: 'Après chaque consultation, tout arrive dans votre dossier.',
    bullets: [
      'Pour chaque consultation : la date, le médecin, le motif, le diagnostic et le suivi',
      'Ses documents juste en dessous : ordonnance, demande d’analyses, arrêt de travail, certificat',
      'Un aperçu à l’écran et le téléchargement en PDF',
      'Une recherche et des filtres pour tout retrouver',
      'Vous ajoutez aussi vos propres documents : PDF ou photo',
    ],
    status: 'disponible',
  },
  {
    id: 'ma-sante',
    title: 'Ma Santé',
    text: 'Les traitements du jour, pour vous et pour vos proches.',
    bullets: [
      'Les prises de la journée, moment par moment : réveil, matin, midi, soir',
      '« Pris » en un toucher, « Tout pris » pour tout noter, « Annuler » en cas d’erreur',
      'Un anneau par personne montre où chacun en est',
      'Ma semaine : les prises notées, jour par jour',
      '100 % gratuit',
    ],
    status: 'disponible',
  },
  {
    id: 'rappels',
    title: 'Des rappels à votre rythme',
    text: 'Un rappel au bon moment, sans vous déranger pour rien.',
    bullets: [
      'Vous réglez vos heures : réveil, repas et coucher, pour chaque personne',
      'Un seul rappel par moment pour toute la famille',
      'Une ou deux relances, seulement si la prise n’est pas notée',
      'Des moments calmes la nuit, et une pause quand vous le voulez',
      'Les prénoms ne s’affichent que si vous le demandez, téléphone déverrouillé',
    ],
    status: 'disponible',
  },
  {
    id: 'famille',
    title: 'Toute la famille, un seul compte',
    text: 'Vos proches dans votre compte, chacun avec son propre dossier.',
    bullets: [
      'Ajoutez votre conjoint, vos enfants, vos parents, vos frères et sœurs',
      'Un passeport médical séparé pour chaque personne',
      'Prenez rendez-vous ou demandez une consultation urgente pour un proche',
      'Suivez leurs traitements dans Ma Santé',
    ],
    status: 'disponible',
  },
  {
    id: 'medecin',
    title: 'Trouver le bon médecin',
    text: 'Par spécialité, par nom ou autour de vous.',
    bullets: [
      'Un filtre « Aujourd’hui » et un tri « Plus tôt disponible »',
      'Sur chaque fiche : la distance, le tarif, les langues parlées et les prochains créneaux',
      'Le profil complet : expérience, domaines de prise en charge, cabinet',
      'Un badge signale les médecins vérifiés',
      'Vos médecins habituels sont proposés dès la recherche',
    ],
    status: 'disponible',
  },
  {
    id: 'rendez-vous',
    title: 'Prendre rendez-vous',
    text: 'Un créneau libre, choisi en quelques secondes.',
    bullets: [
      'Choisissez le jour et l’heure parmi les créneaux libres du médecin',
      'Avant d’envoyer : le cabinet, l’itinéraire et le tarif, à régler sur place',
      'Mes rendez-vous : à venir et historique, pour toute la famille',
      'Votre médecin peut proposer un rendez-vous de contrôle : vous confirmez ou vous refusez',
      'Annulation en ligne jusqu’à 4 h avant le rendez-vous',
    ],
    status: 'disponible',
  },
  {
    id: 'urgences',
    title: 'Urgences',
    text: 'Besoin d’un médecin rapidement ? Demandez une consultation urgente au cabinet.',
    bullets: [
      'Pour vous ou pour un proche',
      'Décrivez le problème : intensité de 1 à 10, symptômes, zone du corps',
      'La liste des médecins disponibles près de vous, à cet instant',
      'Vous choisissez le médecin et vous suivez sa réponse',
      'Urgence à domicile : bientôt',
    ],
    status: 'disponible',
  },
  {
    id: 'compte',
    title: 'Un compte bien protégé',
    text: 'Vous voyez tout ce qui se passe sur votre compte.',
    bullets: [
      'Votre numéro de téléphone est protégé par une double vérification',
      'Un verrouillage de l’application quand vous la quittez',
      'Mes appareils : déconnectez un appareil, ou tous les autres',
      'L’historique de connexion sur 30 jours, avec « Ce n’était pas moi »',
      'Vos notifications au même endroit : rendez-vous et santé',
    ],
    status: 'disponible',
  },
];

export interface PatientQuestion {
  question: string;
  answer: string;
  status: HomeStatus;
}

/**
 * Questions of the patient page. Every answer repeats what the patient app shows today
 * (same source as the feature list above). A question whose answer is not confirmed yet stays
 * in the list with the status « masque »: one word to change once the answer is known.
 */
const faq: readonly PatientQuestion[] = [
  {
    question: "C'est gratuit ?",
    answer:
      'Oui. OmniCare est gratuit pour les patients : créer un compte, prendre rendez-vous, gérer votre dossier et utiliser Ma Santé ne coûtent rien. Vous réglez la consultation directement à votre médecin.',
    status: 'disponible',
  },
  {
    question: 'Comment créer mon compte ?',
    answer:
      "Dans l'application, en trois étapes : votre adresse e-mail et un mot de passe, votre identité, puis votre numéro de téléphone tunisien, confirmé par un code reçu par SMS. Il faut avoir au moins 18 ans. Vos enfants et vos proches s'ajoutent ensuite dans votre compte.",
    status: 'disponible',
  },
  {
    question: 'Qui voit mon dossier médical ?',
    answer:
      "Un médecin ne voit votre dossier que pendant une consultation, et seulement les parties que vous autorisez. Pour lui donner l'accès, vous l'autorisez dans l'application ou vous lui présentez votre code QR médical.",
    status: 'disponible',
  },
  {
    question: 'Puis-je masquer une partie de mon dossier ?',
    answer:
      "Oui. Vous réglez le partage partie par partie : consultations passées, traitements, documents, certificats, antécédents et mesures. Un cadenas masque une consultation ou un document à tous les médecins. Une seule exception : votre groupe sanguin, vos allergies et vos maladies critiques restent visibles par le médecin qui vous soigne, car cela peut vous sauver la vie.",
    status: 'disponible',
  },
  {
    question: 'À quoi sert le code QR médical ?',
    answer:
      "Vous le présentez au médecin pendant la consultation pour qu'il accède à votre dossier. Ce code est temporaire : il expire tout seul.",
    status: 'disponible',
  },
  {
    question: 'Où retrouver mes ordonnances ?',
    answer:
      "Dans votre dossier, après chaque consultation : ordonnance, demande d'analyses, arrêt de travail ou certificat. Vous pouvez les afficher et les télécharger en PDF. Vous pouvez aussi ajouter vos propres documents, en PDF ou en photo, jusqu'à 15 Mo par fichier.",
    status: 'disponible',
  },
  {
    question: 'Comment fonctionnent les rappels de traitement ?',
    answer:
      "Votre médecin indique combien de fois par jour prendre le traitement ; vous choisissez à quelle heure. Ma Santé vous envoie un rappel à chaque moment de la journée, puis une ou deux relances si la prise n'est pas notée. Vous pouvez couper les rappels la nuit ou les mettre en pause.",
    status: 'disponible',
  },
  {
    question: 'Puis-je gérer la santé de ma famille ?',
    answer:
      "Oui, avec un seul compte. Vous ajoutez votre conjoint, vos enfants, vos parents, vos frères et sœurs. Chacun a son propre dossier. Vous prenez rendez-vous pour eux et vous suivez leurs traitements dans Ma Santé.",
    status: 'disponible',
  },
  {
    question: 'Les médecins sont-ils vérifiés ?',
    answer:
      "Oui. Notre équipe vérifie le profil d'un médecin avant qu'il rejoigne OmniCare. Dans l'application, un badge signale les médecins vérifiés.",
    status: 'disponible',
  },
  {
    question: 'Comment prendre rendez-vous ?',
    answer:
      "Cherchez un médecin par spécialité, par nom ou autour de vous. Choisissez un jour et une heure parmi ses créneaux libres, puis envoyez la demande. Le médecin répond au plus tard 24 h après, et toujours avant le rendez-vous : vous recevez une notification. Aucun paiement en ligne : vous réglez au cabinet.",
    status: 'disponible',
  },
  {
    question: 'Puis-je annuler un rendez-vous ?',
    answer:
      "Oui, dans « Mes rendez-vous », jusqu'à 4 h avant. Passé ce délai, vous pouvez seulement prévenir le cabinet. Si vous ne pouvez pas venir, prévenez toujours, même au dernier moment : l'horaire peut servir à un autre patient.",
    status: 'disponible',
  },
  {
    question: "Et en cas d'urgence ?",
    answer:
      "Une demande urgente sert à trouver vite un médecin disponible près de vous, au cabinet. L'urgence à domicile arrive bientôt. Ces demandes ne remplacent pas les secours : en cas d'urgence vitale, appelez le SAMU au 190.",
    status: 'disponible',
  },
  {
    question: 'Mon compte est-il bien protégé ?',
    answer:
      "Oui. Votre numéro de téléphone est protégé par une double vérification, et vous pouvez verrouiller l'application. « Mes appareils » montre les téléphones connectés à votre compte : vous pouvez les déconnecter. L'historique garde vos connexions des 30 derniers jours ; si l'une d'elles n'est pas de vous, signalez-la avec « Ce n'était pas moi ».",
    status: 'disponible',
  },
  // Hidden until the CTO confirms the list of cities.
  { question: 'Dans quelles villes ?', answer: '[À confirmer]', status: 'masque' },
  // Hidden: in the app, the button « Supprimer mon compte » does not delete the account yet.
  {
    question: 'Comment supprimer mon compte ?',
    answer: "Dans l'application : Mon compte, puis Supprimer mon compte.",
    status: 'masque',
  },
];

export const patients = {
  title: 'Prendre rendez-vous chez un médecin en Tunisie',
  description: 'Trouvez un médecin par spécialité et disponibilité, prenez rendez-vous en ligne et gérez le dossier médical de toute votre famille. Gratuit.',
  hero: {
    title: 'Votre santé, sous votre contrôle',
    lead: 'Prenez rendez-vous avec un médecin, retrouvez vos documents de santé et suivez les traitements de vos proches au même endroit.',
    doors: [
      { label: journey.download, href: '/app/' },
      { label: 'Voir les fonctionnalités', href: '#fonctionnalites' },
    ],
    facts: home.hero.facts,
    imageAlt: 'Une femme sourit en tenant son téléphone ; au fond, une soignante échange avec un patient assis.',
  },
  processTitle: 'Comment ça marche',
  features,
  faqTitle: homeClosing.faq.title,
  faq,
};
