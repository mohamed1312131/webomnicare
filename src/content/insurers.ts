import { doctorJoin } from './doctors';
import { formErrors } from './form-feedback';
import type { HomeStatus } from './home';
import type { InsurerScreenKey } from './screens';

export const insurersHref = '/assureurs/';
export const insurerFormId = 'demonstration';
const pending = '[À confirmer]';

export type InsurerIcon =
  | 'shield-check' | 'smartphone' | 'building' | 'credit-card' | 'wallet' | 'chart' | 'alert'
  | 'headset' | 'eye' | 'key' | 'receipt' | 'briefcase' | 'activity' | 'history' | 'watch'
  | 'syringe' | 'qr-code' | 'layers' | 'search' | 'users' | 'bell' | 'file-text' | 'lock'
  | 'heart-pulse' | 'stethoscope' | 'calendar' | 'hospital' | 'pill' | 'flask' | 'scan' | 'umbrella';

export interface InsurerFeature {
  text: string;
  status: HomeStatus;
}

export interface InsurerGroup {
  icon: InsurerIcon;
  title: string;
  features: readonly InsurerFeature[];
}

export interface InsurerProduct {
  // Anchor of the product section and value of the form's « Solution souhaitée ».
  id: string;
  icon: InsurerIcon;
  name: string;
  audience: string;
  title: string;
  text: string;
  cta: string;
}

// Source: the CEO brief « Assureurs » (2026-12-22). Every visible text below comes from it;
// the short lines the brief does not give are marked TO CONFIRM BY CEO. Screens show
// fictional figures only and are labelled « Données fictives » on the page.
const products = [
  {
    id: 'tpa',
    icon: 'shield-check',
    name: 'OmniCare TPA',
    audience: "Compagnies d'assurance",
    title: 'Optimisez la gestion de vos prestations.',
    text: "Une solution de gestion déléguée pour digitaliser, automatiser et piloter vos opérations d'assurance santé.",
    cta: 'Découvrir OmniCare TPA',
  },
  {
    id: 'omnicare-plus',
    icon: 'smartphone',
    name: 'OmniCare+',
    audience: 'Assurés et bénéficiaires',
    title: 'Simplifiez le quotidien de vos assurés.',
    text: "Une expérience digitale qui permet à vos assurés de comprendre leur couverture, d'accéder aux soins et de suivre leurs remboursements.",
    cta: 'Découvrir OmniCare+',
  },
  {
    id: 'omnicare-360',
    icon: 'building',
    name: 'OmniCare 360',
    audience: 'Entreprises et directions RH',
    title: 'Offrez une nouvelle dimension à vos contrats collectifs.',
    text: 'Un espace dédié aux entreprises pour accompagner la prévention, le bien-être et le suivi des indicateurs de santé collectifs.',
    cta: 'Découvrir OmniCare 360',
  },
] as const satisfies readonly InsurerProduct[];

const feature = (text: string, status: HomeStatus = 'disponible'): InsurerFeature => ({ text, status });

export const insurers = {
  title: 'Assureurs : TPA et solutions santé en Tunisie',
  description: "OmniCare TPA, OmniCare+ et OmniCare 360 : un écosystème digital qui relie assureurs, entreprises, professionnels de santé et assurés en Tunisie.",
  soon: 'Bientôt',
  demoData: 'Données fictives',
  // TO CONFIRM BY CEO: labels of the expanders that hold the full lists.
  allFeatures: 'Voir toutes les fonctionnalités',
  hero: {
    imageAlt: "Illustration des solutions OmniCare pour l'assurance santé : un tableau de bord OmniCare TPA sur ordinateur, l'application OmniCare+ sur téléphone, OmniCare 360 sur tablette et une carte d'assuré avec code QR, avec des données fictives.",
    title: "Réinventons ensemble l'assurance santé.",
    lead: 'Un écosystème digital qui connecte assureurs, entreprises, professionnels de santé et assurés pour une gestion plus simple, plus transparente et plus efficace.',
    doors: [
      { label: 'Demander une démonstration', href: `#${insurerFormId}` },
      { label: 'Découvrir nos solutions', href: '#solutions' },
    ],
    // TO CONFIRM BY CEO: the detail line under each value proposition.
    facts: [
      { title: 'Gestion digitalisée', detail: 'Prises en charge et remboursements en ligne' },
      { title: 'Réseau de soins connecté', detail: 'Médecins, pharmacies, laboratoires et cliniques reliés' },
      { title: 'Pilotage en temps réel', detail: 'Des tableaux de bord pour chaque prestation' },
    ],
  },
  solutions: {
    eyebrow: 'NOS SOLUTIONS',
    title: 'Un seul écosystème. Trois solutions complémentaires.',
    note: 'Les écrans présentés sur cette page sont des illustrations avec des données fictives.',
    items: products,
  },
  tpa: {
    eyebrow: 'OMNICARE TPA',
    title: 'Gardez le contrôle de vos prestations santé.',
    lead: 'Une gestion déléguée, une visibilité renforcée et des processus optimisés.',
    screen: 'tpa' as InsurerScreenKey,
    // The 11 features of the brief, grouped so they can be scanned. TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'file-text', title: 'Prises en charge et remboursements', features: [
        feature('Gestion des demandes de prise en charge'),
        feature('Gestion du tiers payant'),
        feature('Traitement des demandes de remboursement'),
      ] },
      { icon: 'search', title: 'Contrôles', features: [
        feature('Vérification des droits et des garanties'),
        feature('Contrôle médical et administratif'),
        feature('Détection des anomalies et prévention de la fraude'),
      ] },
      { icon: 'wallet', title: 'Réseau et paiements', features: [
        feature('Gestion du réseau de soins'),
        feature('Automatisation des ordres de paiement après validation'),
        feature('Suivi des flux financiers'),
      ] },
      { icon: 'chart', title: 'Pilotage', features: [
        feature('Tableaux de bord et reporting en temps réel'),
        feature('Traçabilité et historique des opérations'),
      ] },
    ] satisfies readonly InsurerGroup[],
    control: {
      title: 'Vous gardez la main',
      text: "Vous fixez les délégations et les règles de validation. OmniCare traite chaque dossier selon ces règles, et vos équipes gardent la visibilité sur chaque décision.",
    },
    cta: 'Découvrir notre solution TPA',
  },
  member: {
    eyebrow: 'OMNICARE+',
    title: 'Votre assurance santé, toujours à portée de main.',
    lead: 'Une expérience pensée pour vos assurés et leurs familles.',
    screen: 'member' as InsurerScreenKey,
    activation: "OmniCare+ s'active dans l'application OmniCare, pour les assurés éligibles.",
    // TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'credit-card', title: 'Ma couverture', features: [
        feature("Carte d'assurance digitale"),
        feature('Consultation des garanties'),
        feature('Plafonds et soldes disponibles'),
      ] },
      { icon: 'stethoscope', title: 'Mes soins', features: [
        feature('Recherche de professionnels de santé conventionnés'),
        feature('Tiers payant selon les garanties du contrat'),
        feature('Accès au passeport médical personnel'),
      ] },
      { icon: 'file-text', title: 'Mes demandes', features: [
        feature('Demandes de prise en charge'),
        feature('Demandes de remboursement'),
        feature('Suivi des dossiers en temps réel'),
      ] },
      { icon: 'users', title: 'Ma famille et mon historique', features: [
        feature('Gestion des bénéficiaires et des ayants droit'),
        feature('Notifications et historique des prestations'),
      ] },
    ] satisfies readonly InsurerGroup[],
    card: {
      // The physical card drawn on the page (fictional member).
      product: 'OmniCare+',
      name: 'Amira Ben Salah',
      plan: 'Contrat famille',
      number: 'N° 0000 0000 00',
      description: "Illustration fictive de la carte d'adhérent OmniCare+ avec son code QR.",
    },
    extras: [
      {
        icon: 'qr-code',
        title: "Une carte d'adhérent avec code QR",
        // TO CONFIRM BY CEO
        text: "Pour les assurés qui n'utilisent pas de smartphone : la carte OmniCare+ les identifie chez le professionnel de santé.",
      },
      {
        icon: 'headset',
        title: 'Assistance et service client',
        // TO CONFIRM BY CEO
        text: 'Une équipe qui répond aux questions sur la couverture, les démarches et le suivi des dossiers.',
      },
    ] satisfies readonly { icon: InsurerIcon; title: string; text: string }[],
    cta: "Découvrir l'expérience assuré",
  },
  company: {
    eyebrow: 'OMNICARE 360',
    title: 'Une vision à 360° de la santé en entreprise.',
    lead: 'Accompagnez vos entreprises clientes dans leurs stratégies de prévention et de bien-être au travail.',
    views: [
      { id: 'rh', label: 'Espace Ressources Humaines', screen: 'hr' as InsurerScreenKey },
      { id: 'direction', label: 'Espace Direction Générale', screen: 'direction' as InsurerScreenKey },
    ],
    viewsLabel: 'Choisir un espace',
    // TO CONFIRM BY CEO: group titles.
    groups: [
      { icon: 'activity', title: 'Indicateurs collectifs', features: [
        feature("Vue d'ensemble des indicateurs de santé collectifs"),
        feature("Évolution de l'absentéisme"),
        feature('Analyse agrégée des arrêts de travail'),
        feature('Tendances saisonnières'),
      ] },
      { icon: 'syringe', title: 'Prévention et bien-être', features: [
        feature('Campagnes de prévention et de vaccination'),
        feature('Organisation des bilans de santé'),
        feature('Indicateurs de bien-être au travail'),
        feature('Suivi de la participation aux programmes de prévention'),
      ] },
      { icon: 'chart', title: 'Rapports', features: [
        feature('Rapports personnalisés pour les entreprises'),
        feature('Indicateurs collectifs issus des objets connectés, en option', 'bientot'),
      ] },
    ] satisfies readonly InsurerGroup[],
    privacy: {
      title: 'Des données collectives, jamais individuelles',
      points: [
        'Des indicateurs agrégés uniquement',
        'Un seuil minimal de personnes par groupe',
        'Des accès selon le rôle de chacun',
        "Aucun accès de l'employeur aux dossiers médicaux, diagnostics, ordonnances ou données biométriques personnelles",
      ],
    },
    value: 'Renforcez la fidélisation de vos entreprises clientes en leur proposant des services de prévention à forte valeur ajoutée.',
    cta: 'Découvrir OmniCare 360',
  },
  network: {
    eyebrow: 'RÉSEAU DE SOINS',
    title: 'Un réseau de soins au cœur de votre assurance.',
    lead: "OmniCare relie chaque acteur du parcours, du rendez-vous médical au règlement de la prestation.",
    centre: 'OmniCare',
    hint: 'Choisissez un acteur pour voir son rôle.',
    // TO CONFIRM BY CEO: the one-line role of each actor.
    nodes: [
      { id: 'medecins', icon: 'stethoscope', label: 'Médecins', text: 'Consultent, prescrivent et transmettent les demandes de prise en charge.' },
      { id: 'cliniques', icon: 'hospital', label: 'Cliniques', text: 'Accueillent les assurés et transmettent leurs factures en ligne.' },
      { id: 'pharmacies', icon: 'pill', label: 'Pharmacies', text: 'Délivrent les traitements en tiers payant selon les garanties.' },
      { id: 'laboratoires', icon: 'flask', label: 'Laboratoires', text: 'Réalisent les analyses prescrites et partagent leurs factures.' },
      { id: 'radiologie', icon: 'scan', label: 'Centres de radiologie', text: "Réalisent les examens d'imagerie dans le même parcours." },
      { id: 'assures', icon: 'users', label: 'Assurés', text: 'Suivent leur couverture, leurs soins et leurs remboursements.' },
      { id: 'entreprises', icon: 'building', label: 'Entreprises', text: 'Pilotent la prévention avec des indicateurs collectifs.' },
      { id: 'assureurs', icon: 'umbrella', label: "Compagnies d'assurance", text: 'Fixent les règles et gardent la visibilité sur chaque prestation.' },
    ] satisfies readonly { id: string; icon: InsurerIcon; label: string; text: string }[],
    map: {
      title: 'Une ambition nationale',
      text: 'Le réseau de soins se construit progressivement, région par région, avec les professionnels de santé.',
      description: 'Carte de la Tunisie, illustrative, sans indication de couverture.',
    },
  },
  journey: {
    eyebrow: 'COMMENT ÇA MARCHE',
    title: 'Du premier rendez-vous au règlement de la prestation.',
    devicesLabel: "Le parcours vu par l'assureur, sur ordinateur, et par l'assuré, sur son téléphone",
    webTag: 'Assureur',
    appTag: 'Assuré',
    // One row per step: the laptop shows the insurer's side, the phone the insured member's
    // side (screens in journeyScreens, same order). TO CONFIRM BY CEO: `who` and `text`.
    steps: [
      { who: 'Professionnel de santé', title: "Identification de l'assuré", text: 'Carte digitale ou carte OmniCare+ avec code QR.' },
      { who: 'OmniCare', title: 'Vérification des garanties', text: 'Droits et plafonds vérifiés selon le contrat.' },
      { who: 'Professionnel de santé', title: 'Consultation et demande de prise en charge si nécessaire', text: 'Le professionnel de santé transmet la demande en ligne.' },
      { who: 'Assureur', title: 'Validation selon les règles du contrat', text: 'Accord direct ou contrôle, selon vos règles.' },
      { who: 'Professionnel de santé', title: 'Transmission de la facture', text: 'Le prestataire envoie sa facture, sans papier.' },
      { who: 'OmniCare', title: 'Contrôle et validation du règlement', text: 'Contrôle médical et administratif avant paiement.' },
      { who: 'OmniCare', title: 'Paiement et rapprochement bancaire', text: 'Ordre de paiement émis, puis rapproché.' },
      { who: 'Assureur', title: 'Suivi et reporting', text: 'Chaque étape reste visible dans vos tableaux de bord.' },
    ],
    // TO CONFIRM BY CEO: the whole out-of-network journey.
    outside: {
      title: 'Et hors réseau ?',
      lead: "Pour les soins hors réseau, l'assuré envoie lui-même sa demande de remboursement.",
      steps: [
        { title: 'Soins hors réseau', text: "L'assuré consulte et règle lui-même ses soins." },
        { title: 'Envoi de la demande', text: "Il dépose sa demande et ses justificatifs dans l'application." },
        { title: 'Contrôle du dossier', text: 'Vérification des garanties et des justificatifs.' },
        { title: 'Remboursement', text: 'Remboursement selon les garanties du contrat.' },
        { title: 'Suivi', text: "L'assuré suit son dossier et reçoit une notification." },
      ],
    },
  },
  trust: {
    eyebrow: 'SÉCURITÉ ET CONFIANCE',
    title: 'La confiance au cœur de notre technologie.',
    // TO CONFIRM BY CEO: the one-line explanation of each point.
    items: [
      // The first four show; the others open with « Voir tous les principes ».
      { icon: 'shield-check', title: 'Protection des données personnelles', text: 'Chaque donnée est traitée pour un usage précis.' },
      { icon: 'heart-pulse', title: 'Confidentialité des données médicales', text: 'Les informations médicales restent réservées aux professionnels autorisés.' },
      { icon: 'layers', title: 'Séparation des espaces médicaux et assurantiels', text: "L'assureur voit ce qu'il faut pour régler, pas le dossier médical." },
      { icon: 'history', title: 'Traçabilité des opérations', text: 'Chaque action est enregistrée et peut être retracée.' },
      { icon: 'lock', title: 'Chiffrement des données', text: 'Les données sensibles sont chiffrées.' },
      { icon: 'key', title: 'Gestion des accès par profil', text: 'Chaque utilisateur ne voit que ce que son rôle permet.' },
      { icon: 'eye', title: 'Contrôle des accès aux informations sensibles', text: 'Les accès aux informations sensibles sont limités et contrôlés.' },
    ] satisfies readonly { icon: InsurerIcon; title: string; text: string }[],
    link: { label: 'Notre approche de la sécurité', href: '/securite/' },
    shown: 4,
    more: 'Voir tous les principes',
  },
  final: {
    title: "Construisons ensemble l'assurance santé de demain.",
    lead: "Découvrez comment OmniCare peut accompagner la transformation digitale de votre compagnie d'assurance.",
    secondary: { label: 'Contacter notre équipe', href: '/contact/' },
  },
};

export const insurerForm = {
  // Read by screen readers as the form's name; the section title is the final call to action.
  label: 'Demande de démonstration',
  lead: 'Présentez votre compagnie en quelques lignes. Notre équipe vous recontacte pour organiser une démonstration.',
  notice: 'Ne partagez aucune information médicale dans ce formulaire.',
  fields: {
    name: 'Nom et prénom',
    company: "Compagnie d'assurance",
    role: 'Fonction',
    email: 'Adresse e-mail professionnelle',
    phone: 'Numéro de téléphone',
    solution: 'Solution souhaitée',
    message: 'Message (facultatif)',
    consent: "J'accepte que mes informations soient utilisées pour étudier ma demande.",
  },
  solutions: [
    ...products.map(({ id, name }) => ({ value: id, label: name })),
    { value: 'toutes', label: 'Les trois solutions' },
    { value: 'a-definir', label: 'Je ne sais pas encore' },
  ],
  choose: 'Choisir',
  phoneHint: doctorJoin.phoneHint,
  privacy: 'Politique de confidentialité',
  submit: 'Planifier une démonstration',
  pending,
  errors: { ...formErrors, phone: doctorJoin.errors.phone },
  unavailable: 'Les demandes en ligne ouvrent bientôt. Écrivez-nous à support@omnicare.tn.',
};
