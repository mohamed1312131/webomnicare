import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { all, markers, SCRUB, token } from './shared';

export interface HeroScene { scene: HTMLElement; release: () => number; cleanup: () => void }

// B (home, with choice tiles) and G (other pages, short exit). The stage is pinned by CSS
// position: sticky; only its descendants are animated.
export function createHero(scene: HTMLElement): HeroScene | undefined {
  const stage = scene.querySelector<HTMLElement>('[data-hero-stage]');
  const surface = scene.querySelector<HTMLElement>('[data-hero-surface]');
  const square = scene.querySelector<HTMLElement>('[data-hero-square]');
  const title = surface?.querySelector<HTMLElement>('h1');
  const lead = surface?.querySelector<HTMLElement>('.oc-lead');
  const doors = surface?.querySelector<HTMLElement>('[data-hero-doors]');
  if (!stage || !surface || !square || !title || !lead || !doors) return;
  const door = all(doors, '[data-hero-door]');
  const facts = all(surface, '[data-hero-facts]');
  const prompt = scene.querySelector<HTMLElement>('[data-choice-prompt]');
  const tiles = all(scene, '[data-choice-tile]');
  const links = document.querySelector<HTMLElement>('[data-site-header] [data-main-links]');
  const vh = () => window.innerHeight;
  const scale = () => Number.parseFloat(getComputedStyle(scene).getPropertyValue('--oc-hero-card-scale')) || 0.95;
  const home = scene.hasAttribute('data-choice') && !!prompt && tiles.length > 0;
  let trigger: ScrollTrigger;
  // Horizontal centre of an element inside the stage, from layout only (transforms ignored).
  const centreX = (element: HTMLElement) => {
    let x = element.offsetWidth / 2;
    for (let node: HTMLElement | null = element; node && node !== stage; node = node.offsetParent as HTMLElement | null) x += node.offsetLeft;
    return x;
  };

  if (home) {
    gsap.set(prompt, { opacity: 0, y: 20 });
    gsap.set(tiles, { opacity: 0, y: token('--oc-hero-choice-lift', 40), scale: token('--oc-hero-choice-scale', 0.96) });
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      onUpdate: () => {
        const time = timeline.time();
        doors.inert = time > 0.44;
        tiles.forEach((tile, index) => { tile.inert = time < 0.46 + index * 0.09; });
      },
      scrollTrigger: {
        id: 'hero', trigger: scene, start: 'top top', end: 'bottom bottom',
        scrub: SCRUB, invalidateOnRefresh: true, markers,
      },
    });
    timeline
      // Facts fade, title and lead glide up slower than the scroll and fade near the top.
      .to(facts, { opacity: 0, y: 16, duration: 0.12 }, 0)
      .to(title, { y: () => -0.2 * vh(), duration: 0.44 }, 0)
      .to(lead, { y: () => -0.15 * vh(), duration: 0.44 }, 0)
      .to(title, { opacity: 0, duration: 0.14 }, 0.2)
      .to(lead, { opacity: 0, duration: 0.14 }, 0.22)
      // The surface insets into a rounded card.
      .to(square, { opacity: 0, duration: 0.1 }, 0.06)
      .to(surface, { scale, duration: 0.42, ease: 'sine.inOut' }, 0.06)
      // Each button travels toward its tile and expands into it; the prompt and the
      // two tiles arrive one after the other.
      .to(doors, { y: () => -0.09 * vh(), duration: 0.44 }, 0)
      .to(door, {
        x: (index: number) => (tiles[index] ? (centreX(tiles[index]) - centreX(door[index])) * 0.6 : 0),
        scale: 1.3, duration: 0.1, stagger: 0.09, ease: 'sine.in',
      }, 0.37)
      .to(door, { opacity: 0, duration: 0.07, stagger: 0.09 }, 0.4)
      .to(prompt, { opacity: 1, y: 0, duration: 0.1, ease: 'sine.out' }, 0.35)
      .to(tiles, { y: 0, scale: 1, duration: 0.17, stagger: 0.09, ease: 'sine.out' }, 0.4)
      .to(tiles, { opacity: 1, duration: 0.08, stagger: 0.09 }, 0.4)
      // Short hold, then the sticky stage releases.
      .set({}, {}, 1);
    trigger = timeline.scrollTrigger!;
  } else {
    // While pinned: facts fade, the surface insets, the copy glides up a little.
    const glides: [HTMLElement, number][] = [[title, 0.08], [lead, 0.055], [doors, 0.035]];
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        id: 'hero', trigger: scene, start: 'top top', end: 'bottom bottom',
        scrub: SCRUB, invalidateOnRefresh: true, markers,
      },
    });
    timeline
      .to(facts, { opacity: 0, y: 16, duration: 0.5 }, 0)
      .to(square, { opacity: 0, duration: 0.3 }, 0.1)
      .to(surface, { scale, duration: 1, ease: 'sine.inOut' }, 0);
    glides.forEach(([element, glide]) => timeline.to(element, { y: () => -glide * vh(), duration: 1 }, 0));
    trigger = timeline.scrollTrigger!;
    // After the release the card scrolls away with the page; each block fades only as
    // it nears the header, so the card never stands half empty.
    const pinned = () => scene.offsetHeight - stage.offsetHeight;
    const top = (element: HTMLElement) => {
      let y = 0;
      for (let node: HTMLElement | null = element; node && node !== stage; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
      return y;
    };
    glides.forEach(([element, glide]) => {
      const start = () => trigger.start + pinned() + Math.max(0, top(element) - (glide + 0.22) * vh());
      gsap.to(element, { opacity: 0, ease: 'none', scrollTrigger: {
        start, end: () => start() + 0.13 * vh(), scrub: 0.3, invalidateOnRefresh: true, markers,
      } });
    });
  }

  // M-2: the centred links leave first, so nothing crosses them.
  if (links) {
    gsap.to(links, { autoAlpha: 0, ease: 'none', scrollTrigger: {
      trigger: scene, start: 'top top', end: () => `+=${0.12 * vh()}`, scrub: 0.3, markers,
    } });
  }
  // Scroll offset where the sticky stage lets go.
  return {
    scene,
    release: () => trigger.start + scene.offsetHeight - stage.offsetHeight,
    // The static page must get its buttons and tiles back, whatever the scroll offset was.
    cleanup: () => { doors.inert = false; tiles.forEach((tile) => { tile.inert = false; }); },
  };
}
