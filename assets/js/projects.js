(() => { const root = document.querySelector('#works'); if (!root)
    return; const cases = [...root.querySelectorAll('.case')], reduce = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width:901px) and (pointer:fine)'); let queued = false; const clamp = (n) => Math.max(0, Math.min(1, n)); function render() { queued = false; for (const c of cases) {
    const r = c.getBoundingClientRect(), m = c.querySelector('.m');
    if (r.bottom < 0 || r.top > innerHeight)
        continue;
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
    c.style.setProperty('--show-progress', String(clamp((innerHeight * .8 - r.top) / Math.max(1, r.height))));
    const v = desktop.matches && !reduce.matches ? (p - .5) : 0;
    m.style.setProperty('--show-y', `${v * 26}px`);
    m.style.setProperty('--show-phone', `${-v * 42}px`);
    m.style.setProperty('--show-scale', desktop.matches && !reduce.matches ? String(1.015 + Math.sin(p * Math.PI) * .025) : '1');
} } function schedule() { if (!queued) {
    queued = true;
    requestAnimationFrame(render);
} } for (const c of cases) {
    const line = document.createElement('span');
    line.className = 'show-progress';
    line.setAttribute('aria-hidden', 'true');
    c.prepend(line);
    for (const a of c.querySelectorAll('.lk a')) {
        a.addEventListener('pointermove', e => { if (!desktop.matches || reduce.matches)
            return; const r = a.getBoundingClientRect(); a.style.setProperty('--mag-x', `${(e.clientX - r.left - r.width / 2) * .12}px`); a.style.setProperty('--mag-y', `${(e.clientY - r.top - r.height / 2) * .18}px`); });
        a.addEventListener('pointerleave', () => { a.style.removeProperty('--mag-x'); a.style.removeProperty('--mag-y'); });
    }
} addEventListener('scroll', schedule, { passive: true }); addEventListener('resize', schedule, { passive: true }); reduce.addEventListener('change', schedule); schedule(); })();
