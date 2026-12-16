(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !Element.prototype.animate)
        return;
    const root = document.documentElement, hero = document.getElementById('hero');
    root.classList.add('local-motion');
    const ease = 'cubic-bezier(.16,1,.3,1)';
    const anim = (el, frames, duration, delay = 0) => el.animate(frames, { duration, delay, easing: ease, fill: 'backwards' });
    if (scrollY < 30) {
        document.querySelectorAll('nav:not(#floating-nav) a').forEach((e, i) => anim(e, [{ opacity: 1, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], 450, i * 35));
        document.querySelectorAll('#h b').forEach((e, i) => anim(e, [{ translate: '0 110%' }, { translate: '0 0' }], 1600, 100 + i * 160));
        anim(document.getElementById('av'), [{ opacity: 0, scale: .82 }, { opacity: 1, scale: 1 }], 1800, 200);
        for (const [i, id] of ['tx', 'cta'].entries())
            anim(document.getElementById(id), [{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], 1100, 800 + i * 120);
    }
    const seen = new IntersectionObserver(entries => { for (const { target, isIntersecting } of entries) {
        if (!isIntersecting)
            continue;
        seen.unobserve(target);
        if (target.matches('.case')) {
            const m = target.querySelector('.m');
            if (m)
                anim(m, [{ clipPath: 'inset(35% 12% 35% 12% round 12px)', opacity: .3 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }], 1450, 80);
            for (const [i, e] of [...target.querySelectorAll('.case-head,.t')].entries())
                anim(e, [{ opacity: .1, translate: '0 65px' }, { opacity: 1, translate: '0 0' }], 1200, i * 180);
        }
        else
            anim(target, [{ opacity: .15, translate: '0 48px' }, { opacity: 1, translate: '0 0' }], 1100);
    } }, { threshold: .05 });
    document.querySelectorAll('.rv,.case').forEach(e => { if (e.getBoundingClientRect().top > innerHeight && !e.parentElement.closest('.rv,.case'))
        seen.observe(e); });
    document.querySelectorAll('.case').forEach(e => seen.observe(e));
    let target = scrollY, frame = 0, last = 0;
    const desktop = matchMedia('(min-width:801px) and (pointer:fine)');
    function stop() { cancelAnimationFrame(frame); frame = 0; target = scrollY; last = 0; }
    function step(t) { const dt = Math.min(40, last ? t - last : 16); last = t; const diff = target - scrollY; if (Math.abs(diff) < 1) {
        window.scrollTo(0, target);
        frame = 0;
        last = 0;
        return;
    } window.scrollTo(0, scrollY + diff * (1 - Math.exp(-dt / 135))); frame = requestAnimationFrame(step); }
    addEventListener('wheel', e => { if (mq.matches || !desktop.matches || e.ctrlKey || !e.cancelable || e.target.closest('textarea,select,[contenteditable],#floating-nav'))
        return; e.preventDefault(); const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1); target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, (frame ? target : scrollY) + delta)); if (!frame)
        frame = requestAnimationFrame(step); }, { passive: false });
    for (const event of ['pointerdown', 'keydown', 'touchstart', 'resize'])
        addEventListener(event, stop, { passive: true });
    let queued = false;
    function update() { queued = false; if (mq.matches)
        return; const p = Math.max(0, Math.min(1, scrollY / hero.offsetHeight)); const h = document.getElementById('h'); h.style.translate = `0 ${-p * 95}px`; h.style.opacity = String(1 - p * .75); for (const m of document.querySelectorAll('#works .case .m')) {
        const r = m.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
            const v = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)));
            m.style.setProperty('--motion-scale', String(1.025 + Math.sin(v * Math.PI) * .065));
        }
    } }
    addEventListener('scroll', () => { if (!queued) {
        queued = true;
        requestAnimationFrame(update);
    } }, { passive: true });
    mq.addEventListener('change', () => { if (mq.matches) {
        stop();
        seen.disconnect();
        root.classList.remove('local-motion');
        document.getAnimations().forEach(a => a.cancel());
        document.getElementById('h').style.removeProperty('translate');
        document.getElementById('h').style.removeProperty('opacity');
    } });
    update();
})();
