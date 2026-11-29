/**
 * Site-wide motion. No scroll-driven animation: the page scrolls natively and
 * every section is in its final state from the start.
 *
 * What remains:
 *   - the intro, once on load (name rises out of its masks, lines fade in,
 *     the underline under "Statistics & Data Science" draws last);
 *   - mouse hover on a project: a few dots leave its node (projects.ts).
 *
 * Transform and opacity only. With reduced motion: nothing moves.
 */
import { gsap } from 'gsap';
import { initProjects, layoutThread } from './projects';

(window as unknown as { __motion?: boolean }).__motion = true;

const root = document.documentElement;

// The thread's geometry is layout, not motion: needed in every mode.
layoutThread();
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: reduce)', () => {
  root.classList.add('no-motion');
  return () => root.classList.remove('no-motion');
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const cleanups: (() => void)[] = [];

  // In-page links land just below the sticky header.
  const onAnchor = (e: MouseEvent) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const target = a.hash === '#top' ? document.body : document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    const headerH = document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 64;
    const y = a.hash === '#top' ? 0 : Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerH - 16);
    window.scrollTo({ top: y });
    history.replaceState(null, '', a.hash);
  };
  document.addEventListener('click', onAnchor);
  cleanups.push(() => document.removeEventListener('click', onAnchor));

  // Intro, once on load.
  const words = gsap.utils.toArray<HTMLElement>('[data-intro-word]');
  if (words.length) {
    gsap
      .timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(
        '[data-intro]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform' },
        0.1,
      )
      .fromTo(words, { yPercent: 105, y: 0 }, { yPercent: 0, duration: 1.1, stagger: 0.09 }, 0.15);
  }

  // The intro's underline draws once, left to right, after the name.
  // Underlines elsewhere on the page are simply there.
  document.querySelectorAll<HTMLElement>('[data-intro] [data-underline]').forEach((ul) => {
    const clip = ul.querySelector('[data-ul-clip]');
    const inner = ul.querySelector('[data-ul-inner]');
    if (!clip || !inner) return;
    gsap.fromTo(
      [clip, inner],
      { xPercent: (i: number) => (i === 0 ? -101 : 101) },
      { xPercent: 0, duration: 0.9, delay: 1.1, ease: 'power3.inOut' },
    );
  });

  // Hover dots on the projects.
  cleanups.push(initProjects());

  return () => cleanups.forEach((c) => c());
});
