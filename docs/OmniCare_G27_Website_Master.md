# OmniCare — omnicare.tn official website (G-27) — Master document

_Version 1.0 · 2026-12-05 · Owner: CTO (Mechergui) · Architect: Claude · Builder: Codex_
_Everything decided, learned and built so far for the official website, in one file. Technical text in English, website copy in French._

---

## Contents
1. Goal and status
2. Security architecture (website ↔ backend ↔ database)
3. Market research: similar platforms by country
4. What we learned from Neko Health (live review)
5. Patient and professional workflows (checked against the specs)
6. Feature inventory and final French copy
7. UX/UI of the key sections
8. Site map: homepage top to bottom + all pages
9. Website design system (tokens, type, layout, motion, components)
10. Truth and copy rules
11. Build setup (folder, stack, files, checks, agent rules)
12. SEO plan
13. Roadmap and build log
14. Decision log
15. Lessons learned (process and tooling)
16. Open items and next steps
17. Sources

---

## 1. Goal and status

```
GOAL G-27: Official website omnicare.tn with a "join us" request for doctors
Deliverables (CTO's words):
  1. Build the omnicare.tn official website
  2. Doctor sends a request to join from the website            (backend flow exists)
  3. Request goes to the OmniCare admin, who checks and approves (exists)
  4. Once approved, the doctor gets an email to set his password (exists)
  5. Protect the database and backend from the website while keeping the connection
  6. SEO: Google must find OmniCare and show it to Tunisians searching for a doctor
     (CTO, 2026-12-05: « the most important part »)
Done when: the site is validated by the CTO in the browser (W0–W9);
then the join form is wired to the protected endpoint (deliverable 5);
SEO: every page passes the SEO check now; real ranking for « [spécialité] [ville] »
needs the doctor directory pages (phase S2).
```

| # | Deliverable | Status (2026-12-05) |
|---|---|---|
| 1 | Website | Building: W0–W2b done (scaffold, tokens, 17 components, header, footer, 404, Neko alignment). Next: N-1 Neko study → W2c → W3 home page |
| 2–4 | Join request → admin approval → set-password email | Built in the backend (CTO confirmed end to end). CNOM API check = V2 |
| 5 | Protect DB/backend | Designed (section 2). Built after the website is validated (next roadmap) |
| 6 | SEO | Technical foundation done and checked on every page. Directory pages (S2) after launch |

**Visual source of truth (CTO, 2026-12-05): Neko Health** for UX/UI and motion. Brand tokens come from the OmniCare app design system.

---

## 2. Security architecture (deliverable 5)

**Core principle: the website never connects to the database.** It holds no DB password and has no network path to PostgreSQL. It sends one kind of message only: "here is an application".

```
Visitor
  │
  ▼
omnicare.tn  ── static site (Cloudflare Pages). No server, no secrets, no DB.
  │  only 1 call: POST form + Turnstile token
  ▼
Cloudflare WAF + rate limit
  ▼
api.omnicare.tn  POST /public/v1/doctor-applications   ← write-only, nothing else public
  │  checks the captcha, validates fields, saves status PENDING, always answers 202
  ▼
PostgreSQL (private network, no public port)   ← MRS never involved: not medical data
  ▲
admin dashboard (separate app, MFA, behind Cloudflare Access)
  │  "Approuver" = audited action → reuses the existing "admin creates doctor" code
  ▼
Email "Créer mon mot de passe" (single-use link) → doctor logs in
```

### Protection layers, outside in
1. **Static site.** No server and no database means almost nothing to hack. Security headers: CSP (no inline scripts), HSTS, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options`, `frame-ancestors 'none'`.
2. **Cloudflare WAF in front of the API**, plus a rate limit on the one public route (e.g. 5 requests per IP per hour).
3. **Turnstile captcha verified server-side.** The widget alone protects nothing; the backend must call Siteverify. The secret key stays on the backend.
4. **A narrow endpoint.** Write-only, strictly validated, size-limited, honeypot field. It always gives the same answer « Demande reçue », even for duplicates, so nobody can use it to discover which emails exist.
5. **Applications are not accounts.** A separate `doctor_applications` table in its own module. No user account exists until an admin approves, so spam becomes junk rows in a queue, never accounts that can log in.
6. **Approval reuses one path.** The same "admin creates doctor" code as G-11 part 2 (phone required), so there is a single account-creation path to secure. Audited.
7. **Set-password link, never a password in the email.** Long random token, stored hashed, single use, one valid link at a time, expiry about 72 h for an invitation (unless ADR-002 sets another value).
8. **Admin not on the public internet.** Behind Cloudflare Access with MFA. The website has no admin pages.

### Options rejected
- Website connected directly to the DB: one bug exposes the whole DB.
- WordPress or any site with its own backend: far bigger attack surface for brochure pages.
- Separate intake microservice with its own DB: more isolation, but a new service for a 6-person team.

### Recommended decisions (deliverable 5, to confirm when that roadmap starts)
1. Static site in its own folder/repo, hosted on Cloudflare Pages, no backend of its own.
2. New `applications` module in Spring with its own table; no reads of the users tables.
3. Applicant confirms their email before the request reaches the admin queue.
4. No document upload on the public site in V1 (name, phone, email, specialty, CNOM number only). Diploma or CNOM card requested after approval, inside the logged-in dashboard.
5. « Refuser » sends a polite generic email; non-approved applications deleted after 6 months (Law 2004-63); unticked consent checkbox + privacy notice on the form (needs legal confirmation).

**CNOM:** V1 = admin approves by hand. V2 = automatic CNOM API check before the admin sees the request. Same flow, no rework.

**Only dynamic exceptions to the static site:** the join form, the contact form, and later /verifier (read-only: doctor name + valid / cancelled, never patient data). Each goes through its own narrow endpoint with WAF + rate limit + Turnstile and gets a security review.

---

## 3. Market research: similar platforms by country

### Tunisia (direct competitors)
- **Med.tn:** market leader. Free search and booking for patients, questions to doctors, pharmacies nearby. Doctors pay for « Med Pro » (visibility, online booking).
- **DabaDoc:** Moroccan, live in Tunisia, Morocco, Algeria, Nigeria, South Africa. Majority owned by Orange and AXA: a well-funded competitor in our market.
- Smaller: Allo-docteur.com.tn, lerdvmedical.tn, tunisiemedicale.com.

### Europe
- **France: Doctolib** (also Germany, Italy). The reference for trust and search.
- **Docplanner group:** ZnanyLekarz (Poland), Doctoralia (Spain, Latin America), MioDottore (Italy), DoktorTakvimi (Turkey), jameda (Germany). 13 countries.

### Middle East and Africa
- **Vezeeta** (Egypt, Saudi Arabia, Jordan, Lebanon, Kenya, Nigeria): real fee shown, SMS reminders, Arabic + English. Good reference for our market.
- **Okadoc** (UAE): full Arabic right-to-left layout. Reference for ADR-016.

### Rest of the world
- **Zocdoc** (USA) · **Practo** (India: booking, medicines, lab tests, records in one, close to the OmniCare ecosystem idea) · **HealthEngine** (Australia) · **Halodoc** (Indonesia: home visits, insurance).

### European brands known for design (UX/UI pass)
| Tier | Brand | What to borrow |
|---|---|---|
| 1 | **Alan** (France) | Warm, human tone; simple illustrations; explaining a complex product in plain words |
| 1 | **Kry** (Sweden → UK, France) | Short « how it works in 3 steps »; trust through official approvals |
| 1 | **Neko Health** (Sweden, UK, US) | White space, very few words, scroll storytelling (**chosen as source of truth**) |
| 1 | **Doctolib** | Search bar, trust |
| 2 | Qare (France) | Trust facts shown up front (price, data hosting) |
| 2 | Doktor.se, Min Doktor (Sweden) | App-first flows, symptom questionnaire |
| 2 | ottonova (Germany) | Compact security block on the homepage |
| 2 | jameda, Doctoralia, MioDottore | « Pour les médecins » sign-up pages |

---

## 4. What we learned from Neko Health (live review, Dec 2026)

Reviewed live in a browser at 1440 px and 375 px, styles and scripts inspected.

### The big idea
**The homepage is a story you scroll through, not a stack of blocks.** Sections stay pinned while their content changes (images swap, text lights up, a circle turns). About 15,000 px long but only about 8 ideas.

### Animations, in order
| Section | What happens on scroll | Why it works |
|---|---|---|
| Hero | Photo blurs, title slides away, photo shrinks into a rounded card; nav links disappear, logo + main button stay | Attention moves from emotion to information |
| Background | Shifts slowly from white to warm cream | Warm, not clinical |
| 4 service cards | Muted video loop plays only on hover | Motion only when asked |
| Statement paragraph | Text lights up grey → black word by word | Forces slow reading of the key message |
| « Why choose Neko? » | Split screen: left photo changes, right side steps through 3 tabs with a moving underline | 3 ideas in one screen |
| Scan → Act → Improve | Big circle with a glow; a dot travels the circle; centre text changes per step | A process you can see (their best moment) |
| Quote, locations | Static and calm | Rest after motion |
| Footer | Rounded light panel resting on a dark base | Memorable ending |

Details: text marquee (~50 s loop); transitions of 0.5 s on `transform` and `opacity` with `cubic-bezier(0.32, 0.72, 0, 1)`; pinned scenes = `position: sticky` + `height: 100svh` in tall wrappers; no heavy animation library (Next.js).

### Visual system
- Serif display titles (~64 px) + plain sans body. The contrast is part of the premium feel.
- White, warm cream, near-black text, **one** accent colour used only for the main button; dark navy only in the footer.
- Large rounded corners everywhere; one sentence per block; lots of white space; the main button repeated after almost every section.

### From the hero screenshot (CTO, 2026-12-05)
- Thin **announcement bar** on top (« Opening December 9. Join the waitlist »).
- Header **transparent over the hero**: logo left, **links centred** with wide gaps, CTA right with an **arrow →**.
- Full-bleed photo of a person; centred 2-line title; one lead sentence; one light button with an arrow.
- **3 facts** at the bottom of the hero separated by thin vertical lines.

### Mobile
- Floating main button at the bottom of the screen; cards stack like a deck; nav becomes a menu icon.

### Take / leave for OmniCare
**Take:** step circle (patient loop) · word-by-word light-up for one sentence · split screen with tabs/timeline · floating mobile CTA · announcement bar · transparent header over the hero · centred nav · arrow CTA · 3 facts under the hero · rounded corners · one accent colour · few words.
**Leave:** heavy autoplay video (4G phones in Tunisia) · celebrity testimonial · a 15,000 px page (aim for half) · luxury tone (OmniCare is for every Tunisian) · serif font (decided: keep Plus Jakarta Sans, lighter weights, see D-W8).

### Neko patterns adopted as website motion system (M-1…M-10)
| # | Pattern | OmniCare use | Rules |
|---|---|---|---|
| M-1 | Hero to card | Home hero | Desktop ≥ 1024 only; static on mobile |
| M-2 | Compact nav | All pages | Links fade after ~100 px scroll, return on scroll up |
| M-3 | Word-by-word light-up | One sentence per page max: « Aucun médecin ne voit votre dossier sans votre accord. » | Resting state fully dark |
| M-4 | Pinned split with tabs/timeline | Doctor path, « Une journée avec OmniCare » | Tabs clickable and keyboard reachable |
| M-5 | Step circle | Patient path Protégez → Consultez → Suivez | 3–4 steps; desktop only |
| M-6 | Media on demand | Feature cards (illustration micro-animation, no video) | No autoplay sound or long loops |
| M-7 | Card deck (mobile) | Mobile version of M-4 / M-5 | Each card fully readable on top |
| M-8 | Floating mobile CTA | « Télécharger l'application » / « Rejoindre OmniCare » | Hidden over the footer or the form |
| M-9 | Marquee | Partner/press logos, only once real and permitted | Pauses on hover and reduced motion |
| M-10 | Footer lift | White panel on the deep-teal band | — |

---

## 5. Patient and professional workflows (checked against the specs)

### Corrections made to the first draft
| First draft | Reality in the docs | On the site |
|---|---|---|
| « Upload all your previous patient data » | No import feature exists or is designed; INPDP/consent question | Left out until it becomes a goal |
| « Web + app for you and your secretary » | Web dashboard built; doctor app G-20 in progress; secretary role open (D-02, G-7) | Shown (CTO: will be finished before launch), behind a status switch |
| « Request doctors (appt and urgent) » | Urgent requests in development (G-18) | Shown, behind a status switch |
| « MRS » | Technical names never shown to users | « dossier médical sécurisé » |
| « Medical record » as step 2 | Created automatically with the account | Merged into step 1 |

### Patient workflow
1. **Créer son compte** (phone + SMS code; email + password optional; no Google login, ADR-002 v1.4). The medical record is created at the same time, empty and private.
2. **Un dossier qui vous appartient** (security):

| Promise | Source | True at launch? |
|---|---|---|
| Encrypted with a key unique to each patient | ADR-004 | Yes (Vault connection in G-14) |
| No doctor sees the record without the patient's permission (QR code, code or accepted request) | Patient-chart rules, ADR-003 | Yes |
| Access ends with the consultation | Same | Yes |
| Share section by section; hide a consultation or a document | ADR-012 | Yes |
| See who has access and who opened the record | ADR-012 transparency note | Being built (Mon compte) |
| Doctor cannot download files; screens watermarked | G-20 decisions | Yes |
| « Hébergé en Tunisie » | D-06 open (pre-prod on Railway) | **No: not on the site** |

3. **Vous et vos proches:** family members are records under the account (children, dependent parents), each with a separate record; no login of their own; an adult able to decide gets his own account (ADR-003 §11.5); removal can be undone for 30 days (ADR-004 v1.2).
4. **Trouver un médecin et réserver:** search by specialty and availability (« Aujourd'hui », « Plus tôt disponible »); request a slot, the doctor confirms; one active appointment per doctor (G-12); online cancellation up to 4 h before (G-15). Urgent requests (cabinet, domicile).
5. **La consultation et vos documents:** consultation by the doctor (official medication list, lab tests with official codes); prescription with verification QR; sick notes and certificates; everything goes into the patient's record, downloadable; follow-up arrives as a request.
6. **Ma Santé, 100 % gratuit:** today's treatments for the whole family, « Pris » / « Tout pris », reminders without medical detail, upcoming appointments. (« sans publicité » only if it is a firm business decision.)

### Professional workflow
1. **Demander à rejoindre** (form on omnicare.tn).
2. **Vérification** by the OmniCare team (CNOM API in V2).
3. **Activer son compte:** email link to create the password; web dashboard login; max 2 devices at the same time. No « double authentification » claim until professional MFA (AUTH-01) is built.
4. **Se rendre visible:** guided setup Profil → Modes et tarif → Cabinet → Horaires; visible to patients once complete.
5. **Gérer son cabinet:** agenda (day/week/month, absences); requests (accept / propose / decline); waiting room (File, Tableau, Frise du jour); patients (OmniCare + external patients created by the doctor); quick consultation (official medications and lab codes, favourites, follow-up); documents (OmniCare templates or own template with the OmniCare logo).
6. **Travaillez partout:** doctor mobile app, secretary access, urgent requests (being finished before launch).

---

## 6. Feature inventory and final French copy

**Rule (CTO, 2026-12-05):** the site shows every feature, including those being finished, because the site goes live only once they are done. **Safety net:** every card/step has a status switch in the content files (Disponible / Bientôt / Masqué), and the day before launch every card is checked against the live app.

**Never on the site until true:** import of a doctor's past patients · « Hébergé en Tunisie » (D-06) · « double authentification » for doctors (AUTH-01).

### Section « Comment ça marche »
Header: label « COMMENT ÇA MARCHE » · title « Simple pour vous. Sûr pour votre santé. »

**Patient (circle, 3 chapters)**
- **PROTÉGEZ — « Votre dossier, sous votre contrôle »**
  - « Créez votre compte » — « Avec votre numéro et un code SMS. Votre dossier médical est créé automatiquement. »
  - « Vous décidez qui le voit » — « Un médecin n'y accède qu'avec votre accord. L'accès se ferme à la fin de la consultation. »
  - « Toute la famille » — « Vos enfants et vos parents dans un seul compte, chacun avec son dossier. »
- **Light-up sentence:** « Aucun médecin ne voit votre dossier sans votre accord. » + 3 cards: « Chiffré, avec une clé unique pour vous » · « Accès fermé à la fin de la consultation » · « Vous voyez qui a consulté votre dossier »
- **CONSULTEZ — « Le bon médecin, au bon moment »**
  - « Trouvez un médecin » — « Par spécialité ou par disponibilité : aujourd'hui, ou au plus tôt. »
  - « Réservez ou demandez en urgence » — « Un rendez-vous en quelques secondes, ou une urgence au cabinet et à domicile. »
  - « Vos documents au même endroit » — « Ordonnance, analyses, arrêt de travail : tout arrive dans votre dossier. »
- **SUIVEZ — « Ma Santé, chaque jour »**
  - « Vos traitements et ceux de vos proches » — « Une seule vue pour toute la famille. »
  - « Un rappel, un geste » — « Notez « Pris » en un toucher. » + badge « 100 % gratuit »
- Button « Télécharger l'application ».

**Doctor (timeline, 5 steps)**
① « Demandez à rejoindre » — « Un formulaire court sur omnicare.tn. »
② « Vérification » — « Notre équipe vérifie votre profil avant toute activation. »
③ « Activez votre compte » — « Créez votre mot de passe depuis l'e-mail reçu. »
④ « Devenez visible » — « Profil, tarif, cabinet, horaires : un guide pas à pas. »
⑤ « Travaillez partout » — « Sur le web et sur votre téléphone, avec votre secrétaire. »
Button « Rejoindre OmniCare ».

### Section « Tout ce que vous pouvez faire »
Label « FONCTIONNALITÉS » · patient title « Toute votre santé, dans une seule application » · doctor title « Votre cabinet, plus simple chaque jour ».

**Patient: 7 cards (2 large: Mon dossier médical, Ma Santé), each opening a side panel (mobile: bottom sheet)**
1. « Mon dossier médical » — « Toute votre histoire de santé, protégée. » · Antécédents, allergies, traitements, documents et consultations · Des filtres pour tout retrouver · Partagez section par section · Masquez une consultation ou un document · Partage par code QR ou par code
2. « Ma Santé » — « Vos traitements du jour, pour toute la famille. » · Votre journée et celle de vos proches · « Pris » ou « Tout pris » en un toucher · Des rappels discrets, sans détail médical · Ma semaine en un coup d'œil · 100 % gratuit
3. « Ma famille » — « Un compte, plusieurs dossiers. » · Enfants et parents à charge · Un dossier séparé pour chacun · 30 jours pour annuler une suppression
4. « Trouver et réserver » — « Le bon médecin, au bon moment. » · Recherche par spécialité · Aujourd'hui ou au plus tôt disponible · Profil et tarif du médecin · Mes rendez-vous, rappel la veille · Annulation en ligne jusqu'à 4 h avant
5. « Urgences » — « Au cabinet ou à domicile. » · Votre demande part aux médecins disponibles près de vous · Vous choisissez parmi ceux qui acceptent · Vous décidez de partager votre dossier
6. « Consultation et documents » — « Tout arrive dans votre dossier. » · Ordonnance avec code QR de vérification · Demandes d'analyses · Arrêt de travail et certificats · Rendez-vous de suivi proposé par le médecin · Documents téléchargeables
7. « Mon compte et sécurité » — « Vous gardez la main. » · Mes appareils · Historique de connexion · Qui a consulté mon dossier, et « Signaler » · Suppression du compte, avec 30 jours pour changer d'avis

**Doctor: « Une journée avec OmniCare » (sells time saved)**
- 07:45 « Votre journée en un coup d'œil » — « Sur votre téléphone : vos rendez-vous, vos demandes, vos imprévus. »
- 08:00 « Votre secrétaire prépare tout » — « Elle gère l'agenda et l'accueil, avec les droits que vous choisissez. » _(check against D-02 / G-7 before launch)_
- 09:00 « Les patients arrivent » — « Salle d'attente en file, en tableau ou en frise du jour. »
- 10:00 « Le dossier, avec l'accord du patient » — « Accès par code QR, par code ou sur demande. Lecture seule, protégée. »
- 10:15 « Consultation en quelques minutes » — « Médicaments de la liste officielle, analyses avec codes officiels, vos favoris. »
- 10:30 « Ordonnance prête » — « Votre modèle ou le modèle OmniCare, avec code QR de vérification. »
- 12:30 « Une urgence près de vous » — « Acceptez une demande urgente au cabinet ou à domicile. »
- 14:00 « Un imprévu ? » — « Retard ou absence : OmniCare vous aide à prévenir vos patients. » _(keep vague until SMS, D-10)_
- 16:00 « Les demandes arrivent » — « Accepter, proposer un autre créneau ou refuser, en un clic. »
- 18:00 « Votre activité » — « Vos patients, vos consultations et vos honoraires, en clair. »
- Small cards: « Patients OmniCare et externes » · « Agenda jour, semaine, mois » · « Profil public et visibilité » · « Modèles de documents » · « Notifications » · « Sécurité du compte ». Button « Rejoindre OmniCare ».

---

## 7. UX/UI of the key sections

- **Two blocks per audience, one toggle.** A sticky segmented toggle « Je suis patient » | « Je suis médecin » switches both « Comment ça marche » (short: "is it easy?") and « Tout ce que vous pouvez faire » (complete: "what do I get?"). Arriving from the hero's « Je suis médecin » door opens the doctor view.
- **Patient path = loop → circle (M-5).** Dot travels Protégez → Consultez → Suivez and back, meaning "OmniCare follows you over time". Mint glow in the centre; phone frame beside it changes screen per chapter; padlock closes in chapter 1.
- **Doctor path = line → split timeline (M-4).** Laptop (web dashboard) + small phone on the left; vertical timeline on the right with a line that fills on scroll.
- **Patient features = bento grid** of 7 cards with side panel (mobile bottom sheet); chosen by the visitor, not driven by scroll.
- **Doctor features = « Une journée avec OmniCare »**, hours driving the device screens.
- **Mobile:** no pinned scenes; chapter cards stack like a deck (M-7); timelines become simple vertical lists; floating CTA (M-8).
- **Illustrated screens, not screenshots:** apps are being redone (G-26 Flutter, G-11 Angular); fake patient data looks bad on a health site. Fictional names only: Amira, Youssef, Dr Sami.
- **Reduced motion:** every final state shown statically.
- **RTL-ready** for Arabic (ADR-016): logical CSS properties, mirrored arrows and timeline.

---

## 8. Site map

### Homepage, top to bottom
| # | Block | Content |
|---|---|---|
| 0 | Announcement bar (D-W11) | « OmniCare arrive en Tunisie. » + « Médecins : demandez votre accès » → /medecins/rejoindre/ (on/off flag) |
| 1 | Navigation (sticky) | Logo · Patients · Médecins · Sécurité · Aide · « Espace médecin » · button « Télécharger l'application → » |
| 2 | Hero | Short title + one sentence + two doors « Je suis patient » / « Je suis médecin » + 3 facts (« Gratuit pour les patients » · « Médecins vérifiés » · « Dossier chiffré ») + visual per D-W12 |
| 3 | Trust band | Partner logos, labels, press: **only with written permission**; hidden otherwise |
| 4 | Comment ça marche | Patient circle / doctor timeline |
| 5 | Tout ce que vous pouvez faire | Patient bento / doctor day |
| 6 | Votre dossier vous appartient | Light-up sentence + 3 promises + link to /securite/ |
| 7 | Ma Santé band | « Ma journée » visual + « 100 % gratuit » |
| 8 | Doctor band (deep teal) | 3 benefits + « Rejoindre OmniCare » |
| 9 | Testimonials | Real, with written consent; hidden until then |
| 10 | FAQ (6) | C'est gratuit ? · Qui voit mon dossier ? · Comment un médecin rejoint OmniCare ? · Quelles villes ? · Urgences ? · Supprimer mon compte ? |
| 11 | Final call | Title + « Télécharger l'application » + « Rejoindre OmniCare » |
| 12 | Footer | Panel on teal band: logo, slogan « La santé de toute la famille, simplement. », columns Patients · Médecins · OmniCare · Légal, « Bientôt sur l'App Store et Google Play », Français (العربية, English: Bientôt), support@omnicare.tn, © 2026 OmniCare. No social links yet |

### Other pages
- **Audience:** /patients/ · /medecins/ · /medecins/rejoindre/ (join form) · /medecins/merci/ (noindex).
- **Trust and help:** /securite/ · /aide/ · /contact/ · /a-propos/.
- **Legal (needed for App Store / Google Play):** /confidentialite/ · /conditions/ · /conditions-professionnels/ · /mentions-legales/ · /cookies/ · link to the account-deletion page served by Spring (URL to confirm).
- **Practical:** /app/ (store redirect for QR codes) · 404.
- **Dynamic, later:** /verifier/ (prescription QR: doctor name + valid / cancelled only; security review) · /medecin/{prenom-nom}-{id}/ and /medecins/{specialite}/{ville}/ (SEO S2).
- **Later:** /blog (doctor-reviewed articles), /presse, /carrieres, Arabic and English.

### Footer link map (navigation.ts)
Patients: Comment ça marche (/#comment-ca-marche), Fonctionnalités (/patients/), Ma Santé (/patients/#ma-sante) · Médecins: Pourquoi OmniCare (/medecins/), Rejoindre OmniCare (/medecins/rejoindre/) · OmniCare: À propos, Sécurité, Aide, Contact · Légal: Confidentialité, Conditions patients, Conditions professionnels, Mentions légales, Cookies, Supprimer mon compte (URL pending).

---

## 9. Website design system

**Sources:** OmniCare app design system (Flutter DS-1…DS-41, Claude Design « OmniCare ») for brand tokens; website additions marked W-; motion and layout from Neko. The Angular dashboard's mint-fill buttons are **not** followed (parked difference). The early Figma prompts used a serif + mint-fill palette: **superseded** by this section.

### Logo
- Circular swirling mark with a person at the centre; gradient #075467 → #0F6F73 → #10A98F → #48B070 **only inside the logo**.
- Colour version on white or #EDFBF6; white version only on the deep-teal band #0F6F73 or darker.
- Clear space ≥ 25 % of mark width; min 24 px; never recolour, stretch, rotate, shadow.
- Wordmark « OmniCare » Plus Jakarta Sans 800.

### Colours
| Token | Value | Use |
|---|---|---|
| bg / surface | #FFFFFF | All backgrounds. No grey surfaces |
| action-primary | #0F826D | Only button fill; links; active (white text 4.74:1) |
| action-pressed | #0C6F5F | Hover/pressed |
| action-soft | #EDFBF6 | Only tinted surface (selected toggle, badges, soft bands, announcement bar) |
| on-soft / band | #0F6F73 | Text on soft (5.57:1); deep-teal band with white text (5.93:1) |
| brand-mint | #1FBF9A | Accent only: glows, progress, dots. Never text or under text |
| text / secondary / hint | #1D2939 / #475467 / #667085 | |
| border / border-input | #E4E7EC / #7D8B86 | Cards / fields, secondary button |
| danger / attention | #B91C1C (+#FEF3F2) / #92400E (+#FFFAEB) | Form errors / warnings |
| focus | #0F826D, 3 px, 2 px offset; field halo #9ED9C9 | |
| scrim | rgba(22,32,42,0.4) | Panels, sheets |
| glow (W-2) | #1FBF9A at 8–18 % radial | Behind device frames, in the step circle |

Forbidden: grey fills for disabled, light grey text (#B8C2C4), blue status, text gradients, dark mode (V1).

### Typography
- **Plus Jakarta Sans only** (400/600/700/800), self-hosted (@fontsource), `font-display: swap`. No serif (D-W8).
- **Titles at weight 600** (D-W8): display 64 px (mobile 38), −0.03 em, line 1.05 · h2 44 (30), −0.02 em · h3 24 (20).
- lead 20/18 · body-web 18/16, line 1.6 · eyebrow 13/12 uppercase +0.08 em, 600, #0F6F73 · nothing under 11 px.
- Body max 68 characters per line; titles ≤ 6 words; step text ≤ 20 words.

### Layout and shape
- Container 1200 px, 12 columns, gutter 24, side margin 24 (mobile 20). Breakpoints 390 / 768 / 1024 / 1440.
- Spacing 4-px scale; section gap 128 desktop / 72 mobile; title-to-content 48.
- Radii: field 12 · **button 14** (D-W9) · card 20 · panel 28 · sheet top 24 · pill 999 (badges and floating mobile CTA only).
- Cards: 1 px border, no shadow. Shadows only for floating things (`0 10px 30px rgba(16,24,40,0.14)`) and toasts (`0 10px 24px rgba(16,24,40,0.25)`).
- Icons: Lucide line icons, 2 px stroke; tile 48 px radius 12, #EDFBF6 with #0F6F73 icon.

### Motion
500 ms reveals, 200 ms hover/press, 150 ms toggles; `cubic-bezier(0.32, 0.72, 0, 1)`; only `transform` and `opacity` (blur on hero image only); stagger 60 ms, max 5. Pinned scenes only ≥ 1024 px. No scroll hijacking. Reduced motion mandatory.

### Components (as built, W1–W2b)
- **Header (D-W10):** 3 zones (logo · centred links, 40 px gaps · « Espace médecin » + primary button with arrow); 80 px desktop / 64 mobile; `overHero` = transparent at top, white + border after 8 px scroll; M-2 compact; mobile full-screen menu (focus trap, Escape, scroll lock, works without JS).
- **Announcement bar (D-W11):** soft mint, 14/600, scrolls away, flag in navigation.ts.
- **Buttons:** primary #0F826D / white 16/700, height 52, radius 14, hover #0C6F5F, press 0.98; secondary white + #7D8B86 border; on-band white + #0F6F73 text.
- **Audience toggle:** white track, 1 px border, radius 12; selected #EDFBF6 + #0F6F73; 48 px.
- **Feature card:** large = media first (4:3) then h3 + one line (Neko card); small = icon tile + title + line. « Bientôt » (D-W5) = text full contrast, media/icon at 40 %, pill « Bientôt ».
- **Timeline:** no visible status words (screen-reader only); action-colour line up to the active step; `activeIndex` prop for W4 scroll.
- **Accordion:** no boxes, thin dividers, question 20/600, + icon rotating to ×.
- **Footer (M-10):** white panel on the teal band; regular-weight grey links; 48 px rows on touch, tighter on desktop.
- **Mobile CTA (M-8):** fixed bottom pill, safe-area aware, hidden over the footer; main gets matching bottom padding.
- **Forms:** label above 13/600, field 48 high, radius 12, French errors under the field, consent never pre-ticked.
- **No cookie banner** while no analytics (D-W6); the /cookies/ page says so.

### Performance, accessibility (site-wide)
- Mid-range Android on 4G: LCP < 2.5 s, CLS < 0.1, INP < 200 ms, home JS < 150 KB gzip, AVIF/WebP with width/height, ≤ 2 font files above the fold.
- WCAG 2.2 AA: contrast via tokens, 3 px focus everywhere, tap targets ≥ 48 px and 8 px apart, headings in order, `lang="fr"`, alt on every image.

---

## 10. Truth and copy rules
- 100 % French at launch, plain words, no technical terms (never « MRS », « Vault », « API », « AES »).
- Every claim true on launch day; status switch per feature; pre-launch check against the live app.
- No testimonials, partner logos, labels or press without written permission. No invented numbers.
- No store badges until the app is published: « Bientôt sur l'App Store et Google Play » (D-W7). No social links until accounts exist.
- No health advice; health articles (V2) reviewed by a named doctor.
- Unknown facts written `[À confirmer]` by the builder, never invented.

---

## 11. Build setup

### Folder and agent
- Folder `omnicare/omniCareWeb`. Builder: **Codex** (VS Code extension, strong model) since W0d. Earlier attempts with opencode + a free model failed (see section 15).
- `AGENTS.md` (Codex reads it natively), rules 1–12: write only inside the folder · never open secrets (`.env*`, keys, keystores, `google-services.json`, `application*.yml/properties`, Vault/Docker secrets) · outside reading limited to brand assets and named docs · no git, no deploy, no backend · no network calls, analytics or external URLs · follow design-rules.md and seo-rules.md · never invent facts · French visible text, English code · one task at a time, then stop · no new dependency unless named · never delete or empty a working file to pass a check · proofs are real terminal output.
- Docs in the repo: `docs/design-rules.md` (copy of the website design skill), `docs/seo-rules.md`, `docs/licenses/lucide.txt`, `docs/screens/` (screenshots), `docs/reference/` (Neko study, internal only).

### Stack
| Item | Choice |
|---|---|
| Framework | Astro 7.4.14, `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'` |
| Language | TypeScript strict |
| Styles | Plain CSS + `src/styles/tokens.css` (103 tokens); colour literals allowed only in `tokens.css` and `token-values.ts` |
| Fonts | `@fontsource/plus-jakarta-sans` 5.3.0 |
| Images | Astro `<Image />` + `sharp` 0.35.6 (dev) |
| Sitemap | `@astrojs/sitemap` 3.7.7 with `filter` (not `exclude`) |
| Motion | Vanilla TypeScript + CSS |
| Content | `src/content/site.ts`, `navigation.ts`, `noindex.json` (single source), feature files with `status` |

### Key files
`astro.config.mjs` · `src/components/Seo.astro` (title, description, canonical, robots, OG, Twitter, theme-color) · `src/layouts/BaseLayout.astro` (fonts, tokens, JSON-LD `@graph` Organization + WebSite, skip link « Aller au contenu ») · `src/pages/robots.txt.ts` · `src/pages/404.astro` · `/styleguide/` (noindex) · components: Accordion, AnnouncementBar, AudienceToggle, Button, Card, Checkbox, Container, DeviceFrame, FeatureCard, Field, FieldFeedback, Icon, IconTile, Logo, MobileCta, Pill, Section, Select, SiteFooter, SiteHeader, Step, Textarea, Timeline.

### Checks (`npm run check`)
`astro check` → token test (`check-tokens.test.mjs`) → `check-tokens.mjs` (no raw colours outside token files) → `check-vars.mjs` (no undefined `var(--oc-…)`) → `astro build` → `check-seo.mjs` (lang fr, one title 15–65 with « | OmniCare » suffix off the home page, one description 70–160, one h1, heading order, canonical, OG, one valid JSON-LD, img alt + width/height, no duplicates, robots.txt, sitemap exclusions).

### How to run locally
`npm install` · `npm run dev` → http://localhost:4321/ and /styleguide/ · `npm run check` before every hand-in. The dark pill at the bottom of the page in dev is Astro's dev toolbar.

---

## 12. SEO plan (deliverable 6)
**S1 — Technical foundation (this roadmap):** pre-rendered HTML; unique title and description per page; one h1; heading order; canonical with trailing slash; `lang="fr"`; Open Graph; sitemap; robots; JSON-LD Organization + WebSite; `PUBLIC_INDEXING` flag (noindex everywhere until launch); French slugs; ≤ 3 clicks to any page; Core Web Vitals budget; noindex for /styleguide/, /404/, /medecins/merci/, /verifier/. No FAQPage markup (Google deprecated FAQ rich results). No doorway pages.

**S2 — Doctor directory (next roadmap):** doctor profiles `/medecin/{prenom-nom}-{id}/` and listing pages `/medecins/{specialite}/{ville}/` from a read-only public endpoint, rebuilt daily; only pages with ≥ 1 real doctor; doctor consent + security review. This is what makes Google show OmniCare for « cardiologue Sfax ».

**S3 — After launch:** Google Search Console, Bing, Google Business Profile, store links, Arabic with hreflang, doctor-reviewed articles.

| Open SEO decision | Recommendation |
|---|---|
| S-1 Public doctor pages | S2 right after launch, with consent + security review |
| S-2 Listing rule | Only pages with ≥ 1 real doctor |
| S-3 URL scheme | Reserved now (above) |
| S-4 Arabic | After FR launch; i18n-ready now |
| S-5 Measuring | Search Console + Bing at deploy; analytics later (brings the cookie banner back) |

---

## 13. Roadmap and build log

| Phase | Scope | Status |
|---|---|---|
| W0 Setup | Rules, scaffold, tokens, fonts, BaseLayout, checks, assets | Done |
| W0b / W0c | Free-model attempts | Superseded |
| W0d Audit + restore | Tokens + fonts restored, leftovers removed | Done |
| W1 Components | 17 components + /styleguide/, 3 new SEO checks | Done |
| W2 Global chrome | Logo, header (M-2, mobile menu), footer (M-10), mobile CTA (M-8), 404, navigation.ts, « Bientôt » fix | Done |
| W2b Neko alignment | Titles 600, buttons radius 14, Neko header, announcement bar, accordion, timeline, feature card sizes, footer | Done on proofs (visual check of docs/screens pending) |
| **N-1 Neko study** | Codex opens Neko live, measures while scrolling (1440 + 390), gap report vs our build, top 10, no code | **Next** |
| W2c Neko gaps | Top changes from N-1 | Not started |
| W3 Home static | All homepage blocks, real copy, hero per D-W12, side panel / bottom sheet | Not started |
| W4 Motion | M-1…M-7, reduced motion, no layout shift | Not started |
| W5 Illustrations + share image | Illustrated app screens in frames; og-default.png with text | Not started |
| W6 Audience pages | /patients, /medecins, /medecins/rejoindre (+ /merci), /securite | Not started |
| W7 Other pages | /aide, /contact, /a-propos, legal ×5, /verifier (UI), /app, broken-link check | Not started |
| W8 Quality gate | a11y incl. screen reader, Lighthouse, headers, truth check | Not started |
| W9 CTO validation | Walkthrough, fixes, freeze | Not started |
| Next roadmap | Deliverable 5 (endpoint, Turnstile, WAF, Cloudflare Pages, DNS) + SEO S2/S3 | Parked |

**Build log highlights**
- W0b (free model): Seo.astro crashed, wrong sitemap option, unfinished checks → architect wrote and tested replacement files.
- W0c (free model): removed fonts, emptied tokens, described proofs instead of pasting them → not accepted; builder switched to Codex.
- W0d–W1 (Codex): audit, restoration, 17 components, all proofs pasted.
- W2b proofs: check green (41 files, 103 tokens); computed button rgb(15,130,109), band rgb(15,111,115), h1 weight 600, button radius 14 px; header 80/64 px, links centred, RTL arrow mirrored, border at 9 px scroll; announcement wraps on 390; accordion keyboard; no overflow at 390/1024/1440; links reachable with JS blocked.

---

## 14. Decision log
| ID | Decision |
|---|---|
| G27-1 | Website never connects to the DB; static site + one write-only endpoint (section 2) |
| G27-2 | CNOM API check = V2; admin approval = V1 |
| G27-6 | SEO is deliverable 6 and the top priority |
| W-V1 | Neko Health is the UX/UI source of truth |
| W-R1 / W-R2 | Write only inside omniCareWeb; secrets never read |
| W-S1 / W-S2 | Astro 7 static, TypeScript, plain CSS tokens, vanilla motion, content files with status switch |
| W-P1 / W-P2 | Architect writes fragile files when the builder can't; reviews from reports with pasted proofs |
| W-M1 | Builder = Codex, strong model, workspace-write sandbox |
| W-N1 | Codex gets internet only for N-1, Neko only; Neko code/images/fonts/text never reused |
| W-I1 | Lucide icons copied in (ISC) |
| Content | Show all features (being finished before launch) behind a status switch; exclude patient import, Tunisia hosting, doctor MFA claims; no technical words |
| UI | Toggle Patient/Médecin; patient circle in 3 chapters; doctor timeline; illustrated screens; no pinning on mobile; one light-up sentence; patient bento + doctor day |
| D-W1 | Plus Jakarta Sans only |
| D-W2 | Primary button #0F826D |
| D-W3 | Logo gradient only in the logo; white logo only on #0F6F73 |
| D-W4 | Angular mint-fill difference parked |
| D-W5 | « Bientôt »: text full contrast, media fades, pill |
| D-W6 | No cookie banner without analytics |
| D-W7 | No store badges / social links before they exist |
| D-W8 | Titles weight 600, tighter spacing, no serif |
| D-W9 | Button radius 14; pill only for badges and floating mobile CTA |
| D-W10 | Neko header layout + overHero transparent state |
| D-W11 | Announcement bar for doctor sign-ups |
| D-W12 | Hero photo only if licensed/commissioned with model release; else illustrated phone on glow — **CTO answer pending** |
| Pending | /verifier at launch (read-only, security review) · doctor profiles V2 · legal pages by a lawyer (blocks store submission) · logos/testimonials only with permission · blog V2 doctor-reviewed |

---

## 15. Lessons learned (process and tooling)
1. **Free models are not enough for production scaffolding.** They broke working files, removed dependencies and described proofs instead of running them. A strong model (Codex) fixed this.
2. **Proofs must be pasted terminal output**, and every check must be shown to fail on a bad case before passing.
3. **Never let the agent delete or empty a file to make a check pass** (AGENTS rule 11).
4. **Architect reviews from the report only;** screenshots requested when the look matters.
5. **Check real computed values,** not screenshots: screenshot colour profiles make colours look duller.
6. **Codex sandbox:** `workspace-write` has no internet by default. Internet only for a named task in a separate session with a domain allowlist. **Avoid « Approve for me »** in the VS Code extension: it can approve out-of-sandbox commands (internet, files outside the folder) without the CTO seeing them; use the mode where Codex asks first.
7. **Terminal Codex:** install with `npm install -g @openai/codex@latest --include=optional` (the Mac binary is an optional dependency); type commands, don't copy links from chat (`www.nekohealth.com` gets turned into a markdown link and breaks the command).
8. **One Codex session at a time** on the folder; never start a new prompt while one is running.
9. **Design truth:** a health site's promises are tested by app-store reviewers, the security auditor and the first doctors. Wrong promises cost more than missing ones.

---

## 16. Open items and next steps

**Waiting on the CTO**
- D-W12: can we get a licensed/commissioned hero photo with a model release? (yes / no)
- URLs for « Espace médecin » (doctor dashboard login, production) and « Supprimer mon compte ».
- Switch the Codex extension from « Approve for me » to ask mode; confirm whether W2b went online.
- Send docs/screens (w2b-1440-top, w2b-1440-footer, w2b-390-top) for the visual check.

**Next actions in order**
1. Run **N-1** (Neko study, gap report, top 10) → architect review.
2. **W2c**: top Neko gaps + list of the 3 tokens added in W2b.
3. **W3**: homepage with real copy.
4. W4 → W9 as in section 13.
5. Then deliverable 5 (protected endpoint, Turnstile, WAF, Cloudflare Pages, DNS) and SEO S2/S3.

**Parking lot**
- Angular dashboard mint fill vs app green.
- Import of a doctor's past patients (needs its own goal, consent model, INPDP check).
- Legal pages by a lawyer (CEO): block App Store / Google Play submission.
- Update the `omnicare-website-design` skill with D-W5…D-W12, the Neko rule and an SEO section.
- /verifier endpoint + security review; blog V2.

---

## 17. Sources
- Project docs: ADR-002 v1.4, ADR-003 v1.1 §11, ADR-004 (+ v1.2), ADR-012 + access-transparency note (2026-12-03), ADR-016, G-11 part 2 onboarding spec, G-20 research, Flutter Design System Spec v1, Production Tracker, `claude/OmniCare_G27_Website_Roadmap.md`.
- Live review of https://www.nekohealth.com (desktop 1440 and mobile 375), Dec 2026.
- Cloudflare Turnstile server-side validation (Siteverify) documentation.
- OWASP Forgot Password Cheat Sheet (token single use, expiry).
- Codex documentation: https://developers.openai.com/codex/agent-approvals-security · https://developers.openai.com/codex/concepts/sandboxing
- Astro 7, @astrojs/sitemap (`filter` option), Google Search Central (FAQ rich results deprecation).
