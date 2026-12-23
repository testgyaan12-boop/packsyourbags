function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function brand() {
  return `
    <div class="brand">
      <span class="brand-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <rect x="5" y="16" width="38" height="27" rx="10" fill="#FF6B4A"></rect>
          <path d="M16 18v-4a8 8 0 0 1 16 0v4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path>
          <path d="M24 23.2l2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9 2.6-5.3z" fill="#FFF7EC"></path>
          <circle cx="24" cy="31.6" r="2.2" fill="#07252C"></circle>
        </svg>
      </span>
      <span class="brand-word">Packs<span class="brand-your">Your</span>Bags</span>
    </div>
  `;
}

function pageBadge(text) {
  return `<span class="page-badge">${esc(text)}</span>`;
}

function footer(post) {
  return `
    <footer class="footer-bar">
      <div class="footer-left">
        <span class="footer-handle"><span class="footer-dot" aria-hidden="true"></span>@packsyourbags</span>
        ${
          post.footerTag
            ? `<span class="footer-tag">${esc(post.footerTag)}</span>`
            : ""
        }
      </div>
      <span class="footer-domain">packsyourbags.in <span aria-hidden="true">↗</span></span>
    </footer>
  `;
}

function photoTemplate(post) {
  return `
    <article class="post-frame layout-photo" data-tone="light">
      <img class="bg-photo" src="${esc(post.image)}" alt="${esc(post.imageAlt || "")}" style="object-position:${esc(post.position || "center")}" />
      <div class="photo-shade" aria-hidden="true"></div>
      <div class="photo-glow" aria-hidden="true"></div>
      <div class="photo-dots dot-grid" aria-hidden="true"></div>

      <div class="frame-content">
        <header class="topbar">
          ${brand()}
          ${pageBadge(post.badge)}
        </header>

        <section class="photo-main">
          <p class="eyebrow">${esc(post.eyebrow)}</p>
          <h1 class="display-title">
            ${esc(post.title)} <em>${esc(post.titleAccent)}</em>
          </h1>
          ${post.description ? `<p class="lede">${esc(post.description)}</p>` : ""}

          <div class="tips-panel">
            <p class="panel-label">Three things to know</p>
            <ol class="tips-list">
              ${post.tips
                .map(
                  (tip, index) => `
                    <li class="tip-row">
                      <span class="tip-num">${String(index + 1).padStart(2, "0")}</span>
                      <span class="tip-text">${esc(tip)}</span>
                    </li>
                  `,
                )
                .join("")}
            </ol>
          </div>
        </section>

        ${footer(post)}
      </div>
    </article>
  `;
}

function guideTemplate(post) {
  return `
    <article class="post-frame layout-guide" data-tone="dark">
      <div class="guide-blob" aria-hidden="true"></div>
      <div class="guide-glow" aria-hidden="true"></div>
      <div class="guide-dots dot-grid" aria-hidden="true"></div>

      <div class="frame-content">
        <header class="topbar">
          ${brand()}
          ${pageBadge(post.badge)}
        </header>

        <figure class="guide-photo">
          <img src="${esc(post.image)}" alt="${esc(post.imageAlt || "")}" style="object-position:${esc(post.position || "center")}" />
          <span class="photo-tag">${esc(post.photoTag || post.eyebrow)}</span>
        </figure>

        <section class="guide-main">
          <p class="eyebrow">${esc(post.eyebrow)}</p>
          <h1 class="display-title">
            ${esc(post.title)} <em>${esc(post.titleAccent)}</em>
          </h1>
          ${post.description ? `<p class="lede">${esc(post.description)}</p>` : ""}

          ${
            post.meta
              ? `<ul class="meta-list">${post.meta
                  .map((item) => `<li class="meta-chip">${esc(item)}</li>`)
                  .join("")}</ul>`
              : ""
          }

          <div class="guide-tips">
            ${post.tips
              .map(
                (tip, index) => `
                  <div class="guide-tip">
                    <span class="tip-num">${String(index + 1).padStart(2, "0")}</span>
                    <span class="tip-text">${esc(tip)}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
        </section>

        ${footer(post)}
      </div>
    </article>
  `;
}

function quoteTemplate(post) {
  return `
    <article class="post-frame layout-quote" data-tone="light">
      <img class="bg-photo" src="${esc(post.image)}" alt="${esc(post.imageAlt || "")}" style="object-position:${esc(post.position || "center")}" />
      <div class="quote-shade" aria-hidden="true"></div>
      <div class="quote-vignette" aria-hidden="true"></div>
      <span class="quote-mark" aria-hidden="true">“</span>

      <div class="frame-content">
        <header class="topbar">
          ${brand()}
          ${pageBadge(post.badge)}
        </header>

        <section class="quote-main">
          <div class="quote-lines">
            ${post.lines
              .map(
                (line) =>
                  `<span class="quote-line${line.accent ? " quote-accent" : ""}">${esc(line.text)}</span>`,
              )
              .join("")}
          </div>
          ${
            post.caption
              ? `<p class="quote-caption"><span class="quote-caption-line"></span>${esc(post.caption)}</p>`
              : ""
          }
        </section>

        ${footer(post)}
      </div>
    </article>
  `;
}

function promoTemplate(post) {
  return `
    <article class="post-frame layout-promo" data-tone="light">
      <img class="bg-photo promo-photo" src="${esc(post.image)}" alt="${esc(post.imageAlt || "")}" style="object-position:${esc(post.position || "center")}" />
      <div class="promo-shade" aria-hidden="true"></div>
      <div class="promo-glow" aria-hidden="true"></div>
      <div class="promo-dots dot-grid" aria-hidden="true"></div>

      <div class="frame-content">
        <header class="topbar">
          ${brand()}
          ${pageBadge(post.badge)}
        </header>

        <section class="promo-main">
          <p class="eyebrow">${esc(post.eyebrow)}</p>
          <h1 class="display-title">
            ${esc(post.title)} <em>${esc(post.titleAccent)}</em>
          </h1>
          ${post.description ? `<p class="lede">${esc(post.description)}</p>` : ""}

          <ul class="feature-list">
            ${post.features
              .map(
                (feature) => `
                  <li>
                    <span class="feature-check" aria-hidden="true">✓</span>
                    <span>${esc(feature)}</span>
                  </li>
                `,
              )
              .join("")}
          </ul>
        </section>

        <div class="promo-ticket">
          <span class="ticket-label">${esc(post.ctaLabel || "Start planning")}</span>
          <span class="ticket-domain">packsyourbags.in</span>
          <span class="ticket-arrow" aria-hidden="true">↗</span>
        </div>

        ${footer(post)}
      </div>
    </article>
  `;
}

const TEMPLATES = {
  photo: photoTemplate,
  guide: guideTemplate,
  quote: quoteTemplate,
  promo: promoTemplate,
};

window.renderPost = function renderPost(post, format) {
  const root = document.getElementById("post-root");
  document.body.dataset.format = format;
  document.body.dataset.layout = post.layout;
  document.body.dataset.accent = post.accent || "coral";
  const render = TEMPLATES[post.layout];
  if (!render) {
    throw new Error(`Unknown layout: ${post.layout}`);
  }
  root.innerHTML = render(post);
};
