import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const htmlPath = path.join(__dirname, "templates", "render.html");

const collectionArg = process.argv.find((arg) =>
  arg.startsWith("--collection="),
);
const collection = collectionArg ? collectionArg.split("=")[1] : "default";

const collections = {
  default: {
    module: "./content/posts.mjs",
    outputDir: "output",
    previewFile: "preview.html",
  },
  aurangabad: {
    module: "./content/aurangabad.mjs",
    outputDir: path.join("output", "aurangabad"),
    previewFile: "preview-aurangabad.html",
  },
};

const selectedCollection = collections[collection];
if (!selectedCollection) {
  throw new Error(
    `Unknown collection "${collection}". Use --collection=aurangabad or omit for the default set.`,
  );
}

const { POSTS, CAMPAIGN } = await import(selectedCollection.module);
const outputRoot = path.join(__dirname, selectedCollection.outputDir);
const previewPath = path.join(__dirname, selectedCollection.previewFile);
const previewOutputDir = path
  .relative(__dirname, outputRoot)
  .replace(/\\/g, "/");

const FORMATS = {
  portrait: { width: 1080, height: 1350, label: "Portrait · 4:5" },
  square: { width: 1080, height: 1080, label: "Square · 1:1" },
  story: { width: 1080, height: 1920, label: "Story · 9:16" },
};

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const executablePath = chromeCandidates.find((candidate) =>
  fs.existsSync(candidate),
);

if (!executablePath) {
  throw new Error(
    "No local Chrome or Edge browser found. Set CHROME_PATH to a Chromium executable.",
  );
}

const missingImages = POSTS.filter(
  (post) => !fs.existsSync(path.join(repoRoot, post.image)),
);
if (missingImages.length > 0) {
  throw new Error(
    `Missing post image(s):\n${missingImages
      .map((post) => `- ${post.slug}: ${post.image}`)
      .join("\n")}`,
  );
}

fs.mkdirSync(outputRoot, { recursive: true });
for (const format of Object.keys(FORMATS)) {
  fs.mkdirSync(path.join(outputRoot, format), { recursive: true });
}

const browser = await chromium.launch({
  headless: true,
  executablePath,
  args: [
    "--allow-file-access-from-files",
    "--force-color-profile=srgb",
    "--hide-scrollbars",
  ],
});

const page = await browser.newPage({
  viewport: FORMATS.portrait,
  deviceScaleFactor: 1,
});

await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });

let totalIssues = 0;

for (const [format, size] of Object.entries(FORMATS)) {
  await page.setViewportSize({ width: size.width, height: size.height });
  let formatIssues = 0;

  for (const post of POSTS) {
    await page.evaluate(
      async ({ postData, formatName }) => {
        window.renderPost(postData, formatName);

        const images = Array.from(document.images);
        await Promise.all(
          images.map((image) => {
            const decode = () =>
              typeof image.decode === "function"
                ? image.decode().catch(() => {})
                : Promise.resolve();

            if (image.complete) {
              return decode();
            }

            return new Promise((resolve) => {
              image.addEventListener("load", resolve, { once: true });
              image.addEventListener("error", resolve, { once: true });
            }).then(decode);
          }),
        );

        await Promise.all([
          document.fonts.load('620 64px "Fraunces"'),
          document.fonts.load('italic 300 64px "Fraunces"'),
          document.fonts.load('700 24px "Manrope"'),
          document.fonts.load('800 20px "Manrope"'),
        ]);
        await document.fonts.ready;
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
      },
      { postData: post, formatName: format },
    );

    const issues = await page.evaluate(() => {
      const result = [];
      const frame = document.querySelector(".post-frame");
      const content = document.querySelector(".frame-content");

      if (!frame || !content) {
        return ["Missing .post-frame or .frame-content"];
      }

      const frameRect = frame.getBoundingClientRect();
      const fontsLoaded =
        document.fonts.check('620 40px "Fraunces"') &&
        document.fonts.check('italic 300 40px "Fraunces"') &&
        document.fonts.check('700 20px "Manrope"');

      if (!fontsLoaded) {
        result.push("Fonts did not load");
      }

      if (content.scrollHeight > content.clientHeight + 1) {
        result.push(
          `content vertical overflow by ${content.scrollHeight - content.clientHeight}px`,
        );
      }

      if (content.scrollWidth > content.clientWidth + 1) {
        result.push(
          `content horizontal overflow by ${content.scrollWidth - content.clientWidth}px`,
        );
      }

      const tracked = content.querySelectorAll(
        [
          ".topbar",
          ".brand",
          ".page-badge",
          ".eyebrow",
          ".display-title",
          ".lede",
          ".tips-panel",
          ".tips-list",
          ".tip-row",
          ".guide-photo",
          ".guide-main",
          ".meta-list",
          ".meta-chip",
          ".guide-tips",
          ".guide-tip",
          ".quote-main",
          ".quote-lines",
          ".quote-line",
          ".quote-caption",
          ".promo-main",
          ".feature-list",
          ".feature-list li",
          ".promo-ticket",
          ".ticket-label",
          ".ticket-domain",
          ".footer-bar",
          ".footer-left",
          ".footer-handle",
          ".footer-tag",
          ".footer-domain",
        ].join(","),
      );

      const nameOf = (element) =>
        `.${Array.from(element.classList).join(".") || element.tagName.toLowerCase()}`;

      for (const element of tracked) {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        if (
          rect.left < frameRect.left - 0.5 ||
          rect.top < frameRect.top - 0.5 ||
          rect.right > frameRect.right + 0.5 ||
          rect.bottom > frameRect.bottom + 0.5
        ) {
          result.push(`${nameOf(element)} extends outside the frame`);
        }

        if (element.scrollWidth > element.clientWidth + 1) {
          result.push(
            `${nameOf(element)} overflows horizontally by ${element.scrollWidth - element.clientWidth}px`,
          );
        }

        const overflowY = getComputedStyle(element).overflowY;
        if (
          overflowY !== "visible" &&
          element.scrollHeight > element.clientHeight + 1
        ) {
          result.push(
            `${nameOf(element)} clips vertically by ${element.scrollHeight - element.clientHeight}px`,
          );
        }
      }

      const checkRow = (selector, tolerance = -1) => {
        const row = content.querySelector(selector);
        if (!row) return;
        const children = Array.from(row.children).filter((child) => {
          const rect = child.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        });

        for (let index = 0; index < children.length - 1; index += 1) {
          const current = children[index].getBoundingClientRect();
          const next = children[index + 1].getBoundingClientRect();
          const horizontal = current.right - next.left;
          const vertical = current.bottom - next.top;

          if (
            horizontal > tolerance &&
            vertical > tolerance &&
            current.left < next.right &&
            next.left < current.right
          ) {
            result.push(
              `children overlap in ${selector}: ${nameOf(children[index])} / ${nameOf(children[index + 1])}`,
            );
          }
        }
      };

      checkRow(".topbar");
      checkRow(".promo-ticket");
      checkRow(".footer-bar");

      const footerLeft = content.querySelector(".footer-left");
      if (footerLeft) {
        const handle = footerLeft.querySelector(".footer-handle");
        const tag = footerLeft.querySelector(".footer-tag");
        if (handle && tag) {
          const handleRect = handle.getBoundingClientRect();
          const tagRect = tag.getBoundingClientRect();
          if (handleRect.right > tagRect.left + 0.5) {
            result.push("Footer handle overlaps footer tag");
          }
        }
      }

      return result;
    });

    if (issues.length > 0) {
      formatIssues += 1;
      totalIssues += 1;
      console.log(`[${format}/${post.slug}]`);
      for (const issue of issues) {
        console.log(`  - ${issue}`);
      }
    }

    const outFile = path.join(outputRoot, format, `${post.slug}.png`);
    await page.screenshot({ path: outFile, type: "png" });
  }

  console.log(
    `${format}: ${POSTS.length} images (${size.width}×${size.height}), ${formatIssues} with layout warnings`,
  );
}

await browser.close();

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const previewSections = Object.entries(FORMATS)
  .map(
    ([format, size]) => `
      <section>
        <div class="section-head">
          <h2>${escapeHtml(size.label)}</h2>
          <span>${size.width} × ${size.height}</span>
        </div>
        <div class="grid">
          ${POSTS.map(
            (post) => `
              <article class="card">
                <a href="${previewOutputDir}/${format}/${post.slug}.png" target="_blank" rel="noreferrer">
                  <img src="${previewOutputDir}/${format}/${post.slug}.png" alt="${escapeHtml(post.slug)}" loading="lazy" />
                </a>
                <div class="meta">
                  <strong>${escapeHtml(post.slug)}</strong>
                  <span>${escapeHtml(post.layout)} · ${escapeHtml(post.accent)}</span>
                  ${
                    post.socialCaption
                      ? `<p class="caption">${escapeHtml(post.socialCaption).replace(/\n/g, "<br />")}</p>`
                      : ""
                  }
                  ${
                    post.credit
                      ? `<small class="credit">${escapeHtml(post.credit)}</small>`
                      : ""
                  }
                </div>
              </article>
            `,
          ).join("")}
        </div>
      </section>
    `,
  )
  .join("");

fs.writeFileSync(
  previewPath,
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(CAMPAIGN?.title || "PacksYourBags")} · Instagram Post Previews</title>
    <style>
      :root { color-scheme: light; }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 40px clamp(18px, 5vw, 64px) 80px;
        background: #f5efe4;
        color: #07252c;
        font-family: "Segoe UI", system-ui, sans-serif;
      }
      header { max-width: 1200px; margin: 0 auto 46px; }
      h1 { margin: 0 0 8px; font-size: clamp(28px, 4vw, 46px); letter-spacing: -0.03em; }
      header p { margin: 0; color: rgba(7, 37, 44, 0.65); }
      section { max-width: 1200px; margin: 0 auto 58px; }
      .section-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 18px;
      }
      .section-head h2 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
      .section-head span { color: rgba(7, 37, 44, 0.6); font-size: 14px; }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 22px;
      }
      .card {
        background: #fffaf2;
        border: 1px solid rgba(7, 37, 44, 0.1);
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 14px 34px -24px rgba(7, 37, 44, 0.5);
      }
      .card a { display: block; background: #07252c; }
      .card img { display: block; width: 100%; height: auto; }
      .meta { padding: 12px 14px 14px; display: grid; gap: 4px; }
      .meta strong { font-size: 14px; }
      .meta > span {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: rgba(7, 37, 44, 0.55);
      }
      .meta .caption {
        margin: 8px 0 0;
        font-size: 12px;
        line-height: 1.5;
        color: rgba(7, 37, 44, 0.8);
      }
      .meta .credit {
        display: block;
        margin-top: 4px;
        font-size: 10.5px;
        line-height: 1.4;
        color: rgba(7, 37, 44, 0.48);
      }
    </style>
  </head>
  <body>
    <header>
      <h1>${escapeHtml(CAMPAIGN?.title || "PacksYourBags · Instagram posts")}</h1>
      <p>${CAMPAIGN?.description ? `${escapeHtml(CAMPAIGN.description)} ` : ""}${POSTS.length} posts × ${Object.keys(FORMATS).length} formats = ${POSTS.length * Object.keys(FORMATS).length} images. Click any image to open the full-size PNG; captions and photo credits are listed under each card.</p>
    </header>
    ${previewSections}
  </body>
</html>
`,
);

console.log(`preview: ${path.relative(repoRoot, previewPath)}`);
console.log(
  `Generated ${POSTS.length * Object.keys(FORMATS).length} images in ${path.relative(repoRoot, outputRoot)}`,
);

if (totalIssues > 0) {
  console.log(
    `Finished with layout warnings in ${totalIssues} image(s). Review the list above.`,
  );
  process.exitCode = 1;
}
