// npm run dev: the site in every language on one address, so the language button can be tried
// while developing. One `astro dev` per language (the same one-language-per-build rule as
// `npm run build`); the French server passes /en/ on to the English one (astro.config.mjs).
// Ports: OC_DEV_PORT (default 4321) for the site, the next one for English.
import { spawn } from 'node:child_process';

const port = Number(process.env.OC_DEV_PORT ?? 4321);
// Astro allows one dev server per project: the English one starts beside it (--ignore-lock).
// Extra flags given to this script go to both servers.
const extra = process.argv.slice(2);
const servers = [
  { locale: 'fr', port, flags: [], env: { OC_DEV_EN_PORT: String(port + 1) } },
  { locale: 'en', port: port + 1, flags: ['--ignore-lock'], env: { OC_LOCALE: 'en' } },
];
const children = servers.map(({ locale, port: own, flags, env }) => {
  const child = spawn('npx', ['astro', 'dev', '--port', String(own), ...new Set([...flags, ...extra])], {
    env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'inherit'],
  });
  child.stdout.on('data', (data) => process.stdout.write(String(data).replace(/^(?=.)/gm, `[${locale}] `)));
  child.on('exit', (code) => { stop(); process.exit(code ?? 0); });
  return child;
});
function stop() { for (const child of children) child.kill(); }
process.on('SIGINT', () => { stop(); process.exit(0); });
process.on('SIGTERM', () => { stop(); process.exit(0); });
console.log(`OmniCare website: http://localhost:${port}/ (French and English)`);
