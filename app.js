const SITE = {
  baseUrl: "https://emiliomasajista.com",
  authorName: "Emilio Sebastián Antúnez dos Santos",
  phone: "5553991882437",
  cssVersion: "20260706-blog-cards",
};

const $ = (id) => document.getElementById(id);

const state = {
  es: "",
  pt: "",
  indexEs: "",
  indexPt: "",
  sitemap: "",
};

const defaults = {
  datePublished: new Date().toISOString().slice(0, 10),
  slugEs: "nuevo-post-masajes-chuy",
  slugPt: "novo-post-massagem-chui",
  categoryEs: "Bienestar",
  categoryPt: "Bem-estar",
  titleEs: "Nuevo post sobre masajes en Chuy | Emilio Masajista",
  titlePt: "Novo post sobre massagem em Chuí | Emilio Masajista",
  descriptionEs:
    "Guía práctica sobre masajes a domicilio en Chuy, Rocha y Chuí, Brasil, con consejos simples para elegir la sesión más adecuada.",
  descriptionPt:
    "Guia prático sobre massagens a domicílio em Chuí, Chuy e Rocha, com orientações simples para escolher a sessão mais adequada.",
  h1Es: "Nuevo post sobre masajes a domicilio en Chuy",
  h1Pt: "Novo post sobre massagem a domicílio em Chuí",
  introEs:
    "Una guía clara para entender cuándo puede ayudarte una sesión de masaje a domicilio y cómo elegir el servicio más adecuado.",
  introPt:
    "Um guia claro para entender quando uma sessão de massagem a domicílio pode ajudar e como escolher o serviço mais adequado.",
  imageAltEs: "Masaje a domicilio en Chuy",
  imageAltPt: "Massagem a domicílio em Chuí",
  bodyEs:
    "El masaje a domicilio permite recibir una atención personalizada sin tener que trasladarte, en un entorno cómodo y tranquilo.\n\n## Cuándo puede ayudarte\n\nPuede ser útil cuando sentís tensión acumulada, cansancio corporal, rigidez en cuello o espalda, o simplemente necesitás bajar el ritmo del día.\n\n## Cómo preparar la sesión\n\nLo ideal es contar con un espacio tranquilo, avisar qué zona te molesta y comunicar durante la sesión si necesitás ajustar la presión.",
  bodyPt:
    "A massagem a domicílio permite receber um atendimento personalizado sem precisar se deslocar, em um ambiente confortável e tranquilo.\n\n## Quando pode ajudar\n\nPode ser útil quando você sente tensão acumulada, cansaço corporal, rigidez no pescoço ou nas costas, ou simplesmente precisa desacelerar o dia.\n\n## Como preparar a sessão\n\nO ideal é ter um espaço tranquilo, avisar qual região incomoda e comunicar durante a sessão se precisar ajustar a pressão.",
  faqEs:
    "¿Cómo reservo una sesión?\nPodés escribir por WhatsApp, contar qué servicio querés y pasar tu ubicación.\n\n¿La atención es a domicilio?\nSí. Emilio atiende únicamente a domicilio en Chuy, Rocha y Chuí.",
  faqPt:
    "Como reservar uma sessão?\nVocê pode escrever pelo WhatsApp, informar o serviço desejado e passar sua localização.\n\nO atendimento é a domicílio?\nSim. Emilio atende somente a domicílio em Chuí, Chuy e Rocha.",
};

function init() {
  Object.entries(defaults).forEach(([key, value]) => {
    if ($(key)) $(key).value = value;
  });

  $("generateBtn").addEventListener("click", generate);
  $("convertImagesBtn").addEventListener("click", convertImages);
  $("applyImageBtn").addEventListener("click", applyGeneratedImage);
  $("sourceImage").addEventListener("change", suggestImageName);
  document.querySelectorAll("[data-download]").forEach((button) => {
    button.addEventListener("click", () => download(button.dataset.download));
  });
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyOutput(button.dataset.copy, button));
  });
  ["titleEs", "titlePt", "descriptionEs", "descriptionPt"].forEach((id) => {
    $(id).addEventListener("input", updateCounters);
  });

  updateCounters();
  generate();
}

function formData() {
  const data = {};
  document.querySelectorAll("input, textarea, select").forEach((input) => {
    data[input.id] = input.value.trim();
  });
  data.slugEs = cleanSlug(data.slugEs);
  data.slugPt = cleanSlug(data.slugPt);
  return data;
}

function generate() {
  if (!$("postForm").reportValidity()) return;
  const data = formData();
  const faqEs = parseFaq(data.faqEs);
  const faqPt = parseFaq(data.faqPt);

  state.es = renderPost({
    lang: "es",
    htmlLang: "es",
    locale: "es_UY",
    data,
    slug: data.slugEs,
    altSlug: data.slugPt,
    title: data.titleEs,
    description: data.descriptionEs,
    h1: data.h1Es,
    intro: data.introEs,
    category: data.categoryEs,
    imageAlt: data.imageAltEs,
    body: data.bodyEs,
    faq: faqEs,
    otherUrl: `${SITE.baseUrl}/pt/blog/${data.slugPt}.html`,
    canonicalUrl: `${SITE.baseUrl}/blog/${data.slugEs}.html`,
    localPrefix: "..",
    homeHref: "../",
    blogHref: "./",
    authorHref: "../sobre-emilio-antunez.html",
    flagPath: "../img/flag-br.svg",
    headerLocaleLabel: "Ver esta página en portugués",
    nav: ["Inicio", "Sobre Emilio", "Servicios", "Blog", "Contacto"],
    breadcrumbHome: "Inicio",
    breadcrumbBlog: "Blog",
    publishedLabel: "Publicado el",
    authorJob: "Masajista profesional",
    sidebarTitle: "Consultá tu caso",
    sidebarText: "Contá qué necesitás y coordiná una sesión a domicilio.",
    sidebarBack: "Volver al blog",
    reserve: "Reservar",
    whatsapp: data.whatsappEs,
    footerText: "Masajes profesionales a domicilio en Chuy, Rocha y Chuí.",
    allPosts: "Todos los artículos",
    paymentTitle: "Formas de pago",
    contactTitle: "Contacto",
    contactPlace: "Chuy, Rocha, Uruguay, y Chuí, Brasil.",
    faqTitle: "Preguntas frecuentes",
    inLanguage: "es",
  });

  state.pt = renderPost({
    lang: "pt",
    htmlLang: "pt-BR",
    locale: "pt_BR",
    data,
    slug: data.slugPt,
    altSlug: data.slugEs,
    title: data.titlePt,
    description: data.descriptionPt,
    h1: data.h1Pt,
    intro: data.introPt,
    category: data.categoryPt,
    imageAlt: data.imageAltPt,
    body: data.bodyPt,
    faq: faqPt,
    otherUrl: `${SITE.baseUrl}/blog/${data.slugEs}.html`,
    canonicalUrl: `${SITE.baseUrl}/pt/blog/${data.slugPt}.html`,
    localPrefix: "../..",
    homeHref: "../",
    blogHref: "./",
    authorHref: "../sobre-emilio-antunez.html",
    flagPath: "../../img/flag-es.svg",
    headerLocaleLabel: "Ver esta página en español",
    nav: ["Início", "Sobre Emilio", "Serviços", "Blog", "Contato"],
    breadcrumbHome: "Início",
    breadcrumbBlog: "Blog",
    publishedLabel: "Publicado em",
    authorJob: "Massoterapeuta profissional",
    sidebarTitle: "Reserve sua sessão",
    sidebarText: "Atendimento a domicílio em Chuí, Chuy e Rocha.",
    sidebarBack: "Voltar ao blog",
    reserve: "Reservar",
    whatsapp: data.whatsappPt,
    footerText: "Massagens profissionais a domicílio em Chuy, Rocha e Chuí, Brasil.",
    allPosts: "Todos os artigos",
    paymentTitle: "Formas de pagamento",
    contactTitle: "Contato",
    contactPlace: "Chuy, Rocha, Uruguai, e Chuí, Brasil.",
    faqTitle: "Perguntas frequentes",
    inLanguage: "pt-BR",
  });

  state.indexEs = renderCard({
    prefix: "../",
    slug: data.slugEs,
    imagePath: data.imagePath,
    alt: data.imageAltEs,
    category: data.categoryEs,
    title: stripBrand(data.titleEs),
    description: data.descriptionEs,
      srcset: data.generatedSrcset,
  });

  state.indexPt = renderCard({
    prefix: "../../",
    slug: data.slugPt,
    imagePath: data.imagePath,
    alt: data.imageAltPt,
    category: data.categoryPt,
    title: stripBrand(data.titlePt),
    description: data.descriptionPt,
      srcset: data.generatedSrcset,
  });

  state.sitemap = renderSitemap(data);

  $("htmlEs").value = state.es;
  $("htmlPt").value = state.pt;
  $("indexEs").value = state.indexEs;
  $("indexPt").value = state.indexPt;
  $("sitemap").value = state.sitemap;
  renderStatus(data, faqEs, faqPt);
}

function renderPost(copy) {
  const data = copy.data;
  const esUrl = `${SITE.baseUrl}/blog/${data.slugEs}.html`;
  const ptUrl = `${SITE.baseUrl}/pt/blog/${data.slugPt}.html`;
  const imageAbs = absoluteImage(data.socialImage || data.imagePath);
  const imageRel = `${copy.localPrefix}/${data.imagePath}`.replace(/\/+/g, "/");
  const imageSrcset = localizeSrcset(copy.localPrefix, data.generatedSrcset);
  const imageSrcsetAttr = imageSrcset ? ` srcset="${escapeHtml(imageSrcset)}" sizes="(max-width: 720px) calc(100vw - 36px), 768px"` : "";
  const bodyHtml = markdownLite(copy.body);
  const faqHtml = renderFaqHtml(copy.faq, copy.faqTitle);
  const graph = renderJsonLd(copy, imageAbs, esUrl, ptUrl);
  const dateHuman = formatDate(data.datePublished, copy.lang);
  const whatsappUrl = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(copy.whatsapp)}`;

  return `<!doctype html>
<html lang="${copy.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(copy.title)}</title>
    <meta name="description" content="${escapeHtml(copy.description)}" />
    <meta name="author" content="Emilio Masajista" />
    <meta name="robots" content="index, follow" />
    <meta name="google-adsense-account" content="ca-pub-9177310586591901" />
    <link rel="canonical" href="${copy.canonicalUrl}" />
    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="pt-BR" href="${ptUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${copy.canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(stripBrand(copy.title))}" />
    <meta property="og:description" content="${escapeHtml(copy.description)}" />
    <meta property="og:image" content="${escapeHtml(imageAbs)}" />
    <meta property="og:locale" content="${copy.locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(stripBrand(copy.title))}" />
    <meta name="twitter:description" content="${escapeHtml(copy.description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageAbs)}" />
    <meta name="geo.region" content="UY-RO" />
    <meta name="geo.placename" content="Chuy, Rocha, Uruguay; Chuí, Rio Grande do Sul, Brasil" />
    <link rel="icon" href="${copy.localPrefix}/img/favicon.ico" />
    <link rel="stylesheet" href="${copy.localPrefix}/css/styles.css?v=${SITE.cssVersion}" />
    <script type="application/ld+json">
${JSON.stringify(graph, null, 6)}
    </script>
  </head>
  <body>
    <header class="site-header blog-header">
      <a class="brand" href="${copy.homeHref}" aria-label="${copy.breadcrumbHome}">
        <img src="${copy.localPrefix}/img/logo-200.webp" width="200" height="200" alt="Logo Emilio Masajista" decoding="async" />
      </a>
      <nav class="site-nav" aria-label="Navegación principal">
        <a href="${copy.homeHref}">${copy.nav[0]}</a>
        <a href="${copy.authorHref}">${copy.nav[1]}</a>
        <a href="${copy.homeHref}#servicios">${copy.nav[2]}</a>
        <a href="${copy.blogHref}" aria-current="page">${copy.nav[3]}</a>
        <a href="${copy.homeHref}#contacto">${copy.nav[4]}</a>
      </nav>
      <a class="header-locale" href="${relativeOther(copy)}" hreflang="${copy.lang === "es" ? "pt-BR" : "es"}" aria-label="${copy.headerLocaleLabel}">
        <img src="${copy.flagPath}" width="30" height="20" alt="" />
      </a>
      <a class="header-action" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">${copy.reserve}</a>
    </header>
    <main>
      <article class="article-page">
        <header class="article-hero">
          <nav class="breadcrumb" aria-label="Miga de pan">
            <a href="${copy.homeHref}">${copy.breadcrumbHome}</a><a href="${copy.blogHref}">${copy.breadcrumbBlog}</a><span>${escapeHtml(copy.category)}</span>
          </nav>
          <p class="eyebrow">${escapeHtml(copy.category)}</p>
          <h1>${escapeHtml(copy.h1)}</h1>
          <p>${escapeHtml(copy.intro)}</p>
          <p class="article-meta">
            ${copy.publishedLabel}
            <time datetime="${data.datePublished}">${dateHuman}</time> por
            <a href="${copy.authorHref}" rel="author">${SITE.authorName}</a>.
          </p>
          <img src="${imageRel}"${imageSrcsetAttr} width="768" height="512" alt="${escapeHtml(copy.imageAlt)}" decoding="async" />
        </header>
        <div class="article-layout">
          <div class="article-content">
${indent(bodyHtml, 12)}
${indent(faqHtml, 12)}
          </div>
          <aside class="article-sidebar">
            <h2>${copy.sidebarTitle}</h2>
            <p>${copy.sidebarText}</p>
            <a class="primary-button" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a class="secondary-button" href="./">${copy.sidebarBack}</a>
          </aside>
        </div>
      </article>
    </main>
${renderFooter(copy)}
  </body>
</html>
`;
}

function renderJsonLd(copy, imageAbs, esUrl, ptUrl) {
  const data = copy.data;
  const faqEntities = copy.faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  }));
  const graph = [
    {
      "@type": "BlogPosting",
      headline: stripBrand(copy.title),
      description: copy.description,
      image: imageAbs,
      datePublished: data.datePublished,
      dateModified: data.datePublished,
      author: {
        "@type": "Person",
        "@id":
          copy.lang === "es"
            ? `${SITE.baseUrl}/sobre-emilio-antunez.html#author`
            : `${SITE.baseUrl}/pt/sobre-emilio-antunez.html#author`,
        name: SITE.authorName,
        url:
          copy.lang === "es"
            ? `${SITE.baseUrl}/sobre-emilio-antunez.html`
            : `${SITE.baseUrl}/pt/sobre-emilio-antunez.html`,
        image: `${SITE.baseUrl}/img/sobre-mi-640.webp`,
        jobTitle: copy.authorJob,
      },
      publisher: { "@id": `${SITE.baseUrl}/#business` },
      mainEntityOfPage: copy.canonicalUrl,
      inLanguage: copy.inLanguage,
    },
    {
      "@type": "HealthAndBeautyBusiness",
      "@id": `${SITE.baseUrl}/#business`,
      name: "Emilio Masajista",
      url: `${SITE.baseUrl}/`,
      image: `${SITE.baseUrl}/img/logo-400.webp`,
      logo: `${SITE.baseUrl}/img/logo-400.webp`,
      telephone: `+${SITE.phone}`,
      priceRange: "$$",
      serviceType: copy.lang === "es" ? "Masajes a domicilio" : "Massagens a domicílio",
      availableLanguage: ["es", "pt-BR"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: copy.breadcrumbHome,
          item: copy.lang === "es" ? `${SITE.baseUrl}/` : `${SITE.baseUrl}/pt/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: copy.breadcrumbBlog,
          item: copy.lang === "es" ? `${SITE.baseUrl}/blog/` : `${SITE.baseUrl}/pt/blog/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: copy.h1,
          item: copy.canonicalUrl,
        },
      ],
    },
  ];

  if (faqEntities.length) {
    graph.splice(1, 0, { "@type": "FAQPage", mainEntity: faqEntities });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function renderFooter(copy) {
  const p = copy.localPrefix;
  return `    <footer class="site-footer">
      <div class="footer-brand">
        <img src="${p}/img/logo-200.webp" width="200" height="200" alt="Logo Emilio Masajista" decoding="async" />
        <p>${copy.footerText}</p>
      </div>
      <div class="footer-column">
        <h2>Blog</h2>
        <a href="./">${copy.allPosts}</a>
        <a href="${copy.authorHref}">Sobre Emilio</a>
      </div>
      <div class="footer-column footer-payments">
        <h2>${copy.paymentTitle}</h2>
        <div class="payment-list" aria-label="${copy.paymentTitle}">
          <div class="payment-item"><img src="${p}/img/payment-brou.svg" width="160" height="80" alt="Transferencia BROU" decoding="async" /><span>Transferencia BROU</span></div>
          <div class="payment-item"><img src="${p}/img/payment-prex.svg" width="160" height="80" alt="Prex" decoding="async" /><span>Prex</span></div>
          <div class="payment-item"><img src="${p}/img/payment-pix.svg" width="160" height="80" alt="Pix" decoding="async" /><span>Pix</span></div>
          <div class="payment-item"><img src="${p}/img/payment-midinero.svg" width="160" height="80" alt="MiDinero" decoding="async" /><span>MiDinero</span></div>
          <div class="payment-item"><img src="${p}/img/payment-cash.svg" width="160" height="80" alt="Efectivo" decoding="async" /><span>Efectivo</span></div>
        </div>
      </div>
      <div class="footer-column footer-contact">
        <h2>${copy.contactTitle}</h2>
        <a href="https://wa.me/${SITE.phone}" target="_blank" rel="noopener noreferrer">WhatsApp: +55 53 99188-2437</a>
        <p>${copy.contactPlace}</p>
      </div>
    </footer>`;
}

function renderFaqHtml(items, title) {
  if (!items.length) return "";
  const details = items
    .map(
      (item) => `<details>
  <summary>${escapeHtml(item.q)}</summary>
  <p>${escapeHtml(item.a)}</p>
</details>`
    )
    .join("\n");
  return `<section class="article-faq">
  <h2>${title}</h2>
${details}
</section>`;
}

function renderCard({ prefix, slug, imagePath, alt, category, title, description, srcset }) {
  const src = `${prefix}${imagePath}`.replace(/\/+/g, "/");
  const cardSrcset = localizeSrcset(prefix.replace(/\/$/, ""), srcset);
  const srcsetAttr = cardSrcset ? ` srcset="${escapeHtml(cardSrcset)}" sizes="(max-width: 720px) calc(100vw - 36px), 33vw"` : "";
  return `<article class="blog-card">
  <img src="${src}"${srcsetAttr} width="480" height="320" alt="${escapeHtml(alt)}" loading="lazy">
  <div>
    <p class="service-tag">${escapeHtml(category)}</p>
    <h3><a href="${cleanSlug(slug)}.html">${escapeHtml(title)}</a></h3>
    <p>${escapeHtml(description)}</p>
  </div>
</article>`;
}

function renderSitemap(data) {
  return `  <url>
    <loc>${SITE.baseUrl}/blog/${data.slugEs}.html</loc>
    <lastmod>${data.datePublished}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE.baseUrl}/pt/blog/${data.slugPt}.html</loc>
    <lastmod>${data.datePublished}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
}

function markdownLite(text) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  return blocks
    .map((block) => {
      if (block.startsWith("### ")) return `<h3>${escapeHtml(block.slice(4))}</h3>`;
      if (block.startsWith("## ")) return `<h2>${escapeHtml(block.slice(3))}</h2>`;
      if (/^- /m.test(block)) {
        const items = block
          .split("\n")
          .filter((line) => line.trim().startsWith("- "))
          .map((line) => `<li>${escapeHtml(line.trim().slice(2))}</li>`)
          .join("\n");
        return `<ul>\n${items}\n</ul>`;
      }
      return `<p>${escapeHtml(block).replace(/\n/g, "<br>")}</p>`;
    })
    .join("\n");
}

function parseFaq(text) {
  if (!text.trim()) return [];
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim().split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length >= 2)
    .map((lines) => ({ q: lines[0], a: lines.slice(1).join(" ") }));
}

function renderStatus(data, faqEs, faqPt) {
  const checks = [
    lengthCheck("Título ES", data.titleEs, 35, 65),
    lengthCheck("Título PT", data.titlePt, 35, 65),
    lengthCheck("Description ES", data.descriptionEs, 120, 160),
    lengthCheck("Description PT", data.descriptionPt, 120, 160),
    {
      ok: data.slugEs.endsWith(".html") === false && data.slugPt.endsWith(".html") === false,
      text: "Slugs limpios, sin .html.",
    },
    {
      ok: faqEs.length >= 1 && faqPt.length >= 1,
      text: "FAQ incluida en ambas versiones.",
    },
    {
      ok: data.imagePath.includes("img/"),
      text: "Imagen usando ruta del sitio.",
    },
  ];

  $("seoStatus").innerHTML = checks
    .map(
      (check) =>
        `<div class="status-item ${check.ok ? "good" : "warning"}">${check.ok ? "OK" : "Revisar"}: ${check.text}</div>`
    )
    .join("");
}

function lengthCheck(label, value, min, max) {
  const len = value.length;
  return {
    ok: len >= min && len <= max,
    text: `${label}: ${len} caracteres. Recomendado: ${min}-${max}.`,
  };
}

function updateCounters() {
  document.querySelectorAll("[data-count-for]").forEach((hint) => {
    const id = hint.dataset.countFor;
    const len = $(id).value.length;
    const isTitle = id.toLowerCase().includes("title");
    const min = isTitle ? 35 : 120;
    const max = isTitle ? 65 : 160;
    hint.textContent = `${len} caracteres. Recomendado: ${min}-${max}.`;
    hint.className = `hint ${len >= min && len <= max ? "good" : "warning"}`;
  });
}

function download(lang) {
  generate();
  const data = formData();
  const html = lang === "es" ? state.es : state.pt;
  const slug = lang === "es" ? data.slugEs : data.slugPt;
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug}.html`;
  link.click();
  URL.revokeObjectURL(url);
}

async function copyOutput(key, button) {
  generate();
  await navigator.clipboard.writeText(state[key]);
  const old = button.textContent;
  button.textContent = "Copiado";
  setTimeout(() => {
    button.textContent = old;
  }, 1200);
}

function suggestImageName() {
  const file = $("sourceImage").files?.[0];
  if (!file) return;
  const base = cleanSlug(file.name.replace(/\.[^.]+$/, ""));
  if (base) $("imageBaseName").value = base;
}

async function convertImages() {
  const file = $("sourceImage").files?.[0];
  if (!file) {
    renderImageStatus([{ ok: false, text: "Elegí una imagen original antes de convertir." }]);
    return;
  }

  const widths = parseWidths($("imageWidths").value);
  if (!widths.length) {
    renderImageStatus([{ ok: false, text: "Indicá al menos un ancho válido, por ejemplo 480,768,1200." }]);
    return;
  }

  const quality = clamp(Number($("imageQuality").value || 82), 50, 95) / 100;
  const folder = cleanPath($("imageFolder").value || "img");
  const base = cleanSlug($("imageBaseName").value || file.name.replace(/\.[^.]+$/, "")) || "imagen-blog";
  const image = await loadImageFromFile(file);
  const usableWidths = widths.filter((width) => width <= image.naturalWidth);
  const finalWidths = usableWidths.length ? usableWidths : [image.naturalWidth];

  state.images = [];
  for (const width of finalWidths) {
    const converted = await resizeToWebp(image, width, quality);
    const name = `${base}-${width}.webp`;
    state.images.push({ name, width, height: converted.height, blob: converted.blob, path: `${folder}/${name}` });
  }

  const srcset = state.images.map((item) => `${item.path} ${item.width}w`).join(", ");
  const main = chooseMainImage(state.images);
  const social = chooseSocialImage(state.images);
  $("generatedSrcset").value = srcset;
  $("generatedImageHtml").value = `<img src="${main.path}" srcset="${srcset}" sizes="(max-width: 720px) calc(100vw - 36px), 768px" width="${main.width}" height="${main.height}" alt="" decoding="async">`;

  const previewUrl = URL.createObjectURL(main.blob);
  $("convertedPreview").src = previewUrl;
  $("imagePreview").hidden = false;

  state.images.forEach((item, index) => {
    setTimeout(() => downloadBlob(item.blob, item.name), index * 150);
  });

  renderImageStatus([
    { ok: true, text: `Convertidas ${state.images.length} variantes WebP.` },
    { ok: true, text: `Principal sugerida: ${main.path}.` },
    { ok: true, text: `Imagen social sugerida: ${absoluteImage(social.path)}.` },
  ]);
}

function applyGeneratedImage() {
  if (!state.images.length) {
    renderImageStatus([{ ok: false, text: "Primero convertí una imagen para generar las rutas responsive." }]);
    return;
  }
  const main = chooseMainImage(state.images);
  const social = chooseSocialImage(state.images);
  $("imagePath").value = main.path;
  $("socialImage").value = absoluteImage(social.path);
  generate();
  renderImageStatus([
    { ok: true, text: "Rutas aplicadas al post." },
    { ok: true, text: "El HTML generado ya incluye srcset responsive." },
  ]);
}

function parseWidths(value) {
  return [...new Set(String(value).split(",").map((item) => Number(item.trim())).filter((item) => Number.isFinite(item) && item >= 120))].sort((a, b) => a - b);
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = URL.createObjectURL(file);
  });
}

function resizeToWebp(image, targetWidth, quality) {
  const scale = targetWidth / image.naturalWidth;
  const targetHeight = Math.round(image.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, targetWidth, targetHeight);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve({ blob, height: targetHeight }), "image/webp", quality);
  });
}

function chooseMainImage(images) {
  return images.find((item) => item.width === 768) || images.find((item) => item.width >= 768) || images[images.length - 1];
}

function chooseSocialImage(images) {
  return images.find((item) => item.width >= 1200) || images[images.length - 1];
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function renderImageStatus(items) {
  $("imageStatus").innerHTML = items
    .map((item) => `<div class="status-item ${item.ok ? "good" : "warning"}">${item.ok ? "OK" : "Revisar"}: ${escapeHtml(item.text)}</div>`)
    .join("");
}

function localizeSrcset(prefix, srcset) {
  if (!srcset) return "";
  return srcset
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const parts = item.split(/\s+/);
      const path = parts[0];
      const descriptor = parts.slice(1).join(" ");
      if (/^https?:\/\//i.test(path)) return item;
      return `${prefix}/${path}`.replace(/\/+/g, "/") + (descriptor ? ` ${descriptor}` : "");
    })
    .join(", ");
}

function cleanPath(value) {
  return String(value || "img").replace(/\\/g, "/").replace(/^\/+|\/+$/g, "") || "img";
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
function cleanSlug(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\.html$/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripBrand(title) {
  return title.replace(/\s*\|\s*Emilio Masajista\s*$/i, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absoluteImage(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE.baseUrl}/${path.replace(/^\/+/, "")}`;
}

function formatDate(value, lang) {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat(lang === "es" ? "es-UY" : "pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function relativeOther(copy) {
  if (copy.lang === "es") return `../pt/blog/${copy.data.slugPt}.html`;
  return `../../blog/${copy.data.slugEs}.html`;
}

function indent(text, spaces) {
  if (!text) return "";
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => `${pad}${line}`)
    .join("\n");
}

init();






