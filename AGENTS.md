# omnicareWeb — rules for the coding agent

This folder is the official OmniCare public website (omnicare.tn): a **static** marketing site built with Astro. You build what each prompt asks, nothing more.

## Hard rules (never break them)
1. **Write only inside this folder (`omnicareWeb/`).** Every file outside it is read-only. Never create, edit, move or delete anything outside.
2. **Never open secrets**, anywhere: `.env*`, `*.pem`, `*.key`, `*.p12`, `*.jks`, `*.keystore`, `google-services.json`, `GoogleService-Info.plist`, `application*.yml`, `application*.properties`, Vault or Docker secret files. If a search result points to one, skip it.
3. Outside this folder you may only read: brand assets (logos, icons, fonts, images) and the documents a prompt names. Do not read other projects' source code unless a prompt names the file.
4. **No git commands** (not even `git status`). No deploy. No backend, database, server code or new service.
5. **No network calls from pages** (forms are UI only for now). No analytics, trackers, cookies or third-party scripts. No fonts or images loaded from external URLs: everything is self-hosted in this folder.
6. Follow `docs/design-rules.md` for every visual decision (colours, fonts, spacing, motion, copy). If a prompt and the rules disagree, stop and say so.
7. Follow `docs/seo-rules.md` for every page.
7. Never invent facts, numbers, partners, testimonials or medical claims. Unknown text = `[À confirmer]`.
8. All visible text in **French**. Code, comments and file names in English.
9. One task at a time. When the prompt's task is done, stop. Never start the next phase or a feature that was not asked.
10. No new dependency unless the prompt names it.
11. Never delete or empty a working file to make a check pass. If a check fails, stop and paste the exact error.
12. Proofs are the real terminal output pasted in the reply, never a description or a ✅.

## Stack
- Astro 7 (static output), TypeScript strict, Node 22+, npm.
- Styles: plain CSS. **All colours, font sizes, radii, shadows, spacing and motion values live in `src/styles/tokens.css`** as CSS custom properties. Components use `var(--…)` only. A hex colour anywhere else fails `npm run check`.
- Font: Plus Jakarta Sans 400/600/700/800, self-hosted.
- Motion: vanilla TypeScript + CSS, no animation library. Always provide the `prefers-reduced-motion: reduce` version.
- Content: French text in `src/content/*.ts`, never hard-coded inside components. Each feature item has `status: 'disponible' | 'bientot' | 'masque'`.

## Folder layout
```
omnicareWeb/
  AGENTS.md  opencode.json  docs/design-rules.md
  public/            favicon, static files
  src/assets/brand/  logos and icons (copied in, never linked from outside)
  src/styles/        tokens.css, base.css
  src/components/    one .astro file per component
  src/layouts/       BaseLayout.astro
  src/pages/         routes
  src/content/       French text + statuses
  src/scripts/       motion and small interactions (TypeScript)
  scripts/           check scripts (Node, no new dependency unless the prompt allows it)
```

## Definition of done for every task
1. `npm run check` passes (type check + build + token check).
2. Only files inside this folder changed.
3. Reply in chat with a summary of **at most 1 page**: what you did, files created/changed, commands run and their result, anything you could not do, and a final section **« Path to deliver G-27 »** (what is done, what is missing). Do not write report files.
