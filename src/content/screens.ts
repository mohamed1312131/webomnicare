// Illustrated app screens shown inside the device frames. Fictional names only (Amira,
// Youssef, Dr Sami) and no real medical data. Draft labels: the CEO confirms the text.
export type ScreenIcon = 'lock' | 'file-text' | 'heart-pulse' | 'calendar' | 'bell' | 'stethoscope' | 'users' | 'search' | 'smartphone';

export interface ScreenRow {
  title: string;
  detail?: string;
  icon?: ScreenIcon;
  initial?: string;
  time?: string;
  tag?: string;
  on?: boolean;
  check?: boolean;
  chevron?: boolean;
}

export type ScreenBlock =
  | { kind: 'rows'; items: readonly ScreenRow[] }
  | { kind: 'chips'; items: readonly string[]; selected: number }
  | { kind: 'days'; items: readonly (readonly [string, string])[]; selected: number }
  | { kind: 'slots'; items: readonly string[]; selected: number }
  | { kind: 'people'; items: readonly string[]; selected: number }
  | { kind: 'code'; label: string; digits: readonly string[] }
  | { kind: 'qr'; label: string }
  | { kind: 'sheet'; title: string; signer: string }
  | { kind: 'stats'; items: readonly { value?: string; label: string }[] }
  | { kind: 'heading'; text: string }
  | { kind: 'actions'; items: readonly string[] }
  // Insurer and company dashboards (/assureurs/): horizontal bars (value = share in %),
  // a curve (values 0–100, left to right) and the insured member's digital card.
  | { kind: 'bars'; title: string; items: readonly { label: string; value: number; text: string }[] }
  | { kind: 'trend'; title: string; points: readonly number[]; from: string; to: string }
  | { kind: 'member'; product: string; name: string; plan: string; number: string };

export interface Screen {
  kicker: string;
  description: string;
  // Doctor screens: index of the active entry in screenChrome.nav (or in `menu`).
  nav?: number;
  // Dashboards other than the doctor's: their own side menu and avatar initial.
  menu?: readonly string[];
  initial?: string;
  blocks: readonly ScreenBlock[];
}

export const screenChrome = {
  brand: 'OmniCare',
  patientInitial: 'A',
  doctorInitial: 'S',
  nav: ['Agenda', 'Demandes', "Salle d'attente", 'Patients', 'Documents', 'Activité'],
  web: 'Web',
  app: 'Mobile',
} as const;

const doctor = 'Dr Sami';

export const patientScreens = {
  account: {
    kicker: 'CRÉER MON COMPTE',
    description: 'Illustration fictive de la création du compte avec un code SMS.',
    blocks: [
      { kind: 'rows', items: [{ title: 'Numéro de téléphone', detail: '+216 •• ••• •••', icon: 'smartphone' }] },
      { kind: 'code', label: 'Code reçu par SMS', digits: ['4', '8', '2', ''] },
      { kind: 'actions', items: ['Continuer'] },
      { kind: 'rows', items: [{ title: 'Mon dossier médical', detail: 'Créé automatiquement', icon: 'lock', check: true }] },
    ],
  },
  share: {
    kicker: 'MON DOSSIER',
    description: 'Illustration fictive du dossier médical et de ses accès.',
    blocks: [
      { kind: 'rows', items: [
        { title: 'Mon dossier', detail: 'À jour', icon: 'lock' },
        { title: 'Traitements', on: true },
        { title: 'Documents', on: true },
        { title: 'Consultations', on: false },
        { title: 'Qui a consulté mon dossier', chevron: true },
      ] },
    ],
  },
  family: {
    kicker: 'MA FAMILLE',
    description: "Illustration fictive des dossiers de la famille dans un seul compte.",
    blocks: [
      { kind: 'rows', items: [
        { title: 'Moi', detail: 'Mon dossier', initial: 'M', chevron: true },
        { title: 'Amira', detail: 'Dossier séparé', initial: 'A', chevron: true },
        { title: 'Youssef', detail: 'Dossier séparé', initial: 'Y', chevron: true },
      ] },
      { kind: 'actions', items: ['Ajouter un proche'] },
    ],
  },
  search: {
    kicker: 'TROUVER UN MÉDECIN',
    description: "Illustration fictive de la recherche d'un médecin par spécialité et disponibilité.",
    blocks: [
      { kind: 'rows', items: [{ title: 'Spécialité', icon: 'search' }] },
      { kind: 'chips', items: ["Aujourd'hui", 'Au plus tôt'], selected: 0 },
      { kind: 'rows', items: [
        { title: doctor, detail: 'Médecin généraliste', initial: 'S', tag: '10:00' },
        { title: doctor, detail: 'Médecin généraliste', initial: 'S', tag: '11:30' },
      ] },
    ],
  },
  booking: {
    kicker: 'CHOISIR UN CRÉNEAU',
    description: 'Illustration fictive du choix d’un rendez-vous médical.',
    blocks: [
      { kind: 'days', items: [['MAR', '12'], ['MER', '13'], ['JEU', '14']], selected: 1 },
      { kind: 'slots', items: ['09:00', '09:30', '10:00', '11:30', '14:00', '15:30'], selected: 2 },
      { kind: 'actions', items: ['Confirmer', 'Demande urgente'] },
    ],
  },
  documents: {
    kicker: 'MES DOCUMENTS',
    description: 'Illustration fictive des documents reçus après une consultation.',
    blocks: [
      { kind: 'rows', items: [
        { title: 'Ordonnance', detail: doctor, icon: 'file-text', tag: 'Code QR' },
        { title: "Demande d'analyses", detail: doctor, icon: 'file-text' },
        { title: 'Arrêt de travail', detail: doctor, icon: 'file-text' },
      ] },
    ],
  },
  familyDay: {
    kicker: 'MA JOURNÉE',
    description: 'Illustration fictive des traitements du jour pour la famille.',
    blocks: [
      { kind: 'people', items: ['Moi', 'Amira', 'Youssef'], selected: 0 },
      { kind: 'heading', text: 'Maintenant' },
      { kind: 'rows', items: [
        { title: 'Traitement', detail: '1 comprimé', icon: 'heart-pulse' },
        { title: 'Traitement', detail: 'Ce soir', icon: 'heart-pulse' },
      ] },
    ],
  },
  reminder: {
    kicker: 'RAPPEL',
    description: "Illustration fictive d'un rappel de traitement noté « Pris ».",
    blocks: [
      { kind: 'rows', items: [{ title: 'Rappel', detail: 'Maintenant', icon: 'bell' }] },
      { kind: 'actions', items: ['Pris', 'Dans 15 min'] },
      { kind: 'heading', text: "Aujourd'hui" },
      { kind: 'rows', items: [{ title: 'Traitement', detail: 'Pris', icon: 'heart-pulse', check: true }] },
    ],
  },
} as const satisfies Record<string, Screen>;

export const doctorScreens = {
  today: {
    kicker: "AUJOURD'HUI",
    description: 'Illustration fictive de la journée du médecin.',
    nav: 0,
    blocks: [
      { kind: 'stats', items: [{ value: '12', label: 'Rendez-vous' }, { value: '3', label: 'Demandes' }, { value: '1', label: 'Imprévu' }] },
      { kind: 'rows', items: [
        { title: 'Amira', detail: 'Consultation', time: '09:00' },
        { title: 'Youssef', detail: 'Suivi', time: '09:30' },
      ] },
    ],
  },
  secretary: {
    kicker: 'SECRÉTAIRE',
    description: 'Illustration fictive des droits accordés à la secrétaire.',
    nav: 0,
    blocks: [
      { kind: 'rows', items: [{ title: 'Secrétaire', detail: 'Accès au cabinet', icon: 'users' }] },
      { kind: 'rows', items: [
        { title: 'Agenda', on: true },
        { title: 'Accueil', on: true },
        { title: 'Demandes', on: false },
      ] },
    ],
  },
  waiting: {
    kicker: "SALLE D'ATTENTE",
    description: "Illustration fictive de la salle d'attente.",
    nav: 2,
    blocks: [
      { kind: 'chips', items: ['File', 'Tableau', 'Frise du jour'], selected: 0 },
      { kind: 'rows', items: [
        { title: 'Amira', detail: '09:00', initial: 'A', tag: 'Arrivée' },
        { title: 'Youssef', detail: '09:30', initial: 'Y', tag: 'En attente' },
      ] },
    ],
  },
  record: {
    kicker: 'DOSSIER PATIENT',
    description: "Illustration fictive de l'accès au dossier avec l'accord du patient.",
    nav: 3,
    blocks: [
      { kind: 'chips', items: ['Code QR', 'Code', 'Sur demande'], selected: 0 },
      { kind: 'qr', label: 'Accord du patient' },
      { kind: 'rows', items: [{ title: 'Amira', detail: 'Lecture seule', icon: 'lock', tag: 'Accès accordé' }] },
    ],
  },
  consultation: {
    kicker: 'CONSULTATION',
    description: 'Illustration fictive de la consultation rapide.',
    nav: 3,
    blocks: [
      { kind: 'rows', items: [
        { title: 'Médicament', detail: 'Liste officielle', icon: 'stethoscope', tag: 'Favori' },
        { title: 'Analyse', detail: 'Code officiel', icon: 'search' },
      ] },
      { kind: 'actions', items: ['Terminer la consultation'] },
    ],
  },
  prescription: {
    kicker: 'ORDONNANCE',
    description: "Illustration fictive d'une ordonnance avec code QR de vérification.",
    nav: 4,
    blocks: [
      { kind: 'chips', items: ['Mon modèle', 'Modèle OmniCare'], selected: 1 },
      { kind: 'sheet', title: 'Ordonnance', signer: doctor },
    ],
  },
  urgent: {
    kicker: 'DEMANDE URGENTE',
    description: "Illustration fictive d'une demande urgente.",
    nav: 1,
    blocks: [
      { kind: 'chips', items: ['Au cabinet', 'À domicile'], selected: 1 },
      { kind: 'rows', items: [{ title: 'Youssef', detail: 'Près de vous', icon: 'bell' }] },
      { kind: 'actions', items: ['Accepter', 'Refuser'] },
    ],
  },
  delay: {
    kicker: 'IMPRÉVU',
    description: "Illustration fictive d'un retard signalé aux patients.",
    nav: 0,
    blocks: [
      { kind: 'chips', items: ['Retard', 'Absence'], selected: 0 },
      { kind: 'rows', items: [
        { title: 'Amira', time: '14:00', tag: 'Prévenue' },
        { title: 'Youssef', time: '14:30', tag: 'Prévenu' },
      ] },
      { kind: 'actions', items: ['Prévenir mes patients'] },
    ],
  },
  requests: {
    kicker: 'DEMANDES',
    description: 'Illustration fictive des demandes de rendez-vous.',
    nav: 1,
    blocks: [
      { kind: 'rows', items: [{ title: 'Amira', detail: 'Mer. 13 · 10:00', initial: 'A' }] },
      { kind: 'actions', items: ['Accepter', 'Proposer', 'Refuser'] },
      { kind: 'rows', items: [{ title: 'Youssef', detail: 'Jeu. 14 · 09:30', initial: 'Y' }] },
    ],
  },
  activity: {
    kicker: 'VOTRE ACTIVITÉ',
    description: "Illustration fictive du résumé d'activité.",
    nav: 0,
    blocks: [
      { kind: 'stats', items: [{ label: 'Patients' }, { label: 'Consultations' }, { label: 'Honoraires' }] },
      { kind: 'rows', items: [
        { title: 'Cette semaine', icon: 'calendar', chevron: true },
        { title: 'Ce mois', icon: 'calendar', chevron: true },
      ] },
    ],
  },
} as const satisfies Record<string, Screen>;

// Close-ups for the home page situations: only the blocks that matter, drawn without the
// app chrome. Draft labels, like the screens above.
export const situationScreens = {
  newDoctor: {
    kicker: 'PARTAGER MON DOSSIER',
    description: 'Illustration fictive du partage du dossier médical par code QR.',
    blocks: [
      { kind: 'qr', label: 'Mon code de partage' },
      { kind: 'rows', items: [{ title: doctor, detail: 'Accès accordé', initial: 'S', check: true }] },
    ],
  },
  familyTreatments: {
    kicker: 'MA JOURNÉE',
    description: 'Illustration fictive des traitements du jour pour la famille.',
    blocks: [
      { kind: 'people', items: ['Moi', 'Amira', 'Youssef'], selected: 1 },
      { kind: 'rows', items: [{ title: 'Traitement', detail: '1 comprimé', icon: 'heart-pulse' }] },
      { kind: 'actions', items: ['Pris', 'Tout pris'] },
    ],
  },
  doctorToday: {
    kicker: 'TROUVER UN MÉDECIN',
    description: "Illustration fictive d'un médecin disponible aujourd'hui.",
    blocks: [
      { kind: 'chips', items: ["Aujourd'hui", 'Au plus tôt'], selected: 0 },
      { kind: 'rows', items: [{ title: doctor, detail: 'Médecin généraliste', initial: 'S' }] },
      { kind: 'slots', items: ['10:00', '11:30', '14:00'], selected: 0 },
    ],
  },
  urgentNeed: {
    kicker: 'DEMANDE URGENTE',
    description: "Illustration fictive d'une demande urgente acceptée par un médecin.",
    blocks: [
      { kind: 'chips', items: ['Au cabinet', 'À domicile'], selected: 1 },
      { kind: 'rows', items: [{ title: doctor, detail: 'A accepté votre demande', initial: 'S', check: true }] },
      { kind: 'actions', items: ['Choisir ce médecin'] },
    ],
  },
  prescription: {
    kicker: 'MES DOCUMENTS',
    description: "Illustration fictive d'une ordonnance avec code QR de vérification.",
    blocks: [
      { kind: 'sheet', title: 'Ordonnance', signer: doctor },
    ],
  },
  accessLog: {
    kicker: 'MON DOSSIER',
    description: 'Illustration fictive de la liste des accès au dossier médical.',
    blocks: [
      { kind: 'rows', items: [
        { title: 'Qui a consulté mon dossier', icon: 'lock' },
        { title: doctor, detail: 'Mer. 13 · 10:00', initial: 'S', tag: 'Signaler' },
      ] },
    ],
  },
} as const satisfies Record<string, Screen>;

// Partner page (/partenaires/): close-ups of what each partner meets today through the
// patient or the doctor. Nothing here is a partner feature.
export const partnerScreens = {
  clinic: {
    kicker: "SALLE D'ATTENTE",
    description: "Illustration fictive de la salle d'attente d'un médecin OmniCare.",
    blocks: [
      { kind: 'chips', items: ['File', 'Tableau', 'Frise du jour'], selected: 0 },
      { kind: 'rows', items: [
        { title: 'Amira', detail: 'Dr Sami · 09:00', initial: 'A', tag: 'Arrivée' },
        { title: 'Youssef', detail: 'Dr Sami · 09:30', initial: 'Y', tag: 'En attente' },
      ] },
    ],
  },
  pharmacy: {
    kicker: 'ORDONNANCE',
    description: 'Illustration fictive d’une ordonnance tapée avec son code QR de vérification.',
    blocks: [
      { kind: 'sheet', title: 'Ordonnance', signer: doctor },
      { kind: 'rows', items: [{ title: 'Médicament', detail: 'Liste officielle', icon: 'file-text', tag: 'Code QR' }] },
    ],
  },
  laboratory: {
    kicker: "DEMANDE D'ANALYSES",
    description: "Illustration fictive d'une demande d'analyses reçue dans le dossier du patient.",
    blocks: [
      { kind: 'rows', items: [{ title: "Demande d'analyses", detail: doctor, icon: 'file-text', tag: 'Nouveau' }] },
      { kind: 'rows', items: [
        { title: 'Analyse', detail: 'Code officiel', icon: 'search' },
        { title: 'Analyse', detail: 'Code officiel', icon: 'search' },
      ] },
    ],
  },
  radiology: {
    kicker: 'PARTAGER MON DOSSIER',
    description: 'Illustration fictive du partage du dossier par code QR et du journal des accès.',
    blocks: [
      { kind: 'qr', label: 'Mon code de partage' },
      { kind: 'rows', items: [{ title: 'Qui a consulté mon dossier', detail: 'Chaque accès enregistré', icon: 'lock', chevron: true }] },
    ],
  },
  insurer: {
    kicker: 'MA FAMILLE',
    description: 'Illustration fictive des traitements de la famille suivis dans un seul compte.',
    blocks: [
      { kind: 'people', items: ['Moi', 'Amira', 'Youssef'], selected: 1 },
      { kind: 'rows', items: [
        { title: 'Traitement', detail: 'Rappel à 08:00', icon: 'bell', check: true },
        { title: 'Rendez-vous', detail: 'Mer. 13 · 10:00', icon: 'calendar' },
      ] },
    ],
  },
} as const satisfies Record<string, Screen>;

export type PatientScreenKey = keyof typeof patientScreens;
export type SituationScreenKey = keyof typeof situationScreens;
export type DoctorScreenKey = keyof typeof doctorScreens;
export type PartnerScreenKey = keyof typeof partnerScreens;

// Insurer page (/assureurs/): illustrated dashboards and the OmniCare+ phone. Fictional
// figures only, each frame is labelled « Données fictives » on the page.
const insurerMenu = ['Tableau de bord', 'Prises en charge', 'Remboursements', 'Paiements', 'Réseau de soins', 'Rapports'];
const companyMenu = ["Vue d'ensemble", 'Absentéisme', 'Prévention', 'Bilans de santé', 'Bien-être', 'Rapports'];

export const insurerScreens = {
  tpa: {
    kicker: 'TABLEAU DE BORD · PRESTATIONS SANTÉ',
    description: "Illustration fictive du tableau de bord de l'assureur : prises en charge à valider, remboursements, délais, alertes et paiements.",
    menu: insurerMenu,
    nav: 0,
    initial: 'S',
    blocks: [
      { kind: 'stats', items: [
        { value: '128', label: 'À valider' },
        { value: '1 240', label: 'Remboursements' },
        { value: '2,4 j', label: 'Délai moyen' },
      ] },
      { kind: 'bars', title: 'Répartition des demandes', items: [
        { label: 'Consultations', value: 42, text: '42 %' },
        { label: 'Pharmacie', value: 31, text: '31 %' },
        { label: 'Analyses', value: 15, text: '15 %' },
        { label: 'Imagerie', value: 12, text: '12 %' },
      ] },
      { kind: 'rows', items: [
        { title: 'Anomalie', detail: 'Facture en double', icon: 'bell', tag: 'Alerte' },
        { title: 'Fonds disponibles', detail: '184 200 DT', icon: 'lock' },
        { title: 'Paiements validés', detail: '36 ordres · rapprochés', icon: 'file-text', check: true },
      ] },
    ],
  },
  member: {
    kicker: 'MON ASSURANCE',
    description: "Illustration fictive du module OmniCare+ dans l'application : carte digitale, plafonds, soldes et suivi des dossiers.",
    blocks: [
      { kind: 'member', product: 'OmniCare+', name: 'Amira Ben Salah', plan: 'Contrat famille', number: 'N° 0000 0000 00' },
      { kind: 'rows', items: [
        { title: 'Solde disponible', detail: '860 DT sur 1 200 DT', icon: 'heart-pulse' },
        { title: 'Remboursement pharmacie', detail: 'En cours de contrôle', icon: 'file-text', tag: 'Suivi' },
        { title: 'Prise en charge analyses', detail: 'Accordée', icon: 'lock', check: true },
        { title: 'Médecins conventionnés', detail: 'Près de chez moi', icon: 'search', chevron: true },
      ] },
    ],
  },
  hr: {
    kicker: 'ESPACE RESSOURCES HUMAINES',
    description: "Illustration fictive de l'espace Ressources humaines : indicateurs collectifs, absentéisme, prévention et bilans de santé, sans aucune donnée individuelle.",
    menu: companyMenu,
    nav: 0,
    initial: 'R',
    blocks: [
      { kind: 'stats', items: [
        { value: '4,1 %', label: "Taux d'absentéisme" },
        { value: '68 %', label: 'Participation' },
        { value: '212', label: 'Bilans planifiés' },
      ] },
      { kind: 'trend', title: "Évolution de l'absentéisme", points: [48, 56, 62, 50, 42, 38, 34, 30, 40, 52, 60, 54], from: 'Janv.', to: 'Déc.' },
      { kind: 'rows', items: [
        { title: 'Vaccination', detail: 'Campagne · octobre', icon: 'calendar', tag: 'En cours' },
        { title: 'Bilans de santé', detail: 'Planning du trimestre', icon: 'stethoscope', chevron: true },
      ] },
      { kind: 'rows', items: [
        { title: 'Données agrégées', detail: 'Seuil par groupe', icon: 'users', check: true },
      ] },
    ],
  },
  direction: {
    kicker: 'ESPACE DIRECTION GÉNÉRALE',
    description: "Illustration fictive de l'espace Direction générale : tendances, arrêts de travail analysés de façon agrégée, bien-être et rapports.",
    menu: companyMenu,
    nav: 0,
    initial: 'D',
    blocks: [
      { kind: 'stats', items: [
        { value: '−0,6 pt', label: 'Absentéisme sur 12 mois' },
        { value: '3', label: 'Programmes actifs' },
        { value: '7,4/10', label: 'Indice de bien-être' },
      ] },
      { kind: 'bars', title: 'Arrêts de travail par durée', items: [
        { label: 'Moins de 3 jours', value: 54, text: '54 %' },
        { label: '3 à 7 jours', value: 28, text: '28 %' },
        { label: '8 à 30 jours', value: 13, text: '13 %' },
        { label: 'Plus de 30 jours', value: 5, text: '5 %' },
      ] },
      { kind: 'trend', title: 'Tendances saisonnières', points: [60, 64, 52, 44, 36, 32, 30, 34, 46, 58, 66, 62], from: 'Janv.', to: 'Déc.' },
      { kind: 'rows', items: [
        { title: 'Rapport trimestriel', detail: 'Prêt à partager', icon: 'file-text', chevron: true },
      ] },
    ],
  },
} as const satisfies Record<string, Screen>;

export type InsurerScreenKey = keyof typeof insurerScreens;

// The insurance journey (/assureurs/, pinned scene): for each step, the insurer's side on the
// laptop (`web`) and the insured member's side on the phone (`app`). Fictional data only.
const memberCard = { kind: 'member', product: 'OmniCare+', name: 'Amira Ben Salah', plan: 'Contrat famille', number: 'N° 0000 0000 00' } as const;
const webBase = { menu: insurerMenu, initial: 'S' } as const;

export const journeyScreens = {
  web: [
    {
      ...webBase, nav: 1, kicker: 'IDENTIFICATION',
      description: "Illustration fictive : l'assurée est identifiée par le code QR de sa carte.",
      blocks: [
        { kind: 'rows', items: [{ title: 'Amira Ben Salah', detail: 'Contrat famille', initial: 'A', check: true }] },
        { kind: 'rows', items: [{ title: 'Code QR lu', detail: 'Chez le professionnel de santé', icon: 'search' }] },
      ],
    },
    {
      ...webBase, nav: 1, kicker: 'VÉRIFICATION DES GARANTIES',
      description: 'Illustration fictive : droits ouverts, solde disponible et garanties du contrat.',
      blocks: [
        { kind: 'stats', items: [
          { value: 'Ouverts', label: 'Droits' },
          { value: '860 DT', label: 'Solde disponible' },
          { value: '80 %', label: 'Taux de couverture' },
        ] },
        { kind: 'rows', items: [{ title: 'Consultation', detail: 'Garantie du contrat', icon: 'stethoscope', check: true }] },
        { kind: 'rows', items: [{ title: 'Analyses', detail: 'Avec prise en charge', icon: 'file-text', tag: 'Accord' }] },
      ],
    },
    {
      ...webBase, nav: 1, kicker: 'DEMANDE DE PRISE EN CHARGE',
      description: 'Illustration fictive : une demande de prise en charge arrive du cabinet du médecin.',
      blocks: [
        { kind: 'rows', items: [{ title: 'Demande reçue', detail: 'Analyses · Dr Sami Trabelsi', icon: 'file-text', tag: 'Nouveau' }] },
        { kind: 'rows', items: [{ title: 'Assurée', detail: 'Amira Ben Salah', initial: 'A' }] },
      ],
    },
    {
      ...webBase, nav: 1, kicker: 'VALIDATION',
      description: 'Illustration fictive : la demande est validée selon les règles du contrat.',
      blocks: [
        { kind: 'rows', items: [{ title: 'Règle du contrat', detail: 'Accord direct sous le plafond', icon: 'lock', check: true }] },
        { kind: 'rows', items: [{ title: 'Contrôle médical', detail: 'Au-dessus du seuil', icon: 'stethoscope' }] },
        { kind: 'actions', items: ['Valider', 'Contrôler'] },
      ],
    },
    {
      ...webBase, nav: 3, kicker: 'FACTURES',
      description: 'Illustration fictive : la facture du laboratoire est transmise en ligne.',
      blocks: [
        { kind: 'sheet', title: 'Facture', signer: 'Laboratoire · transmise en ligne' },
      ],
    },
    {
      ...webBase, nav: 3, kicker: 'CONTRÔLE DU RÈGLEMENT',
      description: 'Illustration fictive : contrôle administratif et médical avant le paiement.',
      blocks: [
        { kind: 'rows', items: [{ title: 'Contrôle administratif', detail: 'Montants et garanties', icon: 'search', check: true }] },
        { kind: 'rows', items: [{ title: 'Contrôle médical', detail: 'Actes conformes', icon: 'stethoscope', check: true }] },
        { kind: 'actions', items: ['Valider le règlement'] },
      ],
    },
    {
      ...webBase, nav: 3, kicker: 'PAIEMENTS',
      description: 'Illustration fictive : ordres de paiement émis et rapprochement bancaire.',
      blocks: [
        { kind: 'stats', items: [
          { value: '36', label: 'Ordres de paiement' },
          { value: '184 200', label: 'Fonds (DT)' },
          { value: '100 %', label: 'Rapprochés' },
        ] },
        { kind: 'rows', items: [{ title: 'Paiement émis', detail: 'Laboratoire', icon: 'file-text', check: true }] },
        { kind: 'rows', items: [{ title: 'Rapprochement', detail: 'Relevé bancaire', icon: 'search', check: true }] },
      ],
    },
    insurerScreens.tpa,
  ],
  app: [
    {
      kicker: 'MON ASSURANCE',
      description: "Illustration fictive : l'assurée présente le code QR de sa carte digitale.",
      blocks: [
        memberCard,
        { kind: 'rows', items: [{ title: 'Présentez votre code QR', detail: 'Chez le professionnel de santé', icon: 'smartphone' }] },
      ],
    },
    {
      kicker: 'MES GARANTIES',
      description: "Illustration fictive : l'assurée voit ses droits et son solde disponible.",
      blocks: [
        memberCard,
        { kind: 'rows', items: [
          { title: 'Droits ouverts', detail: 'Contrat famille', icon: 'lock', check: true },
          { title: 'Solde disponible', detail: '860 DT sur 1 200 DT', icon: 'heart-pulse' },
        ] },
      ],
    },
    {
      kicker: 'MA CONSULTATION',
      description: 'Illustration fictive : la consultation du jour et la demande de prise en charge envoyée.',
      blocks: [
        { kind: 'rows', items: [
          { title: 'Dr Sami Trabelsi', detail: 'Consultation du jour', initial: 'S' },
          { title: 'Prise en charge', detail: 'Demande envoyée', icon: 'file-text', tag: 'En cours' },
        ] },
      ],
    },
    {
      kicker: 'MES DEMANDES',
      description: "Illustration fictive : l'assurée est prévenue que sa prise en charge est accordée.",
      blocks: [
        { kind: 'rows', items: [
          { title: 'Prise en charge', detail: 'Analyses · accordée', icon: 'file-text', check: true },
          { title: 'Notification', detail: 'Votre demande est acceptée', icon: 'bell' },
        ] },
      ],
    },
    {
      kicker: 'MES DOSSIERS',
      description: 'Illustration fictive : la facture est transmise par le laboratoire, en tiers payant.',
      blocks: [
        { kind: 'rows', items: [
          { title: 'Facture transmise', detail: 'Par le laboratoire', icon: 'file-text' },
          { title: 'Tiers payant', detail: 'Selon vos garanties', icon: 'lock', check: true },
        ] },
      ],
    },
    {
      kicker: 'MES DOSSIERS',
      description: 'Illustration fictive : le dossier est en cours de contrôle.',
      blocks: [
        { kind: 'rows', items: [
          { title: 'Dossier analyses', detail: 'En cours de contrôle', icon: 'search', tag: 'Suivi' },
        ] },
      ],
    },
    {
      kicker: 'MES DOSSIERS',
      description: 'Illustration fictive : la prestation est réglée et le solde est mis à jour.',
      blocks: [
        { kind: 'rows', items: [
          { title: 'Prestation réglée', detail: 'Au laboratoire', icon: 'file-text', check: true },
          { title: 'Solde disponible', detail: 'Mis à jour', icon: 'heart-pulse' },
        ] },
      ],
    },
    {
      kicker: 'MON HISTORIQUE',
      description: "Illustration fictive : l'historique des prestations de l'assurée.",
      blocks: [
        { kind: 'rows', items: [
          { title: 'Analyses', detail: 'Réglée', icon: 'file-text', check: true },
          { title: 'Consultation', detail: 'Réglée', icon: 'stethoscope', check: true },
          { title: 'Pharmacie', detail: 'Remboursée', icon: 'file-text', check: true },
        ] },
      ],
    },
  ],
} as const satisfies Record<'web' | 'app', readonly Screen[]>;
