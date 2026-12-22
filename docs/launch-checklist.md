# Checklist de lancement OmniCare

54 éléments. Généré par `node scripts/list-placeholders.mjs`.

## Textes et valeurs à confirmer

- [ ] /medecins/, /aide/ — Combien ça coûte ? · [À confirmer] · `src/content/doctors.ts` (doctors.faq.0.answer)
- [ ] /medecins/, /aide/ — Combien de temps prend la vérification ? · [À confirmer] · `src/content/doctors.ts` (doctors.faq.3.answer)
- [ ] /medecins/rejoindre/ — Demande d'inscription médecin · [À confirmer] · `src/content/doctors.ts` (doctorJoin.pending)
- [ ] /, /patients/, /aide/ — Dans quelles villes ? · [À confirmer] · `src/content/home.ts` (homeClosing.faq.items.3.answer)
- [ ] / — Demande de démonstration · [À confirmer] · `src/content/insurers.ts` (insurerForm.pending)
- [ ] /confidentialite/ — Responsable du traitement · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.0.text)
- [ ] /confidentialite/ — Données collectées · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.1.text)
- [ ] /confidentialite/ — Finalités · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.2.text)
- [ ] /confidentialite/ — Base légale et consentement · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.3.text)
- [ ] /confidentialite/ — Destinataires · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.4.text)
- [ ] /confidentialite/ — Durée de conservation · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.5.text)
- [ ] /confidentialite/ — Sécurité · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.6.text)
- [ ] /confidentialite/ — Vos droits (loi organique n° 2004-63) · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.7.text)
- [ ] /confidentialite/ — Contact · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.0.sections.8.text)
- [ ] /conditions/ — Objet · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.0.text)
- [ ] /conditions/ — Compte · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.1.text)
- [ ] /conditions/ — Services · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.2.text)
- [ ] /conditions/ — Responsabilités · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.3.text)
- [ ] /conditions/ — Données personnelles · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.4.text)
- [ ] /conditions/ — Résiliation et suppression du compte · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.5.text)
- [ ] /conditions/ — Droit applicable · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.1.sections.6.text)
- [ ] /conditions-professionnels/ — Objet · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.0.text)
- [ ] /conditions-professionnels/ — Inscription et vérification · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.1.text)
- [ ] /conditions-professionnels/ — Services · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.2.text)
- [ ] /conditions-professionnels/ — Obligations du professionnel · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.3.text)
- [ ] /conditions-professionnels/ — Données des patients · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.4.text)
- [ ] /conditions-professionnels/ — Tarifs · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.5.text)
- [ ] /conditions-professionnels/ — Résiliation · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.6.text)
- [ ] /conditions-professionnels/ — Droit applicable · [À compléter par le juriste] · `src/content/legal.ts` (legalPages.2.sections.7.text)
- [ ] /mentions-legales/ — Éditeur · [À confirmer] · `src/content/legal.ts` (legalPages.3.sections.0.text)
- [ ] /mentions-legales/ — Hébergeur · [À confirmer] · `src/content/legal.ts` (legalPages.3.sections.1.text)
- [ ] Toutes les pages — Supprimer mon compte · [À confirmer] · `src/content/navigation.ts` (navigation.footer.columns.3.links.5.href)
- [ ] /partenaires/ — [À confirmer] · `src/content/partners.ts` (partnerForm.pending)
- [ ] /contact/ — Contacter OmniCare · [À confirmer] · `src/content/simple-pages.ts` (contact.pending)
- [ ] /verifier/ — Vérifier une ordonnance · [À confirmer] · `src/content/simple-pages.ts` (verify.pending)

## Contenus à vérifier

- [ ] /medecins/ — Prévenir vos patients d’un retard · `bientot` · `src/content/doctors.ts`
- [ ] /medecins/ — Les demandes urgentes · `bientot` · `src/content/doctors.ts`
- [ ] /medecins/, /aide/ — Combien ça coûte ? · `masque` · `src/content/doctors.ts`
- [ ] /medecins/, /aide/ — Combien de temps prend la vérification ? · `masque` · `src/content/doctors.ts`
- [ ] / — Vos traitements, sans rien oublier · `masque` · `src/content/home.ts`
- [ ] / — homeClosing.trust · `masque` · `src/content/home.ts`
- [ ] / — homeClosing.testimonials · `masque` · `src/content/home.ts`
- [ ] / — Rapports · `bientot` · `src/content/insurers.ts`
- [ ] /partenaires/ — Des familles mieux suivies · `masque` · `src/content/partners.ts`
- [ ] /securite/ — Vous voyez qui a consulté · `bientot` · `src/content/securite.ts`
- [ ] /a-propos/ — Équipe · `masque` · `src/content/simple-pages.ts`

## Liens désactivés

- [ ] Toutes les pages — Supprimer mon compte · `aria-disabled="true"` · `src/content/navigation.ts`

## Validation et publication

- [ ] /confidentialite/ — Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`
- [ ] /conditions/ — Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`
- [ ] /conditions-professionnels/ — Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`
- [ ] /mentions-legales/ — Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`
- [ ] /cookies/ — Toujours en `noindex` jusqu’à validation juridique · `src/content/noindex.json`
- [ ] Définir `PUBLIC_INDEXING=true` au lancement · `src/components/Seo.astro`, `src/pages/robots.txt.ts`
- [ ] Ajouter le texte prévu en W5 à l’image de partage · `public/og-default.png`
