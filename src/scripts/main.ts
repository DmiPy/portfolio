/**
 * Progressive enhancement only: every piece of content is in the HTML.
 * - Hero vitrine that plays the five research states (pausable, no scroll pinning)
 * - Reveal-on-scroll, timeline progress, chart drawing
 * - Small menu / language-link conveniences
 */

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ */
/* Hero vitrine: plays the five states by itself (no scroll pinning)    */
/* ------------------------------------------------------------------ */

function heroLive() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const stages = Array.from(hero.querySelectorAll<HTMLElement>('.stage'));
  const captions = Array.from(hero.querySelectorAll<HTMLElement>('[data-caption]'));
  const ticks = Array.from(hero.querySelectorAll<HTMLButtonElement>('[data-goto]'));
  const counter = hero.querySelector<HTMLElement>('[data-readout-n]');
  const vitrine = hero.querySelector<HTMLElement>('[data-vitrine]');
  const tag = hero.querySelector<HTMLElement>('[data-scan-tag]');
  const toggle = hero.querySelector<HTMLButtonElement>('[data-play]');
  const N = stages.length;
  if (!vitrine || N < 2) return;

  const HOLD = 2600; // ms a state stays visible
  const SCAN = 1400; // ms of the scan line passing over the vitrine
  const pad = (i: number) => String(i + 1).padStart(2, '0');

  let enabled = false;
  let playing = true;
  let visible = true;
  let current = 0;
  let next = 1;
  let phase: 'hold' | 'scan' = 'hold';
  let phaseStart = 0;
  let lastFrame = 0;
  let raf = 0;
  let shown = -1;

  const setShown = (i: number) => {
    if (i === shown) return;
    shown = i;
    captions.forEach((c, j) => c.toggleAttribute('data-active', j === i));
    ticks.forEach((t, j) => (j === i ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current')));
    if (counter) counter.textContent = pad(i);
  };
  const setBase = (i: number) => {
    stages.forEach((s, j) => {
      s.style.setProperty('--r', j === i ? '1' : '0');
      s.style.setProperty('--zi', j === i ? '1' : '0');
    });
    current = i;
    setShown(i);
  };
  const startScan = (i: number, now: number) => {
    next = i;
    phase = 'scan';
    phaseStart = now;
    stages[i].style.setProperty('--zi', '2');
    stages[i].style.setProperty('--r', '0');
    if (i === 0) stages[0].style.setProperty('--z', '0');
    if (tag) tag.textContent = `SCAN ${pad(current)} → ${pad(i)}`;
  };

  const frame = (now: number) => {
    raf = 0;
    if (!enabled || !visible) return;
    lastFrame = now;
    const t = now - phaseStart;
    if (phase === 'hold') {
      // the photo slowly zooms toward the outlined unit cell
      if (current === 0) stages[0].style.setProperty('--z', (smooth(0, HOLD, t) * 0.6).toFixed(4));
      if (!playing) return; // paused: stay on this state
      if (t >= HOLD) startScan((current + 1) % N, now);
    } else {
      const r = smooth(0, SCAN, t);
      stages[next].style.setProperty('--r', r.toFixed(4));
      vitrine.style.setProperty('--scan', r.toFixed(4));
      vitrine.style.setProperty('--scan-o', '1');
      if (r >= 0.5) setShown(next);
      if (t >= SCAN) {
        vitrine.style.setProperty('--scan-o', '0');
        setBase(next);
        phase = 'hold';
        phaseStart = now;
      }
    }
    raf = requestAnimationFrame(frame);
  };

  const run = () => {
    if (raf || !enabled || !visible) return;
    const now = performance.now();
    if (lastFrame) phaseStart += now - lastFrame; // continue where we stopped
    lastFrame = now;
    raf = requestAnimationFrame(frame);
  };
  const halt = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const setPlaying = (p: boolean) => {
    playing = p;
    if (toggle) {
      toggle.toggleAttribute('data-paused', !p);
      toggle.setAttribute('aria-label', (p ? toggle.dataset.labelPause : toggle.dataset.labelPlay) ?? '');
    }
    if (p) {
      if (phase === 'hold') phaseStart = Math.min(phaseStart, performance.now() - HOLD * 0.6);
      run();
    }
  };

  toggle?.addEventListener('click', () => setPlaying(!playing));
  ticks.forEach((btn, i) =>
    btn.addEventListener('click', () => {
      if (!enabled) return;
      setPlaying(false);
      if (phase === 'scan') setBase(next); // finish the running scan first
      if (i === current) return;
      halt();
      lastFrame = 0;
      startScan(i, performance.now());
      raf = requestAnimationFrame(frame);
    }),
  );

  // only animate while the vitrine is on screen and the tab is visible
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting && !document.hidden;
    visible ? run() : halt();
  });
  io.observe(vitrine);
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden && vitrine.getBoundingClientRect().bottom > 0;
    visible ? run() : halt();
  });

  const apply = () => {
    const want = !reduced.matches;
    if (want === enabled) return;
    enabled = want;
    hero.classList.toggle('is-live', enabled);
    if (enabled) {
      setBase(0);
      phase = 'hold';
      phaseStart = performance.now() + 900; // let the entrance finish first
      lastFrame = 0;
      run();
    } else {
      halt();
      stages.forEach((s) => ['--r', '--z', '--zi'].forEach((k) => s.style.removeProperty(k)));
      vitrine.style.removeProperty('--scan');
      vitrine.style.removeProperty('--scan-o');
    }
  };
  apply();
  reduced.addEventListener('change', apply);
}

/* ------------------------------------------------------------------ */
/* Reveal on scroll                                                    */
/* ------------------------------------------------------------------ */

function reveals() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal, [data-chart]'));
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* Timeline progress line                                              */
/* ------------------------------------------------------------------ */

function timeline() {
  const tl = document.querySelector<HTMLElement>('[data-timeline]');
  if (!tl) return;
  let queued = false;
  const update = () => {
    queued = false;
    if (reduced.matches) {
      tl.style.setProperty('--tl', '1');
      return;
    }
    const r = tl.getBoundingClientRect();
    const p = clamp((window.innerHeight * 0.65 - r.top) / r.height);
    tl.style.setProperty('--tl', p.toFixed(4));
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  reduced.addEventListener('change', update);
  update();
}

/* ------------------------------------------------------------------ */
/* Menu & language links                                               */
/* ------------------------------------------------------------------ */

function menu() {
  const details = document.querySelector<HTMLDetailsElement>('[data-menu]');
  if (!details) return;
  details.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (details.open = false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && details.open) {
      details.open = false;
      details.querySelector('summary')?.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (details.open && !details.contains(e.target as Node)) details.open = false;
  });
}

function langLinks() {
  // keep the visitor on the same exhibit when switching language
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
    a.addEventListener('click', () => {
      if (location.hash && !a.href.includes('#')) a.href = a.href + location.hash;
    });
  });
}

function navSpy() {
  // marks the hall (section) the visitor is currently in
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
  const sections = links
    .map((a) => document.getElementById(a.dataset.nav ?? ''))
    .filter((s): s is HTMLElement => !!s);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) =>
          a.dataset.nav === e.target.id ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
        );
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
  const hero = document.querySelector('[data-hero]');
  if (hero)
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) links.forEach((a) => a.removeAttribute('aria-current'));
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
}

function motionClass() {
  reduced.addEventListener('change', () => root.classList.toggle('motion-ok', !reduced.matches));
}

heroLive();
reveals();
timeline();
menu();
langLinks();
navSpy();
motionClass();
