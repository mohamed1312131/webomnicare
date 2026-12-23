// English draft translation of ../shots.ts — TO REVIEW BY A FLUENT READER before launch. Keep the structure identical to the French file.
import type { ImageMetadata } from 'astro';
import type { PatientScreenKey } from '../screens';

// Captures of the real patient app for /patients/, taken by OmniCare-AppShowcase
// (tool/showcase/capture.mjs → src/assets/app/patient/<name>.png). The people, doctors and
// medical details in them are fictional sample data, and the portraits are computer-generated
// faces of people who do not exist. A missing file falls back to the drawing.
export interface AppShot {
  src: ImageMetadata;
  description: string;
}

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/app/patient/*.png', { eager: true });

function shot(name: string, description: string): AppShot | undefined {
  const file = files[`../../assets/app/patient/${name}.png`];
  return file ? { src: file.default, description: `Screenshot of the OmniCare app with sample data: ${description}` } : undefined;
}

// « Comment ça marche »: one capture per step, by the step's screen key.
export const patientStepShots: Partial<Record<PatientScreenKey, AppShot>> = {
  account: shot('signup-start', 'the first step of creating the patient account.'),
  share: shot('record-sharing-top', 'the settings for sharing the medical record with doctors.'),
  family: shot('family-list', 'loved ones brought together in a single account.'),
  search: shot('search-results', 'searching for a doctor, with the next availabilities.'),
  booking: shot('booking-slots', 'choosing an appointment time.'),
  documents: shot('record-documents', 'the medical documents received after consultations.'),
  familyDay: shot('health-family', 'a child’s day of treatments in Ma Santé.'),
  reminder: shot('health-taken', 'a dose logged as “Taken” in Ma Santé.'),
};

// Feature sections, by feature id (patients.features).
export const patientFeatureShots: Record<string, AppShot | undefined> = {
  dossier: shot('record-overview-top', 'the identity section of the medical passport with the QR code button.'),
  consultations: shot('record-history', 'a consultation with its diagnosis, follow-up and documents.'),
  'ma-sante': shot('health-week', 'the week of treatments in Ma Santé.'),
  rappels: shot('health-reminders', 'the treatment reminder settings.'),
  famille: shot('record-family-selector', 'choosing a family member’s medical record.'),
  medecin: shot('doctor-detail', 'a doctor’s profile with their next availability.'),
  'rendez-vous': shot('booking-review', 'reviewing an appointment request before sending it.'),
  urgences: shot('urgent-doctors', 'the doctors available nearby for an urgent request at the practice.'),
  compte: shot('profile-security', 'the account security and privacy settings.'),
};

// Doctor page (/medecins/, CTO request of 2026-12-10). Two sources, both on fictional sample data:
// `web-*` = captures of the real web dashboard, taken by OmniCare-DashShowcase (tool/showcase);
// `phone-*` = screens of the doctor mobile app's design (G-20), rendered by
// OmniCare-AppShowcase/tool/doctor-design. The only portrait is the sample doctor's own.
const doctorFiles = import.meta.glob<{ default: ImageMetadata }>('../../assets/app/doctor/*.png', { eager: true });

function doctorShot(name: string, description: string): AppShot | undefined {
  const file = doctorFiles[`../../assets/app/doctor/${name}.png`];
  const intro = name.startsWith('web-')
    ? 'Screenshot of the OmniCare dashboard on a computer, with sample data: '
    : 'Preview of the OmniCare mobile app for doctors, with sample data: ';
  return file ? { src: file.default, description: intro + description } : undefined;
}

// « Une journée avec OmniCare »: the computer and the phone of each row, by the row's id (doctors.day).
export const doctorDayShots: Record<string, { web?: AppShot; app?: AppShot }> = {
  today: { web: doctorShot('web-home', 'today’s home screen.'), app: doctorShot('phone-agenda-jour', 'today’s agenda.') },
  secretary: { web: doctorShot('web-calendar-new', 'creating an appointment in the calendar.'), app: doctorShot('phone-patient-fiche', 'a patient’s file.') },
  waiting: { web: doctorShot('web-waiting-room', 'the live waiting room.'), app: doctorShot('phone-main', 'the home screen with a patient who has arrived.') },
  record: { web: doctorShot('web-patient-linked', 'the file of a patient whose record is waiting for their consent.'), app: doctorShot('phone-dossier-patient', 'the record shared by a patient, read-only.') },
  consultation: { web: doctorShot('web-consultation', 'a consultation being entered.'), app: doctorShot('phone-consultation-remplie', 'a consultation being entered.') },
  prescription: { web: doctorShot('web-consultation-done', 'a finished consultation with its signed prescription.'), app: doctorShot('phone-consultation-terminee', 'a finished consultation with its documents.') },
  delay: { web: doctorShot('web-calendar', 'the week in the calendar.'), app: doctorShot('phone-agenda-mois', 'the month in the agenda.') },
  requests: { web: doctorShot('web-requests', 'the appointment requests to handle.'), app: doctorShot('phone-demande-detail', 'an appointment request to accept.') },
};

// Feature sections, by feature id (doctors.features).
export const doctorFeatureShots: Record<string, AppShot | undefined> = {
  agenda: doctorShot('web-calendar', 'the week’s calendar.'),
  horaires: doctorShot('web-settings-schedule', 'the standard week and the slot length.'),
  demandes: doctorShot('phone-demande-detail', 'an appointment request to accept.'),
  'salle-attente': doctorShot('web-waiting-board', 'the waiting room as a board.'),
  consultation: doctorShot('web-consultation-rx', 'the prescription of a consultation.'),
  documents: doctorShot('web-model-preview', 'the prescription template with the doctor’s letterhead.'),
  dossier: doctorShot('phone-dossier-patient', 'the record shared by a patient, read-only.'),
  patients: doctorShot('web-patients', 'the practice’s patient list.'),
  secretaire: doctorShot('web-team', 'the assistants and their permissions.'),
  profil: doctorShot('web-settings-profile', 'the doctor’s public profile.'),
  mobile: doctorShot('phone-main', 'today’s home screen.'),
  retard: doctorShot('phone-imprevu-retard', 'announcing a delay to patients.'),
  urgences: doctorShot('phone-urgence-entrante', 'an urgent request to accept.'),
};
