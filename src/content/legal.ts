import { site } from './site';

const placeholder = '[À compléter par le juriste]';
const pending = '[À confirmer]';
export const legalNotice = 'Document en cours de validation juridique.';

const sections = (titles: readonly string[]) => titles.map((title) => ({ title, text: placeholder }));

interface LegalPage {
  slug: string;
  title: string;
  heading: string;
  description: string;
  sections?: readonly { title: string; text: string }[];
  lead?: string;
}

export const legalPages: readonly LegalPage[] = [
  {
    slug: 'confidentialite',
    title: 'Politique de confidentialité',
    heading: 'Politique de confidentialité',
    description: 'Politique de confidentialité OmniCare. Document en cours de validation juridique.',
    sections: sections([
      'Responsable du traitement', 'Données collectées', 'Finalités', 'Base légale et consentement',
      'Destinataires', 'Durée de conservation', 'Sécurité', 'Vos droits (loi organique n° 2004-63)', 'Contact',
    ]),
  },
  {
    slug: 'conditions',
    title: "Conditions d'utilisation — patients",
    heading: "Conditions d'utilisation — patients",
    description: "Conditions d'utilisation d'OmniCare pour les patients. Document en cours de validation juridique.",
    sections: sections([
      'Objet', 'Compte', 'Services', 'Responsabilités', 'Données personnelles',
      'Résiliation et suppression du compte', 'Droit applicable',
    ]),
  },
  {
    slug: 'conditions-professionnels',
    title: "Conditions d'utilisation — professionnels de santé",
    heading: "Conditions d'utilisation — professionnels de santé",
    description: "Conditions d'utilisation d'OmniCare pour les professionnels de santé. Document en cours de validation juridique.",
    sections: sections([
      'Objet', 'Inscription et vérification', 'Services', 'Obligations du professionnel',
      'Données des patients', 'Tarifs', 'Résiliation', 'Droit applicable',
    ]),
  },
  {
    slug: 'mentions-legales',
    title: 'Mentions légales',
    heading: 'Mentions légales',
    description: "Mentions légales du site OmniCare. Document en cours de validation juridique.",
    sections: [
      { title: 'Éditeur', text: pending },
      { title: 'Hébergeur', text: pending },
      { title: 'Contact', text: site.email },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookies',
    heading: 'Cookies',
    description: "Ce site n'utilise aucun cookie de mesure d'audience ni de publicité. Document en cours de validation juridique.",
    lead: "Ce site n'utilise aucun cookie de mesure d'audience ni de publicité. Seuls des éléments strictement nécessaires à son fonctionnement peuvent être utilisés. Si cela change, nous vous demanderons votre accord.",
  },
];
