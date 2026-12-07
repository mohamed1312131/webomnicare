# SEO rules (omnicare.tn)

1. Every page is pre-rendered HTML. No content that only appears after JavaScript.

2. Every page passes the Seo component: unique title (15–65 chars, ends with « | OmniCare »), unique French description (70–160 chars) that says what the page offers, canonical URL with trailing slash.

3. One <h1> per page with the main search words in natural French (e.g. « Trouvez un médecin en Tunisie »). Headings in order (h1 → h2 → h3), never skipped for style.

4. French URL slugs, lowercase, hyphens, no accents: /medecins/, /patients/, /securite/, /aide/, /a-propos/, /medecins/rejoindre/. Reserved for later: /medecins/{specialite}/{ville}/ and /medecin/{prenom-nom}-{id}/. Never change a published URL without a 301 redirect.

5. Write for Tunisian patients first: words they type (« médecin », « rendez-vous », « dossier médical », « cardiologue », « Tunis », « Sfax », « Sousse »), but never keyword lists, hidden text or repeated phrases.

6. Never create near-empty pages made only to rank (doorway pages). A « spécialité à ville » page exists only when it lists real doctors.

7. Internal links: every page reachable in ≤ 3 clicks from the home page, with descriptive link text (not « cliquez ici »).

8. Images: explicit width/height, AVIF/WebP, descriptive French alt (empty alt only for decoration).

9. Structured data: Organization and WebSite on every page. No fake ratings, no FAQPage, no medical claims in structured data.

10. Performance is SEO: LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile 4G.

11. noindex: /styleguide/, /404, /medecins/merci/, /verifier/, and the whole site while PUBLIC_INDEXING is not "true".

12. lang="fr" now; Arabic and English later with hreflang alternates and the same page structure.