// Interaksi situs Semut Merah. Vanilla, tanpa dependensi.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)] as T[];
const track = (name: string, data?: Record<string, unknown>) => (window as any).umami?.track(name, data);

/* 1. Muncul saat scroll, dengan jeda bertahap untuk grup */
$$('[data-stagger]').forEach((g) => $$('.reveal', g).forEach((el, i) => el.style.setProperty('--i', String(i % 6))));
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
);
$$('.reveal').forEach((el) => io.observe(el));

/* 2. Header sembunyi saat scroll turun, muncul saat naik + progres baca */
const nav = document.querySelector<HTMLElement>('.nav');
const prog = document.querySelector<HTMLElement>('.read-progress');
const article = document.querySelector<HTMLElement>('[data-progress]');
let lastY = scrollY, ticking = false;
const parallax = reduce ? [] : $$('.parallax');
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    if (nav && !document.querySelector('.nav-menu[open]')) nav.classList.toggle('is-hidden', y > lastY && y > 120);
    lastY = y;
    if (prog && article) {
      const r = article.getBoundingClientRect();
      prog.style.setProperty('--p', String(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))));
    }
    parallax.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.setProperty('--py', `${((r.top + r.height / 2 - innerHeight / 2) * -0.08).toFixed(1)}px`);
    });
    ticking = false;
  });
}, { passive: true });

/* 3. Angka menghitung naik */
const countIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  countIO.unobserve(e.target);
  const el = e.target as HTMLElement;
  const m = (el.textContent || '').match(/^(\D*)(\d+)(.*)$/);
  if (!m || reduce) return;
  const [, pre, num, post] = m, end = +num, t0 = performance.now(), dur = 1200;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
    el.textContent = pre + v + post;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}), { threshold: 0.6 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* 4. Rail geser: titik indikator */
$$('.rail').forEach((rail) => {
  const dots = rail.nextElementSibling?.classList.contains('rail-dots') ? rail.nextElementSibling as HTMLElement : null;
  if (!dots) return;
  const items = [...rail.children] as HTMLElement[];
  dots.innerHTML = items.map(() => '<i></i>').join('');
  const marks = [...dots.children];
  const update = () => {
    const visible = items.filter((it) => !it.classList.contains('is-filtered-out'));
    const idx = Math.round(rail.scrollLeft / ((visible[0]?.offsetWidth || 1) + 16));
    marks.forEach((m, i) => { m.classList.toggle('on', i === idx); (m as HTMLElement).hidden = i >= visible.length; });
  };
  rail.addEventListener('scroll', update, { passive: true });
  update();
});

/* 5. Filter kategori (halaman paket) */
$$('[data-filters]').forEach((group) => {
  const target = document.querySelector<HTMLElement>(group.dataset.filters!);
  if (!target) return;
  group.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-filter]');
    if (!b) return;
    $$('button', group).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    const f = b.dataset.filter!;
    let i = 0;
    $$('[data-cat]', target).forEach((card) => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-filtered-out', !show);
      card.classList.remove('pop-in');
      if (show) { card.style.setProperty('--i', String(i++)); void card.offsetWidth; card.classList.add('pop-in', 'in'); }
    });
    target.scrollTo?.({ left: 0, behavior: 'smooth' });
    target.dispatchEvent(new Event('scroll'));
    track('filter', { kategori: f });
  });
});

/* 6. Pencari program (beranda) */
const finder = document.querySelector<HTMLElement>('[data-finder]');
if (finder) {
  const data = JSON.parse(finder.querySelector('script[type="application/json"]')!.textContent!);
  const out = finder.querySelector<HTMLElement>('.finder-result')!;
  const more = finder.querySelector<HTMLAnchorElement>('[data-finder-link]')!;
  const wa = finder.querySelector<HTMLAnchorElement>('[data-finder-wa]')!;
  const render = (key: string) => {
    const seg = data[key];
    out.innerHTML = seg.items.map((it: any, i: number) => `
      <a class="finder-card pop-in" style="--i:${i}" href="/aktivitas/${it.id}">
        <div class="photo"><img src="${it.img}" alt="" loading="lazy" width="200" height="200"></div>
        <div><b>${it.title}</b><small>${it.note}</small><div class="price">${it.price}</div></div>
      </a>`).join('');
    more.href = `/program/${key}`;
    more.textContent = `Lihat program ${seg.label.toLowerCase()} →`;
    wa.href = `https://wa.me/${data._wa}?text=${encodeURIComponent(`Halo Semut Merah, saya ingin bertanya tentang program ${seg.label.toLowerCase()}.`)}`;
  };
  finder.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-seg]');
    if (!b) return;
    $$('button[data-seg]', finder).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    render(b.dataset.seg!);
    track('finder', { segmen: b.dataset.seg });
  });
}

/* 7. Lightbox galeri */
const gal = $$<HTMLElement>('[data-lightbox]');
if (gal.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<p class="lb-cap"></p><img alt=""><button class="lb-close" aria-label="Tutup">×</button><div class="lb-nav"><button data-d="-1" aria-label="Sebelumnya">←</button><button data-d="1" aria-label="Berikutnya">→</button></div>';
  document.body.append(dlg);
  const img = dlg.querySelector('img')!, cap = dlg.querySelector('.lb-cap')!;
  let cur = 0, sx = 0;
  const show = (i: number) => {
    cur = (i + gal.length) % gal.length;
    const src = gal[cur].querySelector('img')!;
    img.src = src.currentSrc || src.src; img.alt = src.alt; cap.textContent = src.alt;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  };
  gal.forEach((g, i) => { g.setAttribute('role', 'button'); g.tabIndex = 0; g.addEventListener('click', () => { show(i); dlg.showModal(); track('lightbox'); }); });
  dlg.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('.lb-close') || t === dlg) dlg.close();
    const d = t.closest<HTMLElement>('[data-d]')?.dataset.d;
    if (d) show(cur + +d);
  });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
  dlg.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
}

/* 8. Susunan acara menyala bertahap */
const litIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('lit'); litIO.unobserve(e.target); } }), { rootMargin: '0px 0px -35% 0px' });
$$('.rundown div').forEach((el) => litIO.observe(el));

/* 9. Tombol bagikan */
$$<HTMLButtonElement>('[data-share]').forEach((b) => b.addEventListener('click', async () => {
  const data = { title: document.title, url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(location.href); b.textContent = 'Tautan disalin ✓'; }
    track('share');
  } catch { /* dibatalkan */ }
}));

/* 10. Tutup menu mobile saat link diklik / Escape */
const menu = document.querySelector<HTMLDetailsElement>('.nav-menu');
menu?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.open) menu.open = false; });

/* 11. Lacak klik WhatsApp */
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="wa.me"]');
  if (a) track('wa-click', { from: location.pathname, label: a.dataset.label || a.textContent?.trim() });
});
