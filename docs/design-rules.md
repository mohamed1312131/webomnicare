
# OmniCare website design (omnicare.tn)

Use this skill for any work on the public marketing website: Figma / Figma Make prompts, Claude Design canvases, page reviews, and the code of the static site. It does **not** cover the Flutter app or the Angular dashboard (they have their own design systems), but the website must look like the same product as the app.

## 0. Sources and precedence
1. **Brand tokens = the OmniCare app design system** (Claude Design system « OmniCare », `claude/OmniCare_Flutter_Design_System_Spec_v1.md`, DS-1…DS-41, CTO-approved 2026-12-02/03). Never invent a colour, radius or font that contradicts it.
2. **Website additions** are marked **W-** below. They exist only because a marketing page needs things an app screen does not (large titles, wide layouts, scroll motion).
3. The Angular dashboard colour system (`claude/OmniCare_G11_Colour_System_v0.md`) uses mint `#1FBF9A` as a fill with dark text. The website does **not** follow that: it follows the newer app system (green `#0F826D` fill, white text). Flag any request that mixes the two.
4. Motion and layout patterns come from a live review of nekohealth.com (Dec 2026), adapted to OmniCare's audience (Tunisia, mobile data, health trust).

## 1. Logo and brand assets
- **Mark:** a circular, swirling symbol with a person at its centre. App icon colours (measured on the 1024 px icon, approximate): deep teal `#075467` → teal `#0F6F73` → teal-green `#10A98F` → green `#48B070`.
- **The gradient lives only inside the logo.** Nowhere else on the site (no gradient buttons, text, cards or backgrounds).
- **White version** (`omnicare_logo_white.svg`, fill `#FEFEFD`): only on the deep-teal band `#0F6F73` or darker. Never on white or on mint.
- **Colour version** on white or `#EDFBF6` only.
- Clear space around the mark ≥ 25 % of its width. Minimum size 24 px (favicon 32 px). Never recolour, stretch, rotate, add shadows or outline it.
- Wordmark « OmniCare » in Plus Jakarta Sans 800, `#1D2939` on light, white on the teal band.

## 2. Colour tokens (from the app design system)
| Token | Value | Use on the website |
|---|---|---|
| `bg-page` / `bg-surface` | `#FFFFFF` | Every page and card background. **No gray surfaces, ever** (DS-10). |
| `action-primary` | `#0F826D` | **The only button fill**, links, active states, progress. White text on it = 4.74:1. |
| `action-primary-pressed` | `#0C6F5F` | Pressed / hover of the primary button. |
| `action-primary-soft` | `#EDFBF6` | **The only tinted surface**: selected toggle segment, positive badge, soft section band, skeletons. |
| `action-on-soft` | `#0F6F73` | Text and icons on `#EDFBF6` (5.57:1). Also the **deep-teal band** (W-1) with white text (5.93:1). |
| `brand-mint` | `#1FBF9A` | **Accent only**: glows, progress arcs, dots, illustrations. Never text, never a fill under text (2.34:1). |
| `text-primary` | `#1D2939` | Titles and body (14.7:1). |
| `text-secondary` | `#475467` | Secondary lines (7.69:1). |
| `text-hint` | `#667085` | Hints, placeholders, « Bientôt » labels (4.97:1). |
| `border-default` | `#E4E7EC` | Card edges (decorative only). |
| `border-input` | `#7D8B86` | Form fields, secondary button border (3.55:1). |
| `danger` / `danger-soft` | `#B91C1C` / `#FEF3F2` | Form errors only. |
| `attention` / `attention-soft` | `#92400E` / `#FFFAEB` | Warnings (e.g. « Ne partagez aucune information médicale »). |
| `focus-indicator` | `#0F826D` | 3 px keyboard focus outline, 2 px offset, on every link, button, card, tab. |
| `scrim` | `rgba(22,32,42,0.4)` | Behind side panels, sheets, dialogs. |

**W-1 Deep-teal band:** `#0F6F73` full-width bands (doctor call-to-action, footer base) with white text and the white logo. Buttons on it: white fill + `#0F6F73` text.
**W-2 Glow:** radial gradient of `#1FBF9A` at 8–18 % opacity fading to transparent, behind device frames, inside the step circle, and in large feature-card media. Decorative only (the one allowed soft gradient besides the logo); never behind text that needs contrast.
**W-3 Page warmth:** while scrolling, the page may shift from `#FFFFFF` to `#EDFBF6` and back. No other tint.
**Forbidden:** grey fills for disabled or « coming soon » items (use 40 % opacity or `text-hint`), light grey text such as `#B8C2C4` (1.82:1), blue anywhere as a status, text gradients, dark mode (not in V1).

## 3. Typography
- **Body/UI:** Plus Jakarta Sans (400 / 600 / 700 / 800). **Display, h2 and patient chapter titles only:** Fraunces 400, as approved by the CTO for W4i. Both are self-hosted with `font-display: swap` and Latin/French accents. Fraunces is licensed under SIL Open Font License 1.1; see `docs/licenses/fraunces.txt`.
- App roles stay as defined (body 16/24, bodySmall 14/20, label 16/700, fieldLabel 13/600, pill 12/700, badge 11/700). Nothing below 11 px.
- **W-4 Website display scale** (letter spacing negative only on large titles):

| Role | Desktop | Mobile | Weight / line height |
|---|---|---|---|
| `display` (hero) | 88 px | 44 px | 400 / 1.0, -0.035 em |
| `h2` (section) | 56 px | 34 px | 400 / 1.05, -0.025 em |
| `h3` (card, step) | 24 px | 20 px | 600 / 1.25 |
| `lead` | 20 px | 17 px | 400 / 1.5 |
| Navigation | 16 px | 16 px | 400 |
| Button | 16 px | 16 px | 600 |
| `body-web` | 18 px | 16 px | 400 / 1.6 |
| `eyebrow` (section label) | 13 px, uppercase, +0.08 em | 12 px | 600 / 1.3, `action-on-soft` |

- Fraunces is the CTO-approved display serif for W4i. Body text and controls stay in Plus Jakarta Sans.
- Max line length 68 characters for body text. Titles: 6 words max. Step / card text: one line of ≤ 20 words.

## 4. Layout, spacing, shape, depth
- **Grid:** text blocks use a 1200 px container with a 68ch text measure. Media-led blocks use `container-wide` (1360 px) with 40 px desktop and 20 px mobile side insets. The grid uses 12 columns and 24 px gutters. Standard side margins are 24 px on desktop and 20 px on mobile (`page-x`). Breakpoints 390 / 768 / 1024 / 1440.
- **Spacing:** 4 px scale (4, 8, 12, 16, 20, 24, 28, 32, 40) + **W-5 section rhythm:** 160 px between sections on desktop, 96 px on mobile; 48 px between a section title and its content.
- **Radii:** field 12 · button 14 · card 20 · **W-6 panel 28** (large bento cards, device frames, hero card, footer panel) · pill 999.
- **Depth:** cards have **no shadow**, only the 1 px `#E4E7EC` border (DS-13). Allowed shadows: `0 10px 30px rgba(16,24,40,0.14)` for floating things (sticky nav capsule, device frames, mobile CTA bar, side panel) and `0 10px 24px rgba(16,24,40,0.25)` for toasts. Nothing else.
- **Icons:** line icons, 2 px stroke, round caps; 20 px inline, 24 px in tiles (tile 48, radius 12, `#EDFBF6` with `#0F6F73` icon). Always with a word.
- **Imagery:** illustrated, simplified app screens inside device frames. No real screenshots of medical data, no stock photos of doctors, no photos of real patients, only fictional names (Amira, Youssef, Dr Sami). No video in V1.
- **Captures of the real app (CTO request, 2026-12-10, `/patients/` only):** the phone frames of « Comment ça marche » and of the feature sections show captures of the real patient app, taken by `OmniCare-AppShowcase/tool/showcase` on **fictional sample data only** (the family of Amira Ben Salah, fictional doctors; the profile photos are computer-generated faces of people who do not exist, CTO request of the same day, never a stock photo or a real person). Files: `src/assets/app/patient/<name>.png`, listed with their French description in `src/content/shots.ts`; a missing file falls back to the drawing. Never a capture of a real account. Retake them with the showcase tool when a screen changes; the home page keeps the drawings.
- **Captures on `/medecins/` (CTO request, 2026-12-10):** the laptop frames show captures of the real web dashboard, taken by `OmniCare-DashShowcase/tool/showcase` (a copy of the dashboard on a fake in-browser backend, fictional sample data, generic medicine names). The phone frames show screens of the **design** of the doctor mobile app (G-20, `OmniCare-App-Medecin-G20-Design`), rendered by `OmniCare-AppShowcase/tool/doctor-design/website.mjs`: they are a preview, not the shipped app, and their hidden description says « Aperçu ». Same sample doctor (Dr Sami Trabelsi) and same sample day on both. The dashboard draws initials (ADR-014); only the doctor's own portrait is added for the captures. Files: `src/assets/app/doctor/web-<name>.png` and `phone-<name>.png`, listed in `src/content/shots.ts`. The day rows, the feature list and the questions live in `src/content/doctors.ts`; a feature the product does not open yet is `bientot`, never `disponible`.

## 5. Motion — patterns learned from Neko Health
Observed on nekohealth.com (desktop 1440 and mobile 375): pinned full-viewport scenes (`position: sticky; height: 100svh` inside a tall wrapper), scroll-driven changes inside them, no heavy animation library, a 51 s text marquee, and only two CSS transitions (`transform 0.5s` and `opacity 0.5s`, both `cubic-bezier(0.32, 0.72, 0, 1)`).

**Global motion tokens (W-7):** duration 500 ms for reveals and swaps, 200 ms for hover and press, 150 ms for toggles; easing `cubic-bezier(0.32, 0.72, 0, 1)`; animate **only `transform` and `opacity`** (plus SVG `stroke-dashoffset` for the M-5 circle arc, `filter: blur` on future hero photography, the M-1 hero card radius, and the header border colour in M-2). Stagger list items by 60 ms, max 5 items.

| # | Pattern | What happens | OmniCare use | Rules |
|---|---|---|---|---|
| M-1 | **Hero to card** | The heading and lead leave, the facts fade, and the band scales to 0.95. On the homepage the doors expand into two choice tiles before the pin releases. Blur is reserved for future photography. | Shared full-bleed hero | Desktop ≥ 1024 with motion enabled. Static homepage shows stacked choice tiles after the hero. |
| M-2 | **Compact nav** | On desktop with motion enabled, the header stays transparent until the hero exits. On static pages the header uses the 8 px surface threshold. Main links fade on desktop after 100 px of downward scroll and return on upward scroll. | All pages | Logo and main button remain visible. Reduced motion keeps links visible and switches the surface and border without a transition. |
| M-3 | **Word-by-word light-up** | The words go from 25% opacity to full opacity as the sentence crosses the screen | One sentence per page max: « Aucun médecin ne voit votre dossier sans votre accord. » | Final state must be fully dark; the light start is decorative and never the resting state |
| M-4 | **Pinned split with tabs** | The device column sticks beside scrolling steps or hours. The active row changes as it crosses the viewport centre, and a line fills with progress. | « Une journée avec OmniCare » on /medecins/: the device column holds the web dashboard (laptop) and the mobile app (phone) side by side, and both show the screen of the active hour | Rows are clickable and keyboard reachable; below 1024 px the two devices sit above the list with the first screen |
| M-5 | **Step circle** | Big thin circle, glow orb inside, labels around; a dot travels the circle and the arc fills as you scroll; centre text swaps per chapter; inside a chapter each step is marked in turn and the phone shows that step's screen | Patient path Protégez → Consultez → Suivez (loop) | 3 chapters, 2–3 steps each; desktop only. Below 1024 px each chapter card carries a swipe strip with one phone per step |
| M-6 | **Media on demand** | Card media scales to 1.02 on hover or keyboard focus | Feature cards (illustration micro-animation instead of video) | Never autoplay sound or long loops |
| M-7 | **Card deck (mobile)** | Cards are sticky with increasing `top`, stacking over each other while scrolling | Mobile version of M-4 / M-5 | Each card fully readable when on top |
| M-8 | **Floating mobile CTA** | One pill button fixed at the bottom (`env(safe-area-inset-bottom)`) on mobile | « Télécharger l'application » / « Rejoindre OmniCare » | Hidden when the form or footer is on screen |
| M-9 | **Marquee** | Slow horizontal scroll of short text or logos (~50 s per loop) | Press / partner logos, only once real and permitted | Pauses on hover and under reduced motion |
| M-10 | **Footer lift** | A rounded white panel sits inside a deep-teal band that starts immediately after the main content | Footer | Band top padding: 48 px, 32 px below 768 px. |

**Not copied from Neko:** autoplay video, full-bleed photos of people, a 15,000 px homepage (aim for half), celebrity testimonials.

**Implementation (G-27 motion pass, 2026-12-06):** one system for every page, in `src/scripts/motion/`: locally bundled GSAP 3.15.1 with ScrollTrigger ([GSAP licence note](licenses/gsap.txt)). It runs only at ≥ 1024 px with motion enabled and sets `html[data-motion]`. Under that attribute the stages (M-1 hero, M-5 circle, M-4 device column) are pinned by CSS `position: sticky` inside tall wrappers; ScrollTrigger only scrubs timelines and switches states, it never pins and never takes over the scroll (the M-5 circle has one gentle snap per chapter, in the direction of travel only). Scene lengths are tokens: homepage hero 100svh + `--oc-hero-choice-scroll` (110svh), other heroes 100svh + `--oc-hero-exit-scroll` (45svh), circle 100svh + 3 × `--oc-circle-chapter-scroll` (80svh), M-4 rows `--oc-doctor-step-pitch` (44svh) and `--oc-doctor-hour-pitch` (32svh). Without the attribute (below 1024 px, reduced motion, no JavaScript) every page is static: no pins, all content visible; use M-7 or plain stacked sections.

**Reduced motion (mandatory):** with `prefers-reduced-motion: reduce`, show every final state statically: no pinning, no word reveal (text fully dark), no blur, no marquee, no parallax. Content and order stay identical.

## 6. Page structure (agreed V1)
**No home page (CEO/CTO decision, 2026-12-22):** the site opens on `/patients/`. `/` is a redirect only (`redirects` in `astro.config.mjs` builds a noindex stub; `public/_redirects` gives a 301 on the host). The logo and every « Retour à l'accueil » button use `navigation.home`. The home-only components (`HomeClosing`, `SituationRail`) and the hero's choice tiles are no longer used by any page; the notes below about the homepage describe them for the day a home page returns.
Main navigation: Patients · Médecins · Partenaires · Assureurs · À propos (Sécurité, Aide and Contact stay in the footer). Assureurs added by the CEO on 2026-12-22; between 1024 and 1199 px the header uses 12 px gaps so the five links fit between the logo card and the button.
Other pages: /patients, /medecins, /medecins/rejoindre (+ /merci), /partenaires (hero, intro with links to each partner, one row per partner, collaboration form), /assureurs (CEO brief of 2026-12-22: hero with 3 value points, three solution cards, OmniCare TPA, OmniCare+, OmniCare 360, care network with map of Tunisia, journey in and out of the network, trust, final band, demonstration form), /securite, /aide, /contact, /a-propos, legal template (/confidentialite, /conditions, /conditions-professionnels, /mentions-legales, /cookies), link to the Spring-served account-deletion page, /verifier (document check: doctor name + valid / cancelled only, never patient data), /app (store redirect), 404. Later: doctor public profiles, blog, Arabic and English.

## 7. Components (website)
- **Buttons:** 14 px radius for primary, secondary, and on-band buttons. The Pill badge and MobileCta use the full pill shape. **Primary:** height 48 (never below the 48 px tap size), padding 0 24, `#0F826D` fill, white 15/600, hover `#0C6F5F`, press scale 0.98. **Secondary:** white, 1 px `#7D8B86`, `#1D2939` 15/600. **On the teal band:** white fill with `#0F6F73` text, or a 1 px white outline with white text.
- **Header:** sticky, 96 px on desktop (≥ 1024) and 64 px on mobile, using the 1360 px wide container with 40/20 px insets. The mark is 40/32 px and the wordmark is 18 px at weight 700; the header button's label uses the same 18/700 (short labels: « Télécharger l'app », « Rejoindre OmniCare », « Devenir partenaire », « Demander une démo »; the full « Télécharger l'application » stays on other buttons). Desktop links are 16/400. No « Espace médecin » link. The header button is 48 px high with 16 px inline padding and an RTL-aware arrow. The colour mark and the wordmark use `action-on-soft` (the white CTA's text colour). Over the hero, the header starts transparent with white navigation, a white CTA, and the logo inside a white card identical to the CTA: 248 × 48 px, radius 14, 40 px from its edge as the CTA is from the other (logo at the card's start, 16 px in, like the button's padding). The CTA keeps that fixed width on every page whatever its label (`--oc-header-action-width`, sized for « Télécharger l'application »), in the full header and in the capsule. On light headers the card is not drawn. On desktop with motion enabled, the transparent header crossfades into the floating capsule (colour mark, « Patient » / « Médecin » / « Partenaire » / « Assureur » profile links, green CTA: « Rejoindre OmniCare » on /medecins/ pages, « Devenir partenaire » on /partenaires/, « Demander une démo » on /assureurs/, « Télécharger l'application » everywhere else; the full header's button follows the same rule) when the hero releases, and back on the way up: no strip, no snap. Mobile retains the accessible menu and visible links without JavaScript.
- **Homepage hero:** starts behind the header and fills at least 100svh. The default full-bleed surface is deep teal, with a centred title, lead and two doors above the bottom facts row. Facts use 24/400 and 16/400 type, 82% white for AA contrast, and thin 30% white dividers. Mobile stacks the facts. Future local photography fills the same surface with descriptive alt text and a dark overlay. The default hero has no device frame or glow.
- **Announcement bar:** an optional non-sticky band above the header, with the content and visibility controlled by navigation data. The component is retained and disabled for W3a (D-W14). Soft action surface, on-soft text, centred 14/600 copy, underlined link, minimum 44 px high, and wraps on mobile.
- **Audience toggle:** segmented control (app DS-32): white track + 1 px border, radius 12; selected segment `#EDFBF6` + `#0F6F73` 600; 48 px high; sticky under the nav while its sections are on screen.
- **Feature card:** white, 1 px border, radius 28 (large) / 20 (small), padding 32. Large: 4:3 soft-action media with a 20 px radius and glow above the title and one line of copy; no icon tile. Small: icon tile, title, one line, and optional illustration bottom-right. Available cards are clickable with a visible focus ring. « Bientôt » keeps text and the soft Pill at full contrast, dims the media or icon and illustration with `var(--oc-opacity-disabled)`, and has no link or button. « Masqué » renders nothing.
- **Step and timeline:** an action-colour connector leads to the active step and becomes the default border colour after it. Done has a check icon; active has a number in a filled action circle; upcoming has a number in an outlined circle. Done and active titles use primary text and upcoming uses secondary text. Status words are visually hidden and stay available to screen readers. `activeIndex` is zero-based.
- **Side panel / bottom sheet:** white, radius 28 (sheet top 24), scrim, closes with ✕, Escape and outside click; focus is trapped inside and returns to the card.
- **Forms:** app `OmniField` rules: label above 13/600, field 48 high, radius 12, `#7D8B86` border, focus 2 px `#0F826D` + halo `#9ED9C9`, error text `#B91C1C` with an icon under the field, in French. Consent checkbox never pre-ticked.
- **Partner rows (/partenaires/):** one row per partner (Cliniques, Pharmacies, Laboratoires d'analyses, Centres de radiologie), each with a status. The Assureurs row is `masque` since insurers have their own page (CEO, 2026-12-22). Text (eyebrow with icon tile, title, one sentence, 3 check points, « Demander une collaboration » link that fills in the form's type) beside a 4:3 soft-action media (radius 28, glow) holding a white pill with the partner icon and a close-up drawn from `partnerScreens`. On desktop the media alternates sides (right, left, right…); below 1024 px it sits above its text. A row may use a photo instead (`photo` in `partners.ts`, file in `src/assets/brand/`, descriptive French alt): it fills the whole media, the pill stays on top. Cliniques uses `clinic.jpeg`, Pharmacies `pharmacy.jpeg`, Laboratoires `labo.jpeg`, Radiologie `radio.jpeg`. The illustrations show only what patients and doctors already use; never a partner feature or a real partner's name. One full-width size container scales every close-up (never one per row). The form follows §7 Forms, UI only.
- **Insurer page (/assureurs/):** text and statuses in `src/content/insurers.ts`, drawn screens in `insurerScreens` and `journeyScreens` (`src/content/screens.ts`). The page is kept short (about 8,400 px at 1440, 10,800 px at 390): everything from the CEO brief stays on the page, but long lists open on a click. Order: hero; the three solutions in ONE tabbed section (`src/scripts/tabs.ts`: tab sets may nest, a link to `#tpa` / `#omnicare-plus` / `#omnicare-360` opens that tab, without JavaScript all panels show); each panel is text beside its device (5fr/7fr) with one key point per feature group, and a native `<details>` « Voir toutes les fonctionnalités » holds the full groups, notes and privacy points. Then the journey as one scrolled story (M-4, the reusable `data-scene="doctor"` scene and `doctor-journey.css`): eight steps in four stops of two, each naming who acts, the laptop showing the insurer's side and the phone the insured member's side (tags « Assureur » / « Assuré »); out-of-network care is one `<details>` line under it. Then the care network (`EcosystemMap`: 8 actors on a circle from 1024 px, cards below; `TunisiaMap`: simplified outline, no pins, figures or coverage claim), trust as a full-width soft band (title pinned beside four plain rows, the other principles in a `<details>`) that meets the single deep-teal closing band holding the demonstration form. Devices sit in the soft media panel with glow and carry a white « Données fictives » pill; every figure is fictional. Dashboards use the `AppScreen` blocks plus `bars` (SVG, no inline style: the CSP forbids it), `trend` and `member`. Do not size a box around the container-sized devices with `aspect-ratio`: it froze the browser. No M-3 sentence on this page. Product calls to action fill the form's « Solution souhaitée ». Headlines longer than 6 words are the CEO's own text (accepted exception).
- **Situations rail (home):** a row of large cards (radius 28, 1 px border, 12 px inset) scrolled sideways by hand: swipe, trackpad, mouse drag, or two 48 px arrow buttons shown from 768 px. Native scroll with snap; the page is never pinned and vertical scroll is never converted. Card width `min(82 %, 420 px)` so the next card always peeks. Each card: a 5:4 soft-action media (radius 20, glow) with a close-up of one screen detail drawn without the app chrome, a situation title, one sentence, « Voir le détail » aligned at the bottom, optional soft Pill. The whole card opens the side panel of its feature(s). Five or six cards at most; the feature catalogue lives on `/patients/`. Hover or focus scales the close-up to 1.02 (M-6).
- **FAQ:** accordion with 1 px default-colour dividers above the first item and below each item. Questions are 20/600 (18/600 on mobile) in full-width buttons at least 56 px high. The trailing plus rotates 45° on expand using the toggle duration. Answers use secondary body-web text with a 68 ch maximum. Keep `aria-expanded` and single or multiple open modes.
- **Footer:** a rounded white panel inside the deep-teal band (M-10). Column headings are 16/700. Links are 16/400 in secondary text with a 12 px gap, primary text and underline on hover, and targets of at least 24 px for fine pointers on desktop or 48 px for coarse pointers and below 768 px. The store availability text sits under the slogan in the brand block.
- **Cookie banner:** No cookie banner while the site uses no non-essential cookie or storage (no analytics). The /cookies/ page states it. A banner returns with any future analytics, with equal-weight buttons.

## 8. Copy and truth rules
- 100 % French at launch, plain words, no technical terms (never « MRS », « Vault », « API », « chiffrement AES »).
- **Every claim must be true on launch day.** Each feature card has a status switch (Disponible / Bientôt / Masqué); before launch, check every card against the live app.
- **Never claim until done:** « Hébergé en Tunisie » (needs hosting decision D-06), « double authentification » for doctors (needs AUTH-01), import of a doctor's past patients (no goal yet).
- No testimonials, partner logos, labels or press logos without written permission. No invented numbers (« 3 000 médecins »).
- No App Store / Google Play badges until the app is published: use the text « Bientôt sur l'App Store et Google Play ». No social links until the accounts exist.
- No health advice and no clinical claims on the site; health articles (V2) need a named doctor's review.

## 9. Performance, accessibility, security (site-wide)
- **Static site** (no database, no server code). The only dynamic calls: the join form, the contact form, /verifier, each to one narrow endpoint protected by Cloudflare WAF + rate limits + Turnstile checked server-side.
- Budgets on a mid-range Android over 4G: LCP < 2.5 s, CLS < 0.1, INP < 200 ms, JS < 150 KB gzip on the home page, images AVIF/WebP with explicit width/height, fonts preloaded (2 files max above the fold).
- WCAG 2.2 AA: text ≥ 4.5:1, large text and control borders ≥ 3:1, visible 3 px focus everywhere, tap targets ≥ 48 px and ≥ 8 px apart, real headings in order, `lang="fr"`, alt text on every illustration (or `alt=""` when decorative), pinned scenes readable by keyboard and screen reader in DOM order.
- RTL-ready (Arabic later, ADR-016): use logical CSS properties (`margin-inline-start`, `inset-inline-end`), mirror directional icons and the doctor timeline.
- Security headers: CSP (no inline scripts), HSTS, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options`, frame-ancestors none. No analytics or third-party scripts before cookie consent.

**Loading rules (measured by `npm run probe:motion`, 2026-12-07):** one stylesheet for the whole site (`cssCodeSplit: false`); the three first-screen fonts (Fraunces 400, Plus Jakarta Sans 400 and 600) are preloaded on every page; the motion script is requested directly by the page. Layout during load must stay under 500 ms: never make a repeated card or grid item its own size container (`container-type`), scale it from a parent container instead. `public/motion-flag.js` (first element of the body on motion pages) keeps the page blank only while a scroll position is being restored on desktop, until the motion layout is ready. Built files under `/_astro/` are cached for a year (`public/_headers`).

## 10. Review checklist (run before calling a page done)
1. Only tokens from §2–§4 used; no grey surfaces, no gradient outside the logo and the glow.
2. One primary button colour (`#0F826D`); mint never used as text or under text.
3. Plus Jakarta Sans for body/UI; Fraunces for display, h2 and patient chapter titles; display scale respected; ≤ 6-word titles.
4. Motion uses patterns M-1…M-10 and the documented duration/easing tokens, with only the property exceptions defined in §5. Check reduced motion.
5. Mobile 390 px checked: no pinned scenes, floating CTA, stacked cards.
6. Every claim true today or marked « Bientôt »; no forbidden claims (§8).
7. Illustrations contain no realistic medical data and only fictional names.
8. Contrast, focus, tap targets, headings, alt text checked.
9. Performance budget met on throttled 4G.
10. Forms: French errors, consent unticked, anti-robot check, no medical information requested.

Languages: French at /, English at /en/ (same page names: /en/medecins/). One build per language: OC_LOCALE=en swaps every src/content/<name>.ts for src/content/en/<name>.ts (npm run build joins them with scripts/merge-locales.mjs; npm run dev:en previews English). Write every new text in both files; scripts/check-locales.mjs fails when the English twin is missing, differs in structure or still has French. Links written in pages go through localePath() (src/i18n.ts). The drawn app screens (screens.ts) stay French because the app is French; they carry lang="fr". The language menu sits in the header (globe), the mobile menu and the footer; Arabic shows « Bientôt » until step 2 (right-to-left, IBM Plex Sans Arabic).

Moving between pages: a cross-document view transition (CSS @view-transition in base.css, 300 ms fade, off under reduced motion) and Astro prefetch on hover or focus (astro.config.mjs). No client-side router: each page stays a real page, so the motion scenes, tabs and forms start fresh.
