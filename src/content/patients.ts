import { home, homeClosing, journey } from './home';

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
  faqTitle: homeClosing.faq.title,
  faq: homeClosing.faq.items.filter((_, index) => index !== 2),
};
