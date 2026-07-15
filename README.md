# Generador de posts para el blog

Herramienta local para crear posts bilingües del blog de Emilio Masajista sin
editar a mano toda la estructura SEO.

## Cómo usar

1. Abrí `index.html` en el navegador.
2. Completá la versión en español y portugués.
3. Tocá `Generar post`.
4. Descargá los dos HTML.
5. Colocá el HTML español en `blog/`.
6. Colocá el HTML portugués en `pt/blog/`.
7. Pegá el card español en `blog/index.html`, dentro de `.blog-card-grid`.
8. Pegá el card portugués en `pt/blog/index.html`, dentro de `.blog-card-grid`.
9. Pegá el fragmento de sitemap antes de `</urlset>` en `sitemap.xml`.

## Formato del cuerpo

- Usá `## Subtítulo` para crear un `h2`.
- Usá `### Subtítulo menor` para crear un `h3`.
- Separá párrafos con una línea vacía.
- Usá líneas que empiecen con `- ` para listas.

## Qué genera

- HTML responsive con las clases reales del sitio.
- Canonical, hreflang ES/PT y x-default.
- Open Graph y Twitter Card.
- JSON-LD `BlogPosting`, `BreadcrumbList`, negocio local y FAQ.
- Cards para los índices del blog.
- Entradas listas para el sitemap.
