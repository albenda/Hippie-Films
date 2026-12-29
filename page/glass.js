// Clear glass for the section bar. Safari cannot bend what is behind an element, so the strip of page under the bar is
// painted to a small canvas and bent by a shader: Snell refraction through a rounded rim, a little dispersion, edge light.
(() => {
const D = document, nb = D.querySelector('.nb'), bar = nb.querySelector('div'), nc = nb.querySelector('.nc'), M = 26;
if (matchMedia('(prefers-reduced-transparency:reduce),(prefers-contrast:more)').matches) return;
const cv = D.createElement('canvas'), gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false }); if (!gl) return;
const src = D.createElement('canvas'), g = src.getContext('2d', { alpha: false }), tiny = D.createElement('canvas'), tg = tiny.getContext('2d', { willReadFrequently: true });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FS = `#version 300 es
precision highp float;out vec4 F;uniform sampler2D t;uniform vec2 R;uniform vec4 A,B,L;uniform float a,k,q;
float rr(vec2 p,vec4 b){vec2 h=b.zw*.5,q=abs(p-b.xy-h)-h+h.y;return length(max(q,0.))+min(max(q.x,q.y),0.)-h.y;}
vec2 gr(vec2 p,vec4 b){vec2 h=b.zw*.5,c=p-b.xy-h,q=vec2(max(abs(c.x)-h.x+h.y,0.)*sign(c.x),c.y);return q/max(length(q),.001);}
// how far a ray lands from where it entered: squircle rim of width w and height z, flat in the middle
vec2 bend(float d,vec2 n,float w,float z){float x=clamp(-d/w,.004,1.),u=1.-x,s=pow(1.-u*u*u*u,.25),e=u*u*u/(s*s*s)*z/w;vec3 r=refract(vec3(0,0,-1),normalize(vec3(n*e,1.)),1./1.5);return r.xy/-r.z*(s*z+z*.35);}
vec3 soft(vec2 p,float r){float l=log2(max(r*k*.7,1.));vec3 c=textureLod(t,p/R,l).rgb*2.;c+=textureLod(t,(p+vec2(r,r*.4))/R,l).rgb+textureLod(t,(p+vec2(-r*.4,r))/R,l).rgb+textureLod(t,(p+vec2(-r,-r*.4))/R,l).rgb+textureLod(t,(p+vec2(r*.4,-r))/R,l).rgb;return c/6.;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*k-gl_FragCoord.y)/k;float da=rr(p,A),db=rr(p,B),d=min(da,db);vec4 b=da<db?A:B;
float sh=.26*exp(-pow(max(rr(p-vec2(0,5),b),0.)/11.,1.4));
if(d>1.){F=vec4(0,0,0,sh);return;}
vec2 n=gr(p,b),o=bend(d,n,23.,31.);float lim=max(b.w*.5+d,0.)+4.,l=length(o);if(l>b.w*.5-lim+4.&&l>0.)o*=min(1.,(b.w*.5+4.)/l);
float dl=rr(p,L),li=a*smoothstep(.5,-.5,dl);vec2 m=gr(p,L);
if(li>0.){vec2 c=L.xy+L.zw*.5;o+=li*(bend(dl,m,15.,17.)-(p-c)*.16);}
float fr=mix(.6,mix(1.2,9.,q),smoothstep(2.,15.,-d))*(1.-.3*li);vec3 c=vec3(soft(p+o*.94,fr).r,soft(p+o,fr).g,soft(p+o*1.06,fr).b);
float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,1.18);
float f=dot(n,normalize(vec2(-.55,-.83))),in_=max(-d,0.);
c*=1.-.3*exp(-in_/3.2)*smoothstep(.25,.9,y);
c+=(1.-.85*y)*(.35+c*.8)*exp(-in_/5.)*(.5*pow(max(f,0.),2.4)+.36*pow(max(-f,0.),2.4));
c=mix(c,vec3(1),(1.-smoothstep(.5,1.7,in_))*(.2+.72*pow(abs(f),1.5)*(f>0.?1.:.78)));
if(li>0.){float il=max(-dl,0.),q=dot(m,normalize(vec2(-.55,-.83)));c+=li*(1.-.8*y)*(.05+(.2+c*.5)*exp(-il/4.)*(.16+.4*q*q));c=mix(c,vec3(1),li*(1.-smoothstep(.4,1.5,il))*(.16+.5*pow(abs(q),1.5)));}
float e=smoothstep(.5,-.5,d);F=vec4(clamp(c,0.,1.)*e,mix(sh,1.,e));}`;
const sh = (y, s) => { const o = gl.createShader(y); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
const P = gl.createProgram(); try { gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); } catch (e) { console.warn(e); return; }
gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0);
gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
const U = n => gl.getUniformLocation(P, n), u = { R: U('R'), A: U('A'), B: U('B'), L: U('L'), a: U('a'), k: U('k'), q: U('q') };
// what the page is made of, read once and again when the layout changes
let cap = 9, secs = [], stale = true, W = 0, H = 0, K = 1, boxA, boxB;
const pic = s => { const i = new Image(); i.src = s; i.onload = () => { dirty = true; }; return i; };
const read = () => { stale = false; secs = [...D.querySelectorAll('main>section,body>header,body>footer')].map(root => { const it = [], tw = D.createTreeWalker(root, 5); let n = root;
  do { if (n.nodeType === 3) { const e = n.parentElement; if (!n.data.trim() || !e || e.closest('.vh,svg,option,[hidden]')) continue; const s = getComputedStyle(e), b = e.getBoundingClientRect(); if (!b.width) continue; const w = [], r = D.createRange(), re = /\S+/g; let m;
      while ((m = re.exec(n.data))) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getBoundingClientRect(); w.push([m[0], q.left - b.left, q.top - b.top]); }
      it.push({ e, w, c: s.color, o: +s.opacity, f: `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, d: s.direction, l: s.letterSpacing }); continue; }
    if (n.closest('svg') && n.tagName !== 'svg') continue; const t = n.tagName, s = getComputedStyle(n);
    if (t === 'IMG' || t === 'VIDEO') it.push({ e: n, m: 1, z: s.objectFit === 'cover', ps: n.poster && pic(n.poster), tf: !!n.closest('.pl'), sl: n.matches('.sl img+img') });
    else if (t === 'svg') { if (n.closest('.nb')) continue; const c = n.cloneNode(true), us = n.querySelector('use'); if (us) c.innerHTML = D.querySelector(us.getAttribute('href')).outerHTML; const b = n.getBoundingClientRect(); if (!b.width) continue; c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', b.width * 2); c.setAttribute('height', b.height * 2); c.style.color = s.color; it.push({ e: n, v: pic('data:image/svg+xml,' + encodeURIComponent(c.outerHTML)) }); }
    else { const bg = s.backgroundColor, bw = parseFloat(s.borderTopWidth); if (n !== root && (!/, 0\)$|transparent/.test(bg) || bw)) it.push({ e: n, b: /, 0\)$/.test(bg) ? 0 : bg, bw, bc: s.borderTopColor, r: parseFloat(s.borderTopLeftRadius) || 0 }); }
  } while ((n = tw.nextNode()));
  return { root, it, hero: root.classList.contains('hero') }; }); };
const paint = (X, Y) => { let live = false; g.setTransform(K, 0, 0, K, -X * K, -Y * K); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(X, Y, W, H); const x2 = X + W, y2 = Y + H, off = b => b.right < X || b.left > x2 || b.bottom < Y || b.top > y2 || !b.width;
  for (const s of secs) { const sb = s.root.getBoundingClientRect(); if (off(sb)) continue; const ph = s.hero && innerWidth < 761;
    for (const i of s.it) { const e = i.e, b = e.getBoundingClientRect(); if (off(b)) continue;
      if (i.m) { if (ph && !e.closest('.on')) continue; let v = e, w = e.naturalWidth || e.videoWidth, h = e.naturalHeight || e.videoHeight; if (e.tagName === 'VIDEO') { if (!e.paused) live = true; if (e.readyState < 2) { v = i.ps; w = v && v.naturalWidth; h = v && v.naturalHeight; } } if (!w) { live = true; continue; }
        const q = i.tf ? e.offsetWidth : b.width, z = i.tf ? e.offsetHeight : b.height, cx = b.left + b.width / 2, cy = b.top + b.height / 2; let sx = 0, sy = 0, sw = w, sH = h; if (i.z) { const f = Math.max(q / w, z / h), [ox, oy] = getComputedStyle(e).objectPosition.split(' ').map(parseFloat); sw = q / f; sH = z / f; sx = (w - sw) * ox / 100; sy = (h - sH) * oy / 100; }
        g.save(); g.translate(cx, cy); if (i.tf) { const m = new DOMMatrix(getComputedStyle(e).transform); g.rotate(Math.atan2(m.b, m.a)); } if (i.sl) { const c = parseFloat(e.parentElement.style.getPropertyValue('--x')) / 100 * q; g.beginPath(); g.rect(c - q / 2, -z / 2, q, z); g.clip(); } try { g.drawImage(v, sx, sy, sw, sH, -q / 2, -z / 2, q, z); } catch (_) {} g.restore(); }
      else if (i.w) { g.globalAlpha = i.o; g.font = i.f; g.fillStyle = i.c; g.direction = i.d; g.textAlign = 'left'; if ('letterSpacing' in g) g.letterSpacing = i.l === 'normal' ? '0px' : i.l; const as = i.as || (i.as = g.measureText('א').fontBoundingBoxAscent); for (const [t, x, y] of i.w) if (b.top + y < y2 && b.top + y + as * 1.4 > Y) g.fillText(t, b.left + x, b.top + y + as); g.globalAlpha = 1; }
      else if (i.v) { if (i.v.naturalWidth) g.drawImage(i.v, b.left, b.top, b.width, b.height); else live = true; }
      else { g.beginPath(); g.roundRect ? g.roundRect(b.left, b.top, b.width, b.height, Math.min(i.r, b.height / 2)) : g.rect(b.left, b.top, b.width, b.height); if (i.b) { g.fillStyle = i.b; g.fill(); } if (i.bw) { g.strokeStyle = i.bc; g.lineWidth = i.bw; g.stroke(); } } }
    if (s.hero) { const q = g.createLinearGradient(0, sb.top, 0, sb.top + 230); q.addColorStop(0, 'rgba(0,0,0,.72)'); q.addColorStop(.55, 'rgba(0,0,0,.3)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(sb.left, sb.top, sb.width, 230); const h = sb.height * .42, z = g.createLinearGradient(0, sb.bottom - h, 0, sb.bottom); z.addColorStop(0, 'rgba(0,0,0,0)'); z.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = z; g.fillRect(sb.left, sb.bottom - h, sb.width, h); } }
  return live; };
// labels turn dark over bright pictures and white over dark ones, each by what is under it
const as = [...nb.querySelectorAll('a')], dark = as.map(() => false), when = as.map(() => 0); let at = 0, busy = 0, want = 0;
const tone = now => { if (now - at < 110) return; at = now; tiny.width = as.length * 6; tiny.height = 3; const nr = nb.getBoundingClientRect(); as.forEach((a, i) => { const b = a.getBoundingClientRect(); tg.drawImage(src, (b.left - nr.left + M + 8) * K, (b.top - nr.top + M + 12) * K, (b.width - 16) * K, (b.height - 24) * K, i * 6, 0, 6, 3); }); const d = tg.getImageData(0, 0, tiny.width, 3).data, li = v => (v /= 255) <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  let mx = 0; as.forEach((a, i) => { let s = 0, s2 = 0, e = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) { const o = (y * tiny.width + i * 6 + x) * 4; const v = .2126 * li(d[o]) + .7152 * li(d[o + 1]) + .0722 * li(d[o + 2]); s += v; s2 += v * v; e += (.2126 * d[o] + .7152 * d[o + 1] + .0722 * d[o + 2]) / 18; } s /= 18; mx = Math.max(mx, Math.sqrt(Math.max(0, s2 / 18 - s * s))); s = li(e); const n = dark[i] ? s > .19 : s > .26; if (n !== dark[i] && now - when[i] > 450) { when[i] = now; dark[i] = n; a.classList.toggle('dk', n); } }); want = Math.min(1, Math.max(0, (mx - .1) / .22)); };
const size = () => { const n = nb.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2.5), sc = nb.offsetWidth ? n.width / nb.offsetWidth : 1; W = nb.offsetWidth + 2 * M; H = nb.offsetHeight + 2 * M; K = Math.min(k, cap); for (const c of [cv, src]) { c.width = Math.round(W * K); c.height = Math.round(H * K); } cv.style.width = W + 'px'; cv.style.height = H + 'px'; const q = e => { const b = e.getBoundingClientRect(); return [(b.left - n.left) / sc + M, (b.top - n.top) / sc + M, b.width / sc, b.height / sc]; }; boxA = q(bar); boxB = q(nc); gl.viewport(0, 0, cv.width, cv.height); dirty = true; stale = true; };
// the lens rides a spring to the current section
const ln = { x: 0, w: 60, a: 0, vx: 0, vw: 0 }; let cost = 0, cnt = 0, dirty = true, live = false, last = 0, lt = 0, sy = -1, run = false;
const step = dt => { const c = bar.querySelector('[aria-current]'), ta = c ? 1 : 0, tx = c ? c.offsetLeft : ln.x, tw = c ? c.offsetWidth : ln.w; if (ln.a < .02 || calm) { ln.x = tx; ln.w = tw; ln.vx = ln.vw = 0; } const h = dt / 4; for (let i = 0; i < 4; i++) { ln.vx += (230 * (tx - ln.x) - 21 * ln.vx) * h; ln.x += ln.vx * h; ln.vw += (230 * (tw - ln.w) - 21 * ln.vw) * h; ln.w += ln.vw * h; } const pa = ln.a; ln.a += (ta - ln.a) * Math.min(1, dt * 9); return Math.abs(ln.vx) + Math.abs(ln.vw) > .5 || Math.abs(tx - ln.x) > .2 || Math.abs(pa - ln.a) > .002; };
const off = () => { run = false; nb.classList.remove('gg'); cv.remove(); as.forEach(a => a.classList.remove('dk')); };
const frame = now => { if (!run) return; requestAnimationFrame(frame); try { const t = performance.now(), f = last; draw(now); // a phone that can't keep up gets fewer pixels, then the plain glass
  if (last !== f && ++cnt > 20) { cost += (performance.now() - t - cost) * .05; if (cnt > 80 && cost > (cap < 2 ? 24 : 11)) { if (cap < 2) off(); else { cap = 1.5; cnt = cost = 0; size(); } } } } catch (e) { console.warn(e); off(); } };
const draw = now => { const dt = Math.min(.034, (now - lt) / 1000); lt = now; const mv = step(dt) | (Math.abs(want - busy) > .01); busy += (want - busy) * Math.min(1, dt * 8); if (nb.classList.contains('up') && now - last > 500) return; if (!mv && !dirty && !live && scrollY === sy) return; if (D.querySelector('dialog[open]')) return; if (stale) read(); dirty = false; sy = scrollY; last = nb.classList.contains('up') ? last : now;
  const n = nb.getBoundingClientRect(); live = paint(n.left - M, Math.max(n.top, -90) - M); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
  const st = Math.min(6, Math.abs(ln.vx) * .008); gl.uniform2f(u.R, W, H); gl.uniform4fv(u.A, boxA); gl.uniform4fv(u.B, boxB); gl.uniform4f(u.L, boxA[0] + ln.x - st, boxA[1] + 6 + st * .4, ln.w + 2 * st, boxA[3] - 12 - st * .8); gl.uniform1f(u.a, ln.a); gl.uniform1f(u.k, K); gl.uniform1f(u.q, busy); gl.drawArrays(gl.TRIANGLES, 0, 3); tone(now); };
cv.addEventListener('webglcontextlost', off);
nb.prepend(cv); nb.classList.add('gg'); size(); new ResizeObserver(size).observe(nb); new ResizeObserver(() => { stale = dirty = true; }).observe(D.body); addEventListener('resize', size); D.fonts && D.fonts.ready.then(size);
for (const e of ['scroll', 'input', 'load', 'transitionend', 'click']) D.addEventListener(e, () => { dirty = true; }, { capture: true, passive: true });
D.addEventListener('visibilitychange', () => { const o = !D.hidden; if (!cv.isConnected) return; if (o && !run) { run = true; requestAnimationFrame(frame); } else run = o; }); run = true; requestAnimationFrame(frame);
})();
