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
new IntersectionObserver(e => { seen = e[0].isIntersecting; hero(); }, { threshold: .15 }).observe($('.hero'));
mob.addEventListener('change', hero);
// loops play only while they are really on screen
const io = new IntersectionObserver(es => es.forEach(e => e.intersectionRatio > .45 ? play(e.target) : rest(e.target)), { threshold: [0, .46] });
const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !stop) { load(e.target); near.unobserve(e.target); } }), { rootMargin: '60% 0%' });
$$('video.lp').forEach(v => { io.observe(v); near.observe(v); });
// pause everything
const mo = $('.mo'), pv = () => { mo.setAttribute('aria-pressed', stop); mo.setAttribute('aria-label', stop ? T.play : T.pause); };
pv(); mo.onclick = () => { stop = !stop; pv(); $$('video').forEach(v => stop ? v.pause() : v._w && play(v)); };
// sound: a real recording of the sea, off until asked for
const so = $('.so1'); let au;
so.onclick = () => { au = au || Object.assign(new Audio(so.dataset.src), { loop: true, volume: 0 }); const on = so.getAttribute('aria-pressed') !== 'true'; so.setAttribute('aria-pressed', on); so.setAttribute('aria-label', on ? T.soundOff : T.soundOn);
  clearInterval(au.f); if (on) au.play().catch(() => {}); au.f = setInterval(() => { const n = au.volume + (on ? .05 : -.08); au.volume = Math.max(0, Math.min(.8, n)); if (n <= 0 || n >= .8) { clearInterval(au.f); if (!on) au.pause(); } }, 50); };
D.addEventListener('visibilitychange', () => { if (au && D.hidden) au.pause(); else if (au && so.getAttribute('aria-pressed') === 'true') au.play(); });
// rows
$$('.ar').forEach(a => { const r = D.getElementById(a.dataset.r), [p, n] = $$('button', a), go = s => r.scrollBy({ left: s * (D.dir === 'rtl' ? -1 : 1) * r.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  p.onclick = () => go(-1); n.onclick = () => go(1); const u = () => { const x = Math.abs(r.scrollLeft); p.disabled = x < 8; n.disabled = x > r.scrollWidth - r.clientWidth - 8; }; r.addEventListener('scroll', u, { passive: true }); addEventListener('resize', u); u(); });
// the edit: playhead over the real cut list
const ev = $('.cut video'), hd = $('.tl i'), sc = $('.tl input'), rs = $('.rd b'), rt = $('.rd span'), DUR = 1529 / 30, tl = $('.tl'), OPEN = 31.2; let drag = 0;
const shot = t => { let i = 0; while (i < SH.length && SH[i] <= t) i++; return Math.min(i, SH.length - 1); };
const paint = () => { const t = ev.currentTime || 0; hd.style.transform = `translateX(${t / DUR * tl.clientWidth}px)`; const s = T.shot + ' ' + shot(t); if (rs.textContent !== s) rs.textContent = s; rt.textContent = '0:' + String(Math.floor(t)).padStart(2, '0'); if (!drag) sc.value = t; sc.setAttribute('aria-valuetext', s); if (!ev.paused || drag) requestAnimationFrame(paint); };
ev.addEventListener('loadedmetadata', () => { if (!ev.currentTime) ev.currentTime = OPEN; }); ev.addEventListener('play', paint); ev.addEventListener('seeked', paint);
sc.addEventListener('input', async () => { await load(ev); ev.currentTime = +sc.value; paint(); });
sc.addEventListener('pointerdown', () => { drag = 1; }); addEventListener('pointerup', () => { drag = 0; });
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
// small contact button: after the opening, never over the form
const fab = $('.fab'), hide = new Set(); const fo = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? hide.add(e.target) : hide.delete(e.target)); sh(); }), sh = () => fab.classList.toggle('on', !hide.size && (mob.matches || up)); let up = false, ly = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - ly) > 24) { up = y < ly; ly = y; sh(); } }, { passive: true }); [$('.hero'), $('.tl'), $('#talk'), $('footer')].forEach(x => fo.observe(x));
})();
