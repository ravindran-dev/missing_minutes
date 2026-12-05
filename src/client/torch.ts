import { useEffect, useRef, type RefObject } from 'react';

type Point = [number, number];
export type Torch = { moveTo: (fx: number, fy: number) => void };

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * A torch beam for a container: writes --tx, --ty and --r (px) on it.
 * The CSS does the drawing. No React state per move, one rect read per
 * pointerenter, pointerdown, resize or scroll. Reduced motion: static.
 */
export const useTorch = (
  ref: RefObject<HTMLElement | null>,
  opts: { rest: Point; sweep?: Point[]; radius: number }
) => {
  const api = useRef<Torch>({ moveTo: () => undefined });
  const config = useRef(opts);
  useEffect(() => {
    config.current = opts;
  });
  useEffect(() => {
    const el = ref.current;
    const handle = api.current;
    if (!el) return;
    const { rest, sweep, radius } = config.current;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 1;
    let h = 1;
    let left = 0;
    let top = 0;
    let stale = true;
    let cx = rest[0] * w;
    let cy = rest[1] * h;
    let px = 0;
    let py = 0;
    let hold = false;
    let raf = 0;
    const t0 = performance.now();

    const put = () => {
      el.style.setProperty('--tx', `${cx.toFixed(1)}px`);
      el.style.setProperty('--ty', `${cy.toFixed(1)}px`);
    };
    const measure = () => {
      const b = el.getBoundingClientRect();
      const first = w === 1 && h === 1;
      w = Math.max(1, b.width);
      h = Math.max(1, b.height);
      left = b.left;
      top = b.top;
      stale = false;
      el.style.setProperty('--r', `${(Math.min(w, h) * radius).toFixed(1)}px`);
      if (first || calm) {
        cx = rest[0] * w;
        cy = rest[1] * h;
        put();
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (calm) return () => observer.disconnect();

    const sweepAt = (now: number): Point => {
      const pts = sweep!;
      const t = Math.max(0, now - t0) / 3600;
      const i = Math.floor(t) % pts.length;
      const a = pts[i]!;
      const b = pts[(i + 1) % pts.length]!;
      const k = smooth(Math.min(1, Math.max(0, (t % 1) * 1.3)));
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    };
    const frame = (now: number) => {
      raf = 0;
      let gx = px;
      let gy = py;
      if (!hold) {
        const [fx, fy] = sweep ? sweepAt(now) : rest;
        gx = fx * w;
        gy = fy * h;
      }
      cx += (gx - cx) * 0.14;
      cy += (gy - cy) * 0.14;
      put();
      if ((sweep && !hold) || Math.hypot(gx - cx, gy - cy) > 0.4)
        raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const follow = (e: PointerEvent) => {
      if (stale) measure();
      px = Math.min(w, Math.max(0, e.clientX - left));
      py = Math.min(h, Math.max(0, e.clientY - top));
      hold = true;
      wake();
    };
    const refresh = () => {
      stale = true;
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && sweep) {
        hold = false;
        wake();
      }
    };
    handle.moveTo = (fx, fy) => {
      if (stale) measure();
      px = fx * w;
      py = fy * h;
      hold = true;
      wake();
    };
    el.addEventListener('pointerenter', measure);
    el.addEventListener('pointerdown', measure);
    el.addEventListener('pointermove', follow);
    el.addEventListener('pointerdown', follow);
    el.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', refresh, true);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      el.removeEventListener('pointerenter', measure);
      el.removeEventListener('pointerdown', measure);
      el.removeEventListener('pointermove', follow);
      el.removeEventListener('pointerdown', follow);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', refresh, true);
      handle.moveTo = () => undefined;
    };
  }, [ref]);
  return api;
};
