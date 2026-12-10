const IDLE_MS = 140;
const NUDGE_PX = 12;

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const setScroll = (y: number) =>
  window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

const nearest = (points: number[], y: number) =>
  points.reduce((best, p) => (Math.abs(p - y) < Math.abs(best - y) ? p : best));

export type Snapper = {
  animateTo: (y: number, instant?: boolean) => void;
  snapNearest: () => void;
  destroy: () => void;
};

export function createSnapper(getSnaps: () => number[] | null): Snapper {
  let raf = 0;
  let animating = false;
  let origin: number | null = null;
  let lastY = window.scrollY;
  let dir = 0;
  let touching = false;
  let idle = 0;

  const schedule = () => {
    window.clearTimeout(idle);
    idle = window.setTimeout(settle, IDLE_MS);
  };

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    animating = false;
  };

  const animateTo = (target: number, instant = false) => {
    stop();
    const from = window.scrollY;
    const dist = target - from;
    if (instant || Math.abs(dist) < 1) {
      if (Math.abs(dist) >= 1) setScroll(target);
      lastY = target;
      origin = target;
      return;
    }
    const duration = Math.min(900, 380 + Math.abs(dist) * 0.45);
    const t0 = performance.now();
    animating = true;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const y = Math.round(from + dist * easeInOut(t));
      setScroll(y);
      lastY = y;
      if (t < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      raf = 0;
      animating = false;
      origin = target;
    };
    raf = requestAnimationFrame(step);
  };

  function settle() {
    window.clearTimeout(idle);
    if (animating || touching || origin === null) return;
    const snaps = getSnaps();
    if (!snaps || snaps.length === 0) return;
    const y = window.scrollY;
    const last = snaps[snaps.length - 1];
    const docEnd = document.documentElement.scrollHeight - window.innerHeight;
    if (y > last + 1 && origin > last + 1) {
      origin = y;
      return;
    }
    const points = docEnd > last + 1 ? [...snaps, docEnd] : snaps;
    const net = y - origin;
    let target: number;
    if (Math.abs(net) < NUDGE_PX || dir === 0) {
      target = nearest(points, y);
    } else if (Math.sign(net) === dir) {
      const from = origin;
      const ahead = points.filter((p) => (dir > 0 ? p > from + 1 : p < from - 1));
      target = ahead.length ? nearest(ahead, y) : nearest(points, y);
    } else {
      const back = points.filter((p) => (dir > 0 ? p >= y - 1 : p <= y + 1));
      target = back.length ? (dir > 0 ? back[0] : back[back.length - 1]) : nearest(points, y);
    }
    animateTo(target);
  }

  const interrupt = () => {
    if (!animating) return;
    stop();
    schedule();
  };

  const onScroll = () => {
    const y = window.scrollY;
    if (animating) return;
    if (y !== lastY) {
      if (origin === null) origin = lastY;
      dir = Math.sign(y - lastY);
    }
    lastY = y;
    schedule();
  };

  const onTouchStart = () => {
    touching = true;
    interrupt();
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (e.touches.length > 0) return;
    touching = false;
    schedule();
  };

  const passive = { passive: true } as const;
  window.addEventListener("scroll", onScroll, passive);
  window.addEventListener("scrollend", settle);
  window.addEventListener("wheel", interrupt, passive);
  window.addEventListener("keydown", interrupt);
  window.addEventListener("mousedown", interrupt);
  window.addEventListener("touchstart", onTouchStart, passive);
  window.addEventListener("touchend", onTouchEnd, passive);
  window.addEventListener("touchcancel", onTouchEnd, passive);

  return {
    animateTo,
    snapNearest() {
      const snaps = getSnaps();
      if (!snaps || snaps.length === 0) return;
      const y = window.scrollY;
      if (y > snaps[snaps.length - 1] + 1) return;
      animateTo(nearest(snaps, y), true);
    },
    destroy() {
      stop();
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("mousedown", interrupt);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    },
  };
}
