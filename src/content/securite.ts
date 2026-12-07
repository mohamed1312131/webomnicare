import { journey, type HomeStatus } from './home';

interface PromiseCopy {
  title: string;
  text: string;
  status: HomeStatus;
}

export const securite = {
  title: 'Sécurité et confidentialité de vos données de santé',
  description: 'Dossier médical chiffré, accès uniquement avec votre accord, historique des consultations : comment OmniCare protège vos données de santé.',
  hero: {
    title: 'Votre dossier vous appartient',
    lead: 'Voici, en clair, comment nous protégeons vos données de santé.',
    doors: [{ label: journey.download, href: '/app/' }],
  },
  promises: [
    {
      title: 'Chiffré, avec une clé unique',
      text: 'Votre dossier médical est chiffré avec une clé propre à vous.',
      status: 'disponible',
    },
    {
      title: 'Rien sans votre accord',
      text: "Un médecin n'y accède qu'avec votre accord : code QR, code ou demande acceptée.",
      status: 'disponible',
    },
    {
      title: 'Un accès qui se ferme',
      text: "L'accès du médecin se ferme à la fin de la consultation.",
      status: 'disponible',
    },
    {
      title: 'Vous choisissez ce que vous partagez',
      text: 'Partagez section par section, et masquez une consultation ou un document.',
      status: 'disponible',
    },
    {
      title: 'Vous voyez qui a consulté',
      text: 'Accès en cours, historique des consultations de votre dossier et bouton « Signaler ».',
      status: 'bientot',
    },
    {
      title: 'Pas de téléchargement',
      text: 'Le médecin consulte votre dossier sans pouvoir télécharger vos fichiers.',
      status: 'disponible',
    },
    {
      title: 'Votre famille aussi',
      text: 'Chaque proche a son propre dossier, séparé du vôtre.',
      status: 'disponible',
    },
    {
      title: 'Votre compte sous contrôle',
      text: "Vos appareils, votre historique de connexion, et la suppression du compte avec 30 jours pour changer d'avis.",
      status: 'disponible',
    },
  ] satisfies readonly PromiseCopy[],
  doctors: {
    title: 'Pour les médecins',
    text: 'Chaque compte médecin est vérifié par notre équipe avant activation. Au plus deux appareils connectés en même temps.',
  },
  // TEXT TO BE VALIDATED BY A LAWYER
  rights: {
    title: 'Vos droits',
    text: "Vous pouvez demander l'accès à vos données ou leur correction en écrivant à support@omnicare.tn. Vos données personnelles sont protégées par la loi organique n° 2004-63.",
  },
  report: {
    title: 'Signaler un problème de sécurité',
    text: 'Vous avez repéré une faille ? Écrivez-nous à support@omnicare.tn.',
  },
};
