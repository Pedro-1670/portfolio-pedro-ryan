# Pedro Ryan — Portfólio profissional

Portfólio pessoal com projetos de desenvolvimento web, automação e produtos digitais, formação e trajetória profissional.

**Site:** [portfolio-pedro-ryan.netlify.app](https://portfolio-pedro-ryan.netlify.app/)

## Tecnologias

HTML5, CSS3 e JavaScript (ES6+), Web Animations API e API pública do GitHub. Site estático, sem dependências de build.

## Estrutura

```text
assets/
  css/site.css       # Estilos e responsividade
  images/            # Imagens WebP com versão no nome
  js/                # Fontes, interações, GitHub, navegação e motion
index.html           # Conteúdo e estrutura semântica
_headers             # Segurança e cache na Netlify
netlify.toml         # Configuração de publicação
robots.txt           # Orientações para rastreadores
sitemap.xml          # URL pública
```

## Executar localmente

Na raiz do projeto, com Python 3 instalado:

```sh
python -m http.server 8000
```

Acesse `http://localhost:8000`. A consulta ao GitHub e as fontes externas precisam de conexão à internet. A API pública está sujeita a limites de requisições.

## Publicação

Na Netlify, conecte a branch `main`, deixe o comando de build vazio e use `.` como diretório de publicação. Não são necessárias variáveis de ambiente.

## Autor

Pedro Ryan — [GitHub](https://github.com/Pedro-1670) · [LinkedIn](https://www.linkedin.com/in/pedro-ryan1670/)
