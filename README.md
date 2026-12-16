# Portfólio Pedro Ryan — V7

Site estático, sem build ou dependências npm. Publique a pasta na Netlify sem comando de build.

- index.html: site completo, motion local e imagens WebP incorporadas.
- _headers: headers de segurança.
- robots.txt: permite indexação.

Após definir domínio: adicionar canonical, og:url, imagem social pública e sitemap; testar HTTPS, headers, GitHub, fontes, teclado, mobile e Lighthouse. A CSP usa hashes dos scripts inline: qualquer edição nos scripts exige recalcular hashes no HTML e _headers. CSS inline permitido para preservar motion. Não há formulário nem backend. API pública do GitHub sujeita a limites.
