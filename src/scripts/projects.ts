/**
 * Projects list: the chalk thread and the hover dots.
 *
 * layoutThread()  always: fits the static thread from the first node to the last.
 * initProjects()  motion only: on mouse hover a few dots leave the node and
 *                 settle back. Transform and opacity only.
 */
import { gsap } from 'gsap';

export function layoutThread() {
  const wrap = document.querySelector<HTMLElement>('[data-thread]')?.parentElement;
  const thread = document.querySelector<HTMLElement>('[data-thread]');
  const nodes = document.querySelectorAll<HTMLElement>('[data-node]');
  if (!wrap || !thread || nodes.length < 2) return;
  const fit = () => {
    const w = wrap.getBoundingClientRect();
    const a = nodes[0].getBoundingClientRect();
    const b = nodes[nodes.length - 1].getBoundingClientRect();
    const top = a.top + a.height / 2 - w.top;
    const bottom = b.top + b.height / 2 - w.top;
    thread.style.setProperty('--thread-top', `${top}px`);
    thread.style.setProperty('--thread-h', `${Math.max(0, bottom - top)}px`);
  };
  fit();
  new ResizeObserver(fit).observe(wrap);
}

export function initProjects(): () => void {
  // Mouse hover only: a few dots leave the node and settle back (~0.6 s).
  //    Not on keyboard focus: tabbing through the list must stay calm
  //    (focus still gets the title underline).
  const cleanups: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>('[data-project]').forEach((project) => {
    const sparks = project.querySelectorAll<HTMLElement>('[data-spark]');
    let tl: gsap.core.Timeline | null = null;
    const burst = () => {
      if (tl?.isActive()) return;
      tl = gsap.timeline();
      sparks.forEach((s, i) => {
        const angle = (i / sparks.length) * Math.PI * 2 + gsap.utils.random(-0.35, 0.35);
        const dist = gsap.utils.random(14, 26);
        tl!
          .fromTo(
            s,
            { x: 0, y: 0, opacity: 1, scale: 1 },
            { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, duration: 0.28, ease: 'expo.out' },
            i * 0.015,
          )
          .to(s, { x: 0, y: 0, opacity: 0, scale: 0.6, duration: 0.32, ease: 'power2.inOut' }, '>-0.02');
      });
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') burst();
    };
    project.addEventListener('pointerenter', onEnter);
    cleanups.push(() => {
      project.removeEventListener('pointerenter', onEnter);
      tl?.kill();
    });
  });

  return () => cleanups.forEach((c) => c());
}
