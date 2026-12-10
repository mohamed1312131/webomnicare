import type { ImageMetadata } from 'astro';
import type { PatientScreenKey } from './screens';

// Captures of the real patient app for /patients/, taken by OmniCare-AppShowcase
// (tool/showcase/capture.mjs → src/assets/app/patient/<name>.png). The people, doctors and
// medical details in them are fictional sample data, and the portraits are computer-generated
// faces of people who do not exist. A missing file falls back to the drawing.
export interface AppShot {
  src: ImageMetadata;
  description: string;
}

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/app/patient/*.png', { eager: true });

function shot(name: string, description: string): AppShot | undefined {
  const file = files[`../assets/app/patient/${name}.png`];
  return file ? { src: file.default, description: `Capture de l'application OmniCare, avec des données fictives : ${description}` } : undefined;
}

// « Comment ça marche »: one capture per step, by the step's screen key.
export const patientStepShots: Partial<Record<PatientScreenKey, AppShot>> = {
  account: shot('signup-start', 'la première étape de la création du compte patient.'),
  share: shot('record-sharing-top', 'les paramètres de partage du dossier médical avec les médecins.'),
  family: shot('family-list', 'les proches réunis dans un seul compte.'),
  search: shot('search-results', 'la recherche d’un médecin avec les prochaines disponibilités.'),
  booking: shot('booking-slots', 'le choix d’un horaire de rendez-vous.'),
  documents: shot('record-documents', 'les documents médicaux reçus après les consultations.'),
  familyDay: shot('health-family', 'la journée de traitements d’un enfant dans Ma Santé.'),
  reminder: shot('health-taken', 'une prise notée « Pris » dans Ma Santé.'),
};

// Feature sections, by feature id (patients.features).
export const patientFeatureShots: Record<string, AppShot | undefined> = {
  dossier: shot('record-overview-top', 'l’identité du passeport médical avec le bouton du code QR.'),
  consultations: shot('record-history', 'une consultation avec son diagnostic, son suivi et ses documents.'),
  'ma-sante': shot('health-week', 'la semaine de traitements dans Ma Santé.'),
  rappels: shot('health-reminders', 'les réglages des rappels de traitements.'),
  famille: shot('record-family-selector', 'le choix du dossier médical d’un membre de la famille.'),
  medecin: shot('doctor-detail', 'le profil d’un médecin avec sa prochaine disponibilité.'),
  'rendez-vous': shot('booking-review', 'la vérification d’une demande de rendez-vous avant l’envoi.'),
  urgences: shot('urgent-doctors', 'les médecins disponibles à proximité pour une demande urgente au cabinet.'),
  compte: shot('profile-security', 'les réglages de sécurité et de confidentialité du compte.'),
};

// Doctor page (/medecins/, CTO request of 2026-12-10). Two sources, both on fictional sample data:
// `web-*` = captures of the real web dashboard, taken by OmniCare-DashShowcase (tool/showcase);
// `phone-*` = screens of the doctor mobile app's design (G-20), rendered by
// OmniCare-AppShowcase/tool/doctor-design. The only portrait is the sample doctor's own.
const doctorFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/app/doctor/*.png', { eager: true });

function doctorShot(name: string, description: string): AppShot | undefined {
  const file = doctorFiles[`../assets/app/doctor/${name}.png`];
  const intro = name.startsWith('web-')
    ? 'Capture du tableau de bord OmniCare sur ordinateur, avec des données fictives : '
    : 'Aperçu de l’application mobile OmniCare pour médecins, avec des données fictives : ';
  return file ? { src: file.default, description: intro + description } : undefined;
}

// « Une journée avec OmniCare »: the computer and the phone of each row, by the row's id (doctors.day).
export const doctorDayShots: Record<string, { web?: AppShot; app?: AppShot }> = {
  today: { web: doctorShot('web-home', 'l’accueil du jour.'), app: doctorShot('phone-agenda-jour', 'l’agenda du jour.') },
  secretary: { web: doctorShot('web-calendar-new', 'la création d’un rendez-vous dans le calendrier.'), app: doctorShot('phone-patient-fiche', 'la fiche d’un patient.') },
  waiting: { web: doctorShot('web-waiting-room', 'la salle d’attente en direct.'), app: doctorShot('phone-main', 'l’accueil avec un patient arrivé.') },
  record: { web: doctorShot('web-patient-linked', 'la fiche d’un patient dont le dossier attend son accord.'), app: doctorShot('phone-dossier-patient', 'le dossier partagé par un patient, en lecture seule.') },
  consultation: { web: doctorShot('web-consultation', 'une consultation en cours de saisie.'), app: doctorShot('phone-consultation-remplie', 'une consultation en cours de saisie.') },
  prescription: { web: doctorShot('web-consultation-done', 'une consultation terminée avec son ordonnance signée.'), app: doctorShot('phone-consultation-terminee', 'une consultation terminée avec ses documents.') },
  delay: { web: doctorShot('web-calendar', 'la semaine dans le calendrier.'), app: doctorShot('phone-agenda-mois', 'le mois dans l’agenda.') },
  requests: { web: doctorShot('web-requests', 'les demandes de rendez-vous à traiter.'), app: doctorShot('phone-demande-detail', 'une demande de rendez-vous à accepter.') },
};

// Feature sections, by feature id (doctors.features).
export const doctorFeatureShots: Record<string, AppShot | undefined> = {
  agenda: doctorShot('web-calendar', 'le calendrier de la semaine.'),
  horaires: doctorShot('web-settings-schedule', 'la semaine type et la durée des créneaux.'),
  demandes: doctorShot('phone-demande-detail', 'une demande de rendez-vous à accepter.'),
  'salle-attente': doctorShot('web-waiting-board', 'la salle d’attente en tableau.'),
  consultation: doctorShot('web-consultation-rx', 'l’ordonnance d’une consultation.'),
  documents: doctorShot('web-model-preview', 'le modèle d’ordonnance à l’en-tête du médecin.'),
  dossier: doctorShot('phone-dossier-patient', 'le dossier partagé par un patient, en lecture seule.'),
  patients: doctorShot('web-patients', 'la liste des patients du cabinet.'),
  secretaire: doctorShot('web-team', 'les secrétaires et leurs droits.'),
  profil: doctorShot('web-settings-profile', 'le profil public du médecin.'),
  mobile: doctorShot('phone-main', 'l’accueil du jour.'),
  retard: doctorShot('phone-imprevu-retard', 'l’annonce d’un retard aux patients.'),
  urgences: doctorShot('phone-urgence-entrante', 'une demande urgente à accepter.'),
};
