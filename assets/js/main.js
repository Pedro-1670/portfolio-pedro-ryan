const $ = s => document.querySelector(s), hero = $('#hero'), av = $('#av'), H1 = $('#h'), c = $('#cta');
const reduced = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');
function fit() { H1.style.fontSize = '100px'; const sp = [...H1.children].map(e => e.querySelector('b').getBoundingClientRect()), m = innerWidth <= 800, w = m ? Math.max(...sp.map(r => r.width)) : sp[sp.length - 1].right - sp[0].left; if (w > 0)
    H1.style.fontSize = (100 * innerWidth * (m ? .88 : .94) / w) + 'px'; }
fit();
addEventListener('resize', fit);
document.fonts?.ready.then(fit);
const items = [...document.querySelectorAll('.rv')];
if ('IntersectionObserver' in window && !reduced.matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
    } }), { threshold: 0, rootMargin: '0px 0px -30px 0px' });
    const initial = items.map(e => e.getBoundingClientRect().top < innerHeight);
    items.forEach((e, i) => { if (initial[i])
        e.classList.add('in');
    else
        io.observe(e); });
    document.documentElement.classList.add('motion-ready');
}
let x = 0, y = 0, tx = 0, ty = 0, raf = 0, visible = true, chroma = 0, chromaTarget = 0, prevTick = 0;
function tick(now) { raf = 0; const dt = Math.min(50, now - prevTick || 16); prevTick = now; const blend = 1 - Math.exp(-dt / 150); if (reduced.matches || !visible || document.hidden)
    return; x += (tx - x) * blend; y += (ty - y) * blend; chroma += (chromaTarget - chroma) * blend; if (fine.matches) {
    av.style.setProperty("--halo-scale", (.72 + chroma * .48).toFixed(3));
    av.style.setProperty("--halo-alpha", (.48 + chroma * .5).toFixed(3));
    av.style.setProperty("--color-radius", (chroma * 115).toFixed(2) + "%");
} av.style.setProperty('--mx', x.toFixed(2) + 'px'); av.style.setProperty('--my', y.toFixed(2) + 'px'); av.style.setProperty('--ry', (x * .38).toFixed(2) + 'deg'); av.style.setProperty('--rx', (-y * .38).toFixed(2) + 'deg'); if (Math.abs(tx - x) + Math.abs(ty - y) > .05 || Math.abs(chromaTarget - chroma) > .001)
    raf = requestAnimationFrame(tick); }
function wake() { if (!raf && !reduced.matches && visible && !document.hidden)
    raf = requestAnimationFrame(tick); }
hero.addEventListener('pointermove', e => { if (!fine.matches || reduced.matches)
    return; const r = hero.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; tx = (u - .5) * 24; ty = (v - .5) * 16; hero.style.setProperty('--lx', u * 100 + '%'); hero.style.setProperty('--ly', v * 100 + '%'); wake(); });
for (const event of ['pointerenter', 'focus'])
    av.addEventListener(event, () => { chromaTarget = 1; wake(); });
for (const event of ['pointerleave', 'blur'])
    av.addEventListener(event, () => { chromaTarget = 0; wake(); });
hero.addEventListener('pointerleave', () => { tx = ty = 0; wake(); });
if ('IntersectionObserver' in window)
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible)
        wake();
    else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
    } }).observe(hero);
document.addEventListener('visibilitychange', () => { if (document.hidden && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
}
else
    wake(); });
c.addEventListener('pointermove', e => { if (!fine.matches || reduced.matches)
    return; const r = c.getBoundingClientRect(); c.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * .12) + 'px'); c.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * .18) + 'px'); });
c.addEventListener('pointerleave', () => { c.style.setProperty('--bx', '0px'); c.style.setProperty('--by', '0px'); });
let scrollFrame = 0, progress = 0, last = 0;
const media = [...document.querySelectorAll('#works .case .m')], offsets = new WeakMap();
function scrollUpdate(now) { scrollFrame = 0; const dt = Math.min(50, now - last || 16); last = now; const k = 1 - Math.exp(-dt / 240); const target = Math.max(0, Math.min(1, scrollY / hero.offsetHeight)); progress += (target - progress) * k; hero.style.setProperty('--p', reduced.matches ? 0 : progress); const max = document.documentElement.scrollHeight - innerHeight; $('#reading-progress').style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')'; let moving = Math.abs(target - progress) > .001; if (!reduced.matches && innerWidth > 800) {
    for (const el of media) {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
            const goal = Math.max(-28, Math.min(28, (r.top + r.height / 2 - innerHeight / 2) * .085));
            let v = offsets.get(el) || 0;
            v += (goal - v) * k;
            offsets.set(el, v);
            el.style.setProperty('--media-y', v.toFixed(2) + 'px');
            const reveal = Math.max(0, Math.min(1, (innerHeight - r.top) / (Math.min(r.height, innerHeight) * .55)));
            el.style.setProperty('--reveal-inset', ((1 - reveal) * 12).toFixed(2) + '%');
            moving ||= Math.abs(goal - v) > .1;
        }
    }
} if (moving && !document.hidden && !reduced.matches)
    scrollFrame = requestAnimationFrame(scrollUpdate); }
function queueScroll() { if (!scrollFrame)
    scrollFrame = requestAnimationFrame(scrollUpdate); }
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);
queueScroll();
// Smooth anchor travel, native scrolling remains untouched.
let navFrame = 0;
function stopTravel() { cancelAnimationFrame(navFrame); navFrame = 0; }
for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
    addEventListener(e, stopTravel, { passive: true });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || reduced.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
    return; const dest = document.getElementById(a.hash.slice(1)); if (!dest)
    return; e.preventDefault(); stopTravel(); const from = scrollY, to = Math.min(document.documentElement.scrollHeight - innerHeight, Math.max(0, from + dest.getBoundingClientRect().top - (dest === hero ? 0 : 24))), duration = Math.min(1350, Math.max(650, Math.abs(to - from) * .32)); let began; function step(now) { began ??= now; const p = Math.min(1, (now - began) / duration), ease = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; window.scrollTo({ top: from + (to - from) * ease, behavior: 'instant' }); if (p < 1)
    navFrame = requestAnimationFrame(step);
else {
    navFrame = 0;
    history.pushState(null, '', a.hash);
    dest.setAttribute('tabindex', '-1');
    dest.focus({ preventScroll: true });
} } navFrame = requestAnimationFrame(step); });
document.getElementById('copy-email').addEventListener('click', async () => { const status = document.getElementById('email-status'); try {
    await navigator.clipboard.writeText('pedroka1670@gmail.com');
    status.textContent = 'E-mail copiado: pedroka1670@gmail.com';
}
catch {
    status.textContent = 'Selecione e copie: pedroka1670@gmail.com';
    const range = document.createRange();
    range.selectNodeContents(status);
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
} });
