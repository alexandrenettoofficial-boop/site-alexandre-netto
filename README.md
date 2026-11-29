# Site Alexandre Netto Band

Site oficial da Alexandre Netto Band: o melhor da música Country Americana ao vivo para pubs, eventos e festas.

Site estático (HTML, CSS e JavaScript puros), sem banco de dados.

- `index.html`: a página
- `assets/img`: fotos, logos e ícones
- `assets/video`: vídeos do site (comprimidos para a web)
- `assets/fonts`: fontes Rye, Zilla Slab e Inter
- `.htaccess`: HTTPS obrigatório e cache (Hostinger/Apache)

Publicação: a Hostinger puxa este repositório para a pasta `public_html`.

## Publicação como app Node.js na Hostinger

Se a Hostinger pedir um `package.json` (fluxo de apps Node.js / frameworks), use:

- **Build command:** `npm run build`
- **Output directory:** `dist`
