(() => { const grid = document.getElementById('repo-grid'), status = document.getElementById('repo-status'), refresh = document.getElementById('repo-refresh'), more = document.getElementById('repo-more'); let repos = [], limit = 6; const excluded = new Set(['prnstore', 'organiza', 'techos', 'doomsday-store', 'gestor-de-estoque', 'pedro-1670']); const normalize = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-'); function render() { grid.replaceChildren(); for (const r of repos.slice(0, limit)) {
    const a = document.createElement('a');
    a.className = 'repo-card';
    a.href = 'https://github.com/Pedro-1670/' + encodeURIComponent(r.name);
    a.rel = 'noopener noreferrer';
    const h = document.createElement('h3');
    h.textContent = r.name + ' ↗';
    const p = document.createElement('p');
    p.textContent = r.description || 'Sem descrição cadastrada no GitHub.';
    const m = document.createElement('span');
    m.className = 'repo-meta';
    m.textContent = [r.language || 'Código', '★ ' + r.stargazers_count].join(' · ');
    a.append(h, p, m);
    grid.append(a);
} more.hidden = limit >= repos.length; status.textContent = repos.length ? `${repos.length} repositórios adicionais · ordenados por atualização` : 'Nenhum repositório adicional encontrado.'; } async function load() { refresh.disabled = true; status.textContent = 'Buscando projetos no GitHub…'; try {
    const all = [];
    for (let page = 1; page <= 10; page++) {
        const res = await fetch('https://api.github.com/users/Pedro-1670/repos?type=owner&sort=updated&per_page=100&page=' + page, { signal: AbortSignal.timeout(12000), credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!res.ok)
            throw Error('GitHub indisponível');
        const data = await res.json();
        if (!Array.isArray(data))
            throw Error('Resposta inválida');
        all.push(...data);
        if (data.length < 100)
            break;
    }
    repos = all.filter(r => r && typeof r.name === 'string' && /^[A-Za-z0-9_.-]{1,100}$/.test(r.name) && r.name !== '.' && r.name !== '..' && !r.private && !r.fork && !r.archived && !excluded.has(normalize(r.name)));
    limit = 6;
    render();
}
catch (e) {
    status.textContent = 'Não foi possível atualizar agora. Você pode tentar novamente ou abrir o perfil no GitHub.';
}
finally {
    refresh.disabled = false;
} } refresh.addEventListener('click', load); more.addEventListener('click', () => { limit += 6; render(); }); if ('requestIdleCallback' in window)
    requestIdleCallback(load, { timeout: 3000 });
else
    setTimeout(load, 1200); })();
