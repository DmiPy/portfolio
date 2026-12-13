/**
 * Birthday surprise. Loaded only while the gift is part of the build (src/data/gift.ts).
 * Also checks the date in the browser, so it switches itself off after `until`
 * even if nobody rebuilds the site.
 */

const holder = document.querySelector<HTMLElement>('[data-gift]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

if (holder && Date.now() <= Number(holder.dataset.until)) {
  const params = new URLSearchParams(location.search);
  if (params.has('gift')) openTicket();
  eggs();
}

function fromTemplate(sel: string): HTMLDialogElement | null {
  const tpl = holder!.querySelector<HTMLTemplateElement>(sel);
  const dlg = tpl?.content.firstElementChild?.cloneNode(true) as HTMLDialogElement | undefined;
  if (!dlg) return null;
  document.body.append(dlg);
  return dlg;
}

/* ------------------------------------------------------------------ */
/* Vernissage ticket                                                   */
/* ------------------------------------------------------------------ */

function openTicket() {
  const dlg = fromTemplate('[data-gift-ticket-tpl]');
  if (!dlg) return;
  // keep the normal address in the bar, so a copied link never contains ?gift
  const url = new URL(location.href);
  url.searchParams.delete('gift');
  history.replaceState(history.state, '', url.pathname + url.search + url.hash);

  document.documentElement.classList.add('gift-open');
  dlg.showModal();

  let leaving = false;
  const enter = () => {
    if (leaving) return;
    leaving = true;
    const done = () => {
      dlg.close();
      dlg.remove();
      document.documentElement.classList.remove('gift-open');
    };
    if (reduced.matches) return done();
    dlg.classList.add('is-torn');
    window.setTimeout(done, 1300);
  };
  dlg.querySelector('[data-gift-enter]')?.addEventListener('click', enter);
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault(); // Escape also tears the ticket
    enter();
  });
}

/* ------------------------------------------------------------------ */
/* Easter egg: 5 quick clicks on the header ticket                      */
/* ------------------------------------------------------------------ */

function eggs() {
  const stub = document.querySelector<HTMLAnchorElement>('.site-header .ticket');
  if (!stub) return;
  const HOLES = [
    [72, 30], [80, 66], [64, 58], [86, 34], [57, 28],
  ];
  let count = 0;
  let last = 0;
  let holes: HTMLElement[] = [];

  const reset = () => {
    holes.forEach((h) => h.remove());
    holes = [];
    count = 0;
  };

  stub.addEventListener('click', (e) => {
    // only on the page the ticket links to (otherwise it is a normal link)
    if (new URL(stub.href).pathname !== location.pathname) return;
    e.preventDefault();
    const now = performance.now();
    if (now - last > 2000) reset();
    last = now;
    if (count === 0) window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });

    const [x, y] = HOLES[count % HOLES.length];
    const hole = document.createElement('span');
    hole.className = 'punch';
    hole.setAttribute('aria-hidden', 'true');
    hole.style.left = `${x}%`;
    hole.style.top = `${y}%`;
    stub.append(hole);
    holes.push(hole);
    count += 1;

    if (count >= 5) {
      const dlg = fromTemplate('[data-gift-secret-tpl]');
      window.setTimeout(reset, 400);
      if (!dlg) return;
      dlg.addEventListener('close', () => dlg.remove());
      dlg.addEventListener('click', (ev) => {
        if (ev.target === dlg) dlg.close(); // click on the backdrop
      });
      dlg.showModal();
    }
  });
}
