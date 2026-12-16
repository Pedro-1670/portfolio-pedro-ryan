(() => { const n = document.getElementById('floating-nav'), h = document.getElementById('hero'), links = [...n.querySelectorAll('a')]; let pending = false; function update() { pending = false; const show = h.getBoundingClientRect().bottom < innerHeight * .45; let current = 'hero'; for (const el of document.querySelectorAll('section[id]'))
    if (el.getBoundingClientRect().top < innerHeight * .4)
        current = el.id; n.classList.toggle('show', show); for (const a of links) {
    if (a.hash === '#' + current)
        a.setAttribute('aria-current', 'location');
    else
        a.removeAttribute('aria-current');
} } addEventListener('scroll', () => { if (!pending) {
    pending = true;
    requestAnimationFrame(update);
} }, { passive: true }); addEventListener('resize', update); update(); })();
