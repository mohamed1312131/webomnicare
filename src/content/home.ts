import type { DoctorScreenKey, PatientScreenKey, SituationScreenKey } from './screens';

export const home = {
  title: 'OmniCare : médecin et rendez-vous en ligne en Tunisie',
  description: 'Trouvez un médecin en Tunisie, prenez rendez-vous en ligne et gardez le dossier médical de toute votre famille en sécurité. Gratuit pour les patients.',
  ecosystemImageAlt: 'Illustration conceptuelle d’un médecin utilisant une tablette, entouré de symboles de santé numérique.',
  hero: {
    title: 'Toute la santé de votre famille',
    lead: 'Trouvez un médecin en Tunisie, prenez rendez-vous en ligne et gardez votre dossier médical en sécurité. Gratuit pour les patients.',
    audiences: [
      { key: 'patient', label: 'Je suis patient' },
      { key: 'medecin', label: 'Je suis médecin' },
    ],
    choice: {
      prompt: 'Vous êtes ?',
      descriptions: {
        patient: 'Trouver un médecin, votre dossier, votre famille',
        medecin: 'Gérez votre cabinet, rejoignez OmniCare',
      },
    },
    illustration: 'Illustration : Mon dossier médical',
    facts: [
      { title: 'Gratuit', detail: 'pour les patients' },
      { title: 'Médecins vérifiés', detail: 'par notre équipe' },
      { title: 'Dossier chiffré', detail: "il n'appartient qu'à vous" },
    ],
  },
} as const;

export type HomeStatus = 'disponible' | 'bientot' | 'masque';

export function visible<T extends { status: HomeStatus }>(items: readonly T[]) {
  return items.filter(({ status }) => status !== 'masque');
}

interface CardCopy {
  title: string;
  status: HomeStatus;
}
interface StepCopy extends CardCopy {
  text: string;
  badge?: string;
}
interface JourneyCopy {
  process: {
    eyebrow: string;
    title: string;
    chapters: readonly (CardCopy & { label: string; steps: readonly (StepCopy & { screen: PatientScreenKey })[] })[];
    doctor: readonly StepCopy[];
    privacyTitle: string;
    privacy: readonly CardCopy[];
  };
  features: {
    eyebrow: string;
    patientTitle: string;
    doctorTitle: string;
    dayTitle: string;
    patient: readonly (StepCopy & { id: string; bullets: readonly string[]; size: 'large' | 'small' })[];
    rail: { label: string; previous: string; next: string; more: string };
    // Home page: everyday situations. `features` = ids in `patient` whose details the panel lists.
    situations: readonly (StepCopy & { id: string; screen: SituationScreenKey; panel: PatientScreenKey; features: readonly string[] })[];
    day: readonly (StepCopy & { time: string; screen: DoctorScreenKey })[];
    doctor: readonly CardCopy[];
  };
  download: string;
  join: string;
  closeLabel: string;
  soon: string;
}

export const journey: JourneyCopy = {
  process: {
    eyebrow: "COMMENT ÇA MARCHE",
    title: "Simple pour vous. Sûr pour votre santé.",
    chapters: [
      {
        label: "PROTÉGEZ",
        title: "Votre dossier, sous votre contrôle",
        status: "disponible",
        steps: [
          {
            title: "Créez votre compte",
            screen: "account",
            text: "Avec votre numéro et un code SMS. Votre dossier médical est créé automatiquement.",
            status: "disponible"
          },
          {
            title: "Vous décidez qui le voit",
            screen: "share",
            text: "Un médecin n'y accède qu'avec votre accord. L'accès se ferme à la fin de la consultation.",
            status: "disponible"
          },
          {
            title: "Toute la famille",
            screen: "family",
            text: "Vos enfants et vos parents dans un seul compte, chacun avec son dossier.",
            status: "disponible"
          }
        ]
      },
      {
        label: "CONSULTEZ",
        title: "Le bon médecin, au bon moment",
        status: "disponible",
        steps: [
          {
            title: "Trouvez un médecin",
            screen: "search",
            text: "Par spécialité ou par disponibilité : aujourd'hui, ou au plus tôt.",
            status: "disponible"
          },
          {
            title: "Réservez ou demandez en urgence",
            screen: "booking",
            text: "Un rendez-vous en quelques secondes, ou une urgence au cabinet et à domicile.",
            status: "disponible"
          },
          {
            title: "Vos documents au même endroit",
            screen: "documents",
            text: "Ordonnance, analyses, arrêt de travail : tout arrive dans votre dossier.",
            status: "disponible"
          }
        ]
      },
      {
        label: "SUIVEZ",
        title: "Ma Santé, chaque jour",
        status: "disponible",
        steps: [
          {
            title: "Vos traitements et ceux de vos proches",
            screen: "familyDay",
            text: "Une seule vue pour toute la famille.",
            status: "disponible"
          },
          {
            title: "Un rappel, un geste",
            screen: "reminder",
            text: "Notez « Pris » en un toucher.",
            status: "disponible",
            badge: "100 % gratuit"
          }
        ]
      }
    ],
    doctor: [
      {
        title: "Demandez à rejoindre",
        text: "Un formulaire court sur omnicare.tn.",
        status: "disponible"
      },
      {
        title: "Vérification",
        text: "Notre équipe vérifie votre profil avant toute activation.",
        status: "disponible"
      },
      {
        title: "Activez votre compte",
        text: "Créez votre mot de passe depuis l'e-mail reçu.",
        status: "disponible"
      },
      {
        title: "Devenez visible",
        text: "Profil, tarif, cabinet, horaires : un guide pas à pas.",
        status: "disponible"
      },
      {
        title: "Travaillez partout",
        text: "Sur le web et sur votre téléphone, avec votre secrétaire.",
        status: "disponible"
      }
    ],
    privacyTitle: "Aucun médecin ne voit votre dossier sans votre accord.",
    privacy: [
      {
        title: "Chiffré, avec une clé unique pour vous",
        status: "disponible"
      },
      {
        title: "Accès fermé à la fin de la consultation",
        status: "disponible"
      },
      {
        title: "Vous voyez qui a consulté votre dossier",
        status: "disponible"
      }
    ]
  },
  features: {
    eyebrow: "FONCTIONNALITÉS",
    patientTitle: "Toute votre santé, dans une seule application",
    doctorTitle: "Votre cabinet, plus simple chaque jour",
    dayTitle: "Une journée avec OmniCare",
    patient: [
      {
        id: "feature-1",
        title: "Mon dossier médical",
        text: "Toute votre histoire de santé, protégée.",
        bullets: [
          "Antécédents, allergies, traitements, documents et consultations",
          "Des filtres pour tout retrouver",
          "Partagez section par section",
          "Masquez une consultation ou un document",
          "Partage par code QR ou par code"
        ],
        size: "large",
        status: "disponible"
      },
      {
        id: "feature-2",
        title: "Ma Santé",
        text: "Vos traitements du jour, pour toute la famille.",
        bullets: [
          "Votre journée et celle de vos proches",
          "« Pris » ou « Tout pris » en un toucher",
          "Des rappels discrets, sans détail médical",
          "Ma semaine en un coup d'œil",
          "100 % gratuit"
        ],
        size: "large",
        status: "disponible"
      },
      {
        id: "feature-3",
        title: "Ma famille",
        text: "Un compte, plusieurs dossiers.",
        bullets: [
          "Enfants et parents à charge",
          "Un dossier séparé pour chacun",
          "30 jours pour annuler une suppression"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-4",
        title: "Trouver et réserver",
        text: "Le bon médecin, au bon moment.",
        bullets: [
          "Recherche par spécialité",
          "Aujourd'hui ou au plus tôt disponible",
          "Profil et tarif du médecin",
          "Mes rendez-vous, rappel la veille",
          "Annulation en ligne jusqu'à 4 h avant"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-5",
        title: "Urgences",
        text: "Au cabinet ou à domicile.",
        bullets: [
          "Votre demande part aux médecins disponibles près de vous",
          "Vous choisissez parmi ceux qui acceptent",
          "Vous décidez de partager votre dossier"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-6",
        title: "Consultation et documents",
        text: "Tout arrive dans votre dossier.",
        bullets: [
          "Ordonnance avec code QR de vérification",
          "Demandes d'analyses",
          "Arrêt de travail et certificats",
          "Rendez-vous de suivi proposé par le médecin",
          "Documents téléchargeables"
        ],
        size: "small",
        status: "disponible"
      },
      {
        id: "feature-7",
        title: "Mon compte et sécurité",
        text: "Vous gardez la main.",
        bullets: [
          "Mes appareils",
          "Historique de connexion",
          "Qui a consulté mon dossier, et « Signaler »",
          "Suppression du compte, avec 30 jours pour changer d'avis"
        ],
        size: "small",
        status: "disponible"
      }
    ],
    rail: { label: "Situations du quotidien", previous: "Précédent", next: "Suivant", more: "Voir le détail" },
    situations: [
      {
        id: "situation-1",
        title: "Un nouveau médecin ?",
        text: "Votre histoire de santé vous suit. Vous la partagez par code QR, le temps de la consultation.",
        screen: "newDoctor",
        panel: "share",
        features: ["feature-1"],
        status: "disponible"
      },
      {
        id: "situation-2",
        title: "Les traitements de toute la famille",
        text: "Chaque jour, vos traitements et ceux de vos proches. « Pris » en un toucher.",
        badge: "100 % gratuit",
        screen: "familyTreatments",
        panel: "familyDay",
        features: ["feature-2", "feature-3"],
        status: "disponible"
      },
      {
        id: "situation-3",
        title: "Un médecin aujourd'hui",
        text: "Cherchez par spécialité et réservez le premier créneau disponible.",
        screen: "doctorToday",
        panel: "search",
        features: ["feature-4"],
        status: "disponible"
      },
      {
        id: "situation-4",
        title: "Un besoin urgent",
        text: "Votre demande part aux médecins disponibles près de vous, au cabinet ou à domicile.",
        screen: "urgentNeed",
        panel: "booking",
        features: ["feature-5"],
        status: "disponible"
      },
      {
        id: "situation-5",
        title: "Une ordonnance qu'on ne perd plus",
        text: "Elle arrive dans votre dossier, avec un code QR de vérification.",
        screen: "prescription",
        panel: "documents",
        features: ["feature-6"],
        status: "disponible"
      },
      {
        id: "situation-6",
        title: "Qui a vu votre dossier ?",
        text: "Chaque accès est visible. Un doute ? Vous le signalez.",
        screen: "accessLog",
        panel: "share",
        features: ["feature-7"],
        status: "disponible"
      }
    ],
    day: [
      {
        time: "07:45",
        title: "Votre journée en un coup d'œil",
        screen: "today",
        text: "Sur votre téléphone : vos rendez-vous, vos demandes, vos imprévus.",
        status: "disponible"
      },
      {
        time: "08:00",
        title: "Votre secrétaire prépare tout",
        screen: "secretary",
        text: "Elle gère l'agenda et l'accueil, avec les droits que vous choisissez.",
        status: "disponible"
      },
      {
        time: "09:00",
        title: "Les patients arrivent",
        screen: "waiting",
        text: "Salle d'attente en file, en tableau ou en frise du jour.",
        status: "disponible"
      },
      {
        time: "10:00",
        title: "Le dossier, avec l'accord du patient",
        screen: "record",
        text: "Accès par code QR, par code ou sur demande. Lecture seule, protégée.",
        status: "disponible"
      },
      {
        time: "10:15",
        title: "Consultation en quelques minutes",
        screen: "consultation",
        text: "Médicaments de la liste officielle, analyses avec codes officiels, vos favoris.",
        status: "disponible"
      },
      {
        time: "10:30",
        title: "Ordonnance prête",
        screen: "prescription",
        text: "Votre modèle ou le modèle OmniCare, avec code QR de vérification.",
        status: "disponible"
      },
      {
        time: "12:30",
        title: "Une urgence près de vous",
        screen: "urgent",
        text: "Acceptez une demande urgente au cabinet ou à domicile.",
        status: "disponible"
      },
      {
        time: "14:00",
        title: "Un imprévu ?",
        screen: "delay",
        text: "Retard ou absence : OmniCare vous aide à prévenir vos patients.",
        status: "disponible"
      },
      {
        time: "16:00",
        title: "Les demandes arrivent",
        screen: "requests",
        text: "Accepter, proposer un autre créneau ou refuser, en un clic.",
        status: "disponible"
      },
      {
        time: "18:00",
        title: "Votre activité",
        screen: "activity",
        text: "Vos patients, vos consultations et vos honoraires, en clair.",
        status: "disponible"
      }
    ],
    doctor: [
      {
        title: "Patients OmniCare et externes",
        status: "disponible"
      },
      {
        title: "Agenda jour, semaine, mois",
        status: "disponible"
      },
      {
        title: "Profil public et visibilité",
        status: "disponible"
      },
      {
        title: "Modèles de documents",
        status: "disponible"
      },
      {
        title: "Notifications",
        status: "disponible"
      },
      {
        title: "Sécurité du compte",
        status: "disponible"
      }
    ]
  },
  download: "Télécharger l'application",
  join: "Rejoindre OmniCare",
  closeLabel: "Fermer",
  soon: "Bientôt"
};

export const illustrationLabel = (subject: string) => `Illustration : ${subject}`;

interface ClosingCopy {
  privacyLink: { label: string; href: string; status: HomeStatus };
  maSante: StepCopy & { illustration: string };
  doctor: CardCopy & { benefits: readonly StepCopy[] };
  faq: CardCopy & {
    helpLink: { label: string; href: string };
    items: readonly { question: string; answer: string; status: HomeStatus }[];
  };
  finalCall: CardCopy;
  trust: { status: 'masque' };
  testimonials: { status: 'masque' };
}

export const homeClosing: ClosingCopy = {
  privacyLink: { label: 'En savoir plus sur la sécurité', href: '/securite/', status: 'disponible' },
  maSante: {
    title: 'Vos traitements, sans rien oublier',
    text: 'Chaque jour, Ma Santé vous rappelle vos traitements et ceux de votre famille.',
    badge: '100 % gratuit',
    illustration: 'Ma journée',
    // Hidden on the home page: the situations rail tells this in its second card.
    status: 'masque',
  },
  doctor: {
    title: 'Rejoignez OmniCare',
    status: 'disponible',
    benefits: [
      { title: 'Gagnez du temps', text: 'Agenda, demandes et consultation au même endroit.', status: 'disponible' },
      { title: 'Faites-vous trouver', text: 'Les patients vous trouvent par spécialité et par disponibilité.', status: 'disponible' },
      { title: 'Des documents prêts', text: 'Ordonnances et certificats avec code QR de vérification.', status: 'disponible' },
    ],
  },
  faq: {
    title: 'Questions fréquentes',
    status: 'disponible',
    helpLink: { label: "Voir toute l'aide", href: '/aide/' },
    items: [
      {
        question: "C'est gratuit ?",
        answer: 'Oui. OmniCare est gratuit pour les patients : créer un compte, prendre rendez-vous, gérer votre dossier et utiliser Ma Santé ne coûtent rien. Vous réglez la consultation directement à votre médecin.',
        status: 'disponible',
      },
      {
        question: 'Qui voit mon dossier médical ?',
        answer: "Vous seul, par défaut. Un médecin n'y accède qu'avec votre accord (code QR, code ou demande acceptée), et l'accès se ferme à la fin de la consultation. Vous voyez qui a consulté votre dossier.",
        status: 'disponible',
      },
      {
        question: 'Comment un médecin rejoint OmniCare ?',
        answer: 'Il remplit le formulaire « Rejoindre OmniCare ». Notre équipe vérifie son profil, puis il reçoit un e-mail pour créer son mot de passe et configurer son cabinet.',
        status: 'disponible',
      },
      { question: 'Dans quelles villes ?', answer: '[À confirmer]', status: 'disponible' },
      {
        question: "Et en cas d'urgence ?",
        answer: "Les demandes urgentes d'OmniCare servent à trouver vite un médecin disponible, au cabinet ou à domicile. Elles ne remplacent pas les secours : en cas d'urgence vitale, appelez le SAMU au 190.",
        status: 'disponible',
      },
      {
        question: 'Comment supprimer mon compte ?',
        answer: "Dans l'application : Mon compte, puis Supprimer mon compte. Vous avez 30 jours pour changer d'avis.",
        status: 'disponible',
      },
    ],
  },
  finalCall: { title: 'Votre santé commence ici', status: 'disponible' },
  trust: { status: 'masque' },
  testimonials: { status: 'masque' },
};
