import { doctorJoin } from './doctors';
import { formErrors } from './form-feedback';
import type { HomeStatus } from './home';
import type { PartnerScreenKey } from './screens';

export const partnersHref = '/partenaires/';
export const partnerFormId = 'collaboration';
const pending = '[À confirmer]';

export type PartnerPhotoKey = 'clinic' | 'pharmacy' | 'laboratory' | 'radiology';
export type PartnerIcon = 'hospital' | 'pill' | 'flask' | 'scan' | 'umbrella';

export interface Partner {
  // Anchor of the row and value of the form's « Type de structure ».
  id: string;
  status: HomeStatus;
  icon: PartnerIcon;
  name: string;
  // Singular name, for the form.
  type: string;
  title: string;
  text: string;
  points: readonly string[];
  screen: PartnerScreenKey;
  // A photo replaces the drawn close-up when there is one (file in src/assets/brand/).
  photo?: { key: PartnerPhotoKey; alt: string };
}

// TO CONFIRM BY CEO: every line below. It only states what OmniCare already does for
// patients and doctors; nothing here announces a partner feature or names a real partner.
export const partners = {
  title: 'Partenaires santé en Tunisie',
  description: "Clinique, pharmacie, laboratoire ou centre de radiologie en Tunisie ? Découvrez OmniCare et demandez une collaboration avec notre équipe.",
  hero: {
    title: "Devenez partenaire d'OmniCare",
    lead: 'Cliniques, pharmacies, laboratoires et centres de radiologie : construisons ensemble un parcours de santé plus simple pour les familles en Tunisie.',
    doors: [
      { label: 'Demander une collaboration', href: `#${partnerFormId}` },
      { label: 'Voir les partenaires', href: '#partenaires' },
    ],
    imageAlt: "Une pharmacienne, une biologiste au microscope, un manipulateur en radiologie, une secrétaire de clinique et une responsable administrative, chacun à son poste.",
  },
  intro: {
    eyebrow: 'PARTENAIRES',
    title: 'Une place pour chaque acteur de santé',
    lead: 'OmniCare relie les patients et leurs médecins. Nous voulons construire la suite avec les autres acteurs de santé en Tunisie.',
    jump: 'Aller à',
  },
  cta: 'Demander une collaboration',
  items: [
    {
      id: 'clinique',
      status: 'disponible',
      icon: 'hospital',
      name: 'Cliniques',
      type: 'Clinique',
      title: 'Vos médecins et leurs patients, mieux reliés',
      text: "Les médecins OmniCare tiennent leur agenda, leurs demandes et leur salle d'attente au même endroit, sur ordinateur et sur mobile.",
      points: [
        "Agenda et salle d'attente, avec la secrétaire",
        'Le dossier du patient, partagé avec son accord',
        'Des ordonnances avec code QR de vérification',
      ],
      screen: 'clinic',
      photo: {
        key: 'clinic',
        alt: "À l'accueil d'une clinique, un médecin montre l'écran de l'ordinateur à une secrétaire ; au fond, un patient attend.",
      },
    },
    {
      id: 'pharmacie',
      status: 'disponible',
      icon: 'pill',
      name: 'Pharmacies',
      type: 'Pharmacie',
      title: 'Des ordonnances claires et vérifiables',
      text: "Le médecin choisit les médicaments dans la liste officielle. Chaque ordonnance OmniCare porte un code QR de vérification.",
      points: [
        "Une ordonnance tapée, facile à lire",
        'Un code QR de vérification sur chaque ordonnance',
        "Le patient la garde dans son dossier, sans la perdre",
      ],
      screen: 'pharmacy',
      photo: {
        key: 'pharmacy',
        alt: "Au comptoir d'une pharmacie, une patiente présente un code QR sur son téléphone ; la pharmacienne le scanne avec un lecteur.",
      },
    },
    {
      id: 'laboratoire',
      status: 'disponible',
      icon: 'flask',
      name: "Laboratoires d'analyses",
      type: "Laboratoire d'analyses",
      title: "Des demandes d'analyses précises",
      text: "Le médecin choisit les analyses avec leurs codes officiels. La demande arrive dans le dossier du patient, sur son téléphone.",
      points: [
        'Des analyses avec leurs codes officiels',
        'Une demande tapée, facile à lire',
        'Le patient la retrouve dans son dossier',
      ],
      screen: 'laboratory',
      photo: {
        key: 'laboratory',
        alt: "Dans un laboratoire d'analyses, une biologiste en blouse blanche travaille sur son ordinateur, à côté d'un microscope et de tubes de prélèvement.",
      },
    },
    {
      id: 'radiologie',
      status: 'disponible',
      icon: 'scan',
      name: 'Centres de radiologie',
      type: 'Centre de radiologie',
      title: 'Le dossier du patient, avec son accord',
      text: "Le dossier OmniCare réunit les documents de santé du patient. La place de l'imagerie dans ce dossier, nous voulons la construire avec vous.",
      points: [
        'Partage par code QR, par code ou sur demande',
        'Chaque accès au dossier est enregistré',
        'Le patient voit qui a consulté son dossier',
      ],
      screen: 'radiology',
      photo: {
        key: 'radiology',
        alt: "Dans une salle de radiologie, à côté de l'appareil d'imagerie, un manipulateur en tenue verte explique l'examen à une patiente.",
      },
    },
    // Insurers have their own page since 2026-12-22 (CEO): /assureurs/. Kept hidden here.
    {
      id: 'assureur',
      status: 'masque',
      icon: 'umbrella',
      name: 'Assureurs',
      type: 'Assureur',
      title: 'Des familles mieux suivies',
      text: 'Avec OmniCare, une famille suit ses rendez-vous, ses traitements et ses documents de santé dans un seul compte.',
      points: [
        'Toute la famille dans un seul compte',
        'Des rappels de traitement pour chaque proche',
        'Le patient décide qui voit son dossier',
      ],
      screen: 'insurer',
    },
  ] satisfies readonly Partner[],
};

export const partnerForm = {
  eyebrow: 'COLLABORATION',
  heading: 'Demande de collaboration',
  lead: 'Présentez votre structure en quelques lignes. Notre équipe étudie chaque demande et vous recontacte.',
  notice: 'Ne partagez aucune information médicale dans ce formulaire.',
  fields: {
    type: 'Type de structure',
    organization: 'Nom de la structure',
    firstName: 'Prénom',
    lastName: 'Nom',
    role: 'Fonction',
    email: 'E-mail professionnel',
    phone: 'Téléphone',
    governorate: 'Gouvernorat',
    message: 'Votre projet (facultatif)',
    consent: "J'accepte que mes informations soient utilisées pour étudier ma demande.",
  },
  other: 'Autre',
  choose: 'Choisir',
  phoneHint: doctorJoin.phoneHint,
  governorates: doctorJoin.governorates,
  privacy: 'Politique de confidentialité',
  submit: 'Envoyer ma demande',
  pending,
  errors: { ...formErrors, phone: doctorJoin.errors.phone },
  unavailable: 'Les demandes en ligne ouvrent bientôt. Écrivez-nous à support@omnicare.tn.',
};
