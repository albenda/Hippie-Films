(() => {
const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const T = /*T*/{}, SH = /*S*/[], mob = matchMedia('(max-width:760px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const av1 = D.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably';
let stop = calm || !!(navigator.connection && navigator.connection.saveData);
// Pages has no byte ranges: Safari needs the whole file, so every clip is fetched once and played from memory
const load = v => v._l || (v._l = fetch(v.dataset.src + (av1 ? '.av1.mp4' : '.mp4')).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { v.src = URL.createObjectURL(b); v.load(); }).catch(() => { v._l = null; }));
const play = async v => { v._w = 1; if (stop) return; await load(v); if (v._w && !stop && v.src) v.play().catch(() => {}); };
const rest = v => { v._w = 0; v.pause(); };
// hero: three panels side by side, one after another on a phone
const P = $$('.pan>a'), hv = P.map(a => $('video', a)); let k = 0, seen = true;
const hero = () => { P.forEach((a, i) => a.classList.toggle('on', i === k)); hv.forEach((v, i) => { v.loop = !mob.matches; seen && (!mob.matches || i === k) ? play(v) : rest(v); }); if (mob.matches && !stop && av1 !== null) setTimeout(() => load(hv[(k + 1) % 3]), 2500); };
hv.forEach((v, i) => v.addEventListener('ended', () => { if (!mob.matches) return; k = (i + 1) % 3; hv[k].currentTime = 0; hero(); }));
if (P.length) { new IntersectionObserver(e => { seen = e[0].isIntersecting; hero(); }, { threshold: .15 }).observe($('.hero')); mob.addEventListener('change', hero); }
// loops play only while they are really on screen
const io = new IntersectionObserver(es => es.forEach(e => e.intersectionRatio > .45 ? play(e.target) : rest(e.target)), { threshold: [0, .46] });
const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !stop) { load(e.target); near.unobserve(e.target); } }), { rootMargin: '60% 0%' });
$$('video.lp').forEach(v => { io.observe(v); near.observe(v); });
// pause everything
const mo = $('.mo'), pv = () => { mo.setAttribute('aria-pressed', stop); mo.setAttribute('aria-label', stop ? T.play : T.pause); };
pv(); mo.onclick = () => { stop = !stop; pv(); $$('video').forEach(v => stop ? v.pause() : v._w && play(v)); };
// plates turn a little with the scroll; photographed from above, so they can
const pl = $('.pl'), pi = $$('.pl img'); let pon = false, pr = 0;
if (!calm) { const turn = () => { pr = 0; const b = pl.getBoundingClientRect(), t = (b.top + b.height / 2) / innerHeight - .5; pi.forEach((x, i) => { x.style.transform = `rotate(${(t * [26, -20, 32][i]).toFixed(2)}deg)`; }); };
  new IntersectionObserver(e => { pon = e[0].isIntersecting; if (pon) turn(); }).observe(pl); addEventListener('scroll', () => { if (pon && !pr) pr = requestAnimationFrame(turn); }, { passive: true }); }
// one dish: photo and drawing
const sl = $('.sl'), sr = $('input', sl); sr.addEventListener('input', () => sl.style.setProperty('--x', sr.value + '%'));
// rows
$$('.ar').forEach(a => { const r = D.getElementById(a.dataset.r), [p, n] = $$('button', a), go = s => r.scrollBy({ left: s * (D.dir === 'rtl' ? -1 : 1) * r.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  p.onclick = () => go(-1); n.onclick = () => go(1); const u = () => { const x = Math.abs(r.scrollLeft); p.disabled = x < 8; n.disabled = x > r.scrollWidth - r.clientWidth - 8; }; r.addEventListener('scroll', u, { passive: true }); addEventListener('resize', u); u(); });
// the edit: playhead over the real cut list
if ($('.cut')) {
const ev = $('.cut video'), hd = $('.tl i'), sc = $('.tl input'), rs = $('.rd b'), rt = $('.rd span'), DUR = 1529 / 30, tl = $('.tl'), OPEN = 31.2; let drag = 0;
const shot = t => { let i = 0; while (i < SH.length && SH[i] <= t) i++; return Math.min(i, SH.length - 1); };
const paint = () => { const t = ev.currentTime || 0; hd.style.transform = `translateX(${t / DUR * tl.clientWidth}px)`; const s = T.shot + ' ' + shot(t); if (rs.textContent !== s) rs.textContent = s; rt.textContent = '0:' + String(Math.floor(t)).padStart(2, '0'); if (!drag) sc.value = t; sc.setAttribute('aria-valuetext', s); if (!ev.paused || drag) requestAnimationFrame(paint); };
ev.addEventListener('loadedmetadata', () => { if (!ev.currentTime) ev.currentTime = OPEN; }); ev.addEventListener('play', paint); ev.addEventListener('seeked', paint);
sc.addEventListener('input', async () => { await load(ev); ev.currentTime = +sc.value; paint(); });
sc.addEventListener('pointerdown', () => { drag = 1; }); addEventListener('pointerup', () => { drag = 0; });
}
// brief → a ready WhatsApp message, nothing is stored or sent from here
const F = $('.f'), out = $('.ms output'), go = $('.go'), lk = $('.lk'); let like = '';
const val = n => { const e = F.elements[n]; return (e && e.value || '').trim(); };
const msg = () => { const m = T.m, L = [m.hi + (val('name') ? ', ' + m.me + ' ' + val('name') + '.' : '.'), like ? m.like.replace('%', like) : m.from], a = (x, y) => y && L.push(x + ': ' + y);
  const O = n => T.q[n][1];
  a(m.what, val('what')); a(m.when, val('when') === O('when')[2] && val('date') ? new Date(val('date') + 'T12:00').toLocaleDateString(D.documentElement.lang === 'he' ? 'he-IL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : val('when')); a(m.where, val('where')); a(m.budget, val('budget') === O('budget')[0] && val('sum') ? val('sum') : val('budget')); a(m.ref, val('ref')); a(m.tel, val('tel'));
  $('.dt').hidden = val('when') !== O('when')[2]; $('.sm').hidden = val('budget') !== O('budget')[0];
  const s = L.join('\n'); out.textContent = s; go.href = go.dataset.u + encodeURIComponent(s); };
F.addEventListener('input', msg); F.addEventListener('submit', e => e.preventDefault());
$$('[data-want]').forEach(b => b.addEventListener('click', () => { like = b.dataset.want; $('b', lk).textContent = like; $('img', lk).src = b.dataset.img; lk.hidden = false; const w = b.dataset.w; if (w) { const r = $$('[name=what]', F)[+w]; if (r) r.checked = true; } msg(); $('#talk').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); $('#talk h2').focus({ preventScroll: true }); }));
$('button', lk).onclick = () => { like = ''; lk.hidden = true; msg(); };
msg();
// section bar: a lens slides to where you are; on small screens it comes in once the header has left
const nb = $('.nb'), nl = $$('.nb a'), wide = matchMedia('(min-width:1180px)'); let top = true;
const mark = id => { nl.forEach(a => { const on = a.hash === '#' + id; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); };
const here = () => { let id = ''; $$('main>section').forEach(x => { if (x.getBoundingClientRect().top < innerHeight * .41 && nl.some(a => a.hash === '#' + x.id)) id = x.id; }); mark(id); };
const no = new IntersectionObserver(here, { rootMargin: '-40% 0% -58%' }); $$('main>section').forEach(x => no.observe(x));
const bar = () => nb.classList.toggle('up', top && !wide.matches);
new IntersectionObserver(e => { top = e[0].isIntersecting; bar(); }).observe($('header')); wide.addEventListener('change', bar);
// full screen: whole films and large photos, with the phone's back button closing it
const V = $('.vw'), vs = $('.vs'), vt = $('.vt'), films = [...new Set($$('button[data-film]').map(b => b.dataset.film))], pics = $$('.zb'); let set = [], at = 0, film = false, from;
const show = i => { at = (i + set.length) % set.length; vs.textContent = ''; const [b, s] = [$('b', vt), $('span', vt)], a = $('a', vt); a.hidden = !film;
  if (film) { const [n, d, u] = T.F[set[at]]; b.textContent = n; s.textContent = d; a.href = u; const v = Object.assign(D.createElement('video'), { controls: true, muted: true, playsInline: true, autoplay: !calm, poster: T.M + set[at] + '.webp', src: T.M + 'full/' + set[at] + '.mp4' }); v.setAttribute('aria-label', n); v.setAttribute('controlslist', 'nodownload');
    v.addEventListener('error', () => { if (v._b) return; v._b = 1; fetch(v.src).then(r => r.blob()).then(x => { if (v.isConnected) v.src = URL.createObjectURL(x); }).catch(() => {}); }); vs.append(v); }
  else { const z = set[at], im = $('img', z); b.textContent = ''; s.textContent = im.alt; vs.append(Object.assign(new Image(), { src: z.dataset.pic, alt: im.alt })); } };
const open = (f, i, el) => { film = f; set = f ? films : pics; from = el; show(i); V.showModal(); D.documentElement.style.overflow = 'hidden'; $$('video.lp,video.hv').forEach(v => v.pause()); history.pushState({ v: 1 }, ''); };
const shut = () => { if (V.open) V.close(); };
V.addEventListener('close', () => { vs.textContent = ''; D.documentElement.style.overflow = ''; if (history.state && history.state.v) history.back(); $$('video').forEach(v => v._w && play(v)); if (from) from.focus({ preventScroll: true }); });
addEventListener('popstate', shut);
$$('[data-film]').forEach(b => b.addEventListener('click', () => open(true, films.indexOf(b.dataset.film), b.tagName === 'BUTTON' ? b : null)));
pics.forEach((b, i) => b.addEventListener('click', () => open(false, i, b)));
$('.vx').onclick = shut; $('.vp').onclick = () => show(at - 1); $('.vn').onclick = () => show(at + 1);
V.addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO') return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) show(at + d * (D.dir === 'rtl' ? -1 : 1)); });
let tx = 0; vs.addEventListener('touchstart', e => { tx = e.touches.length === 1 ? e.touches[0].clientX : 0; }, { passive: true }); vs.addEventListener('touchend', e => { const d = tx && e.changedTouches[0].clientX - tx; if (Math.abs(d) > 60 && !(film && e.changedTouches[0].clientY > innerHeight - 150)) show(at + (d > 0 ? -1 : 1) * (D.dir === 'rtl' ? -1 : 1)); }, { passive: true });
vs.addEventListener('click', e => { if (e.target === vs) shut(); });
})();
