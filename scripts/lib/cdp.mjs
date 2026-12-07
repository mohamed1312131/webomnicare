// Minimal Chrome DevTools Protocol client shared by the motion probe and the capture tool.
// No dependency: system Chrome + Node's built-in WebSocket and fetch.
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const chromePath = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

export async function waitFor(url, attempts = 150) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
      lastError = new Error(`${url}: HTTP ${response.status}`);
    } catch (error) { lastError = error; }
    await delay(100);
  }
  throw new Error(`Timed out waiting for ${url}: ${lastError?.message ?? 'unknown error'}`);
}

export function startPreview(root, port) {
  const child = spawn('node_modules/.bin/astro', ['preview', '--host', '127.0.0.1', '--port', String(port)], { cwd: root, stdio: 'ignore' });
  return { url: `http://127.0.0.1:${port}`, stop: () => child.kill() };
}

export async function launchChrome({ port = 9300 + Math.floor(Math.random() * 600) } = {}) {
  const profile = await mkdtemp(join(tmpdir(), 'omnicare-motion-'));
  const child = spawn(chromePath, [
    '--headless=new', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    '--force-color-profile=srgb', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });
  await waitFor(`http://127.0.0.1:${port}/json/list`);
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((target) => target.type === 'page');
  if (!page) throw new Error('Chrome page target not found');
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const task = pending.get(message.id);
    if (!task) return;
    pending.delete(message.id);
    if (message.error) task.reject(new Error(message.error.message));
    else task.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  };
  await send('Page.enable');
  await send('Runtime.enable');
  return {
    send, evaluate,
    async viewport(width, height, { reducedMotion = false, mobile = false } = {}) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' }] });
    },
    async open(url, ready = 'true') {
      await send('Page.navigate', { url });
      for (let i = 0; i < 150; i++) {
        if (await evaluate(`document.readyState === 'complete' && !!(${ready})`).catch(() => false)) break;
        if (i === 149) throw new Error(`Page not ready: ${url}`);
        await delay(100);
      }
      await evaluate('document.fonts.ready.then(() => true)');
      await delay(400);
    },
    // Jump to a scroll offset and wait until scrubbed animations have caught up.
    async scrollTo(y, settle = 1300) {
      await evaluate(`window.scrollTo({ top: ${Math.round(y)}, behavior: 'instant' })`);
      await delay(settle);
    },
    // Real wheel input, the way a visitor scrolls: many small deltas.
    async wheel(deltaY, { x = 720, y = 450 } = {}) {
      await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY });
    },
    async screenshot() {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      return Buffer.from(data, 'base64');
    },
    async close() {
      socket.close();
      child.kill();
      await delay(200);
      await rm(profile, { recursive: true, force: true }).catch(() => {});
    },
  };
}
