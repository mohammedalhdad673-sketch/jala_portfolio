const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = __dirname;
const siteBase = "https://mohammedalhdad673-sketch.github.io/jala_portfolio/";
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), { window });
const data = window.JALA_DATA;

const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);
const encodeAssetPath = value => encodeURIComponent(value);
const typeLabel = type => type === "film" ? "فيلم" : type === "program" ? "برنامج تلفزيوني" : "مسلسل";

function imageDimensions(file) {
  const buffer = fs.readFileSync(path.join(root, "assets", file));
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset++] !== 0xff) continue;
      const marker = buffer[offset++];
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        return { width: buffer.readUInt16BE(offset + 5), height: buffer.readUInt16BE(offset + 3) };
      }
      offset += buffer.readUInt16BE(offset);
    }
  }
  if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const format = buffer.toString("ascii", 12, 16);
    if (format === "VP8X") {
      return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    }
    if (format === "VP8 ") {
      return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    }
    if (format === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  throw new Error("Unable to read image dimensions: " + file);
}

function imagePair(file, alt, className, loading, prefix = "../") {
  const { width, height } = imageDimensions(file);
  const src = prefix + "assets/" + encodeAssetPath(file);
  const imageClass = className === "project-poster" ? "project-poster" : className + "-image";
  return `<img class="${className}-backdrop" src="${src}" alt="" aria-hidden="true" width="${width}" height="${height}" loading="${loading}" decoding="async"><img class="${imageClass}" src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="${loading}" decoding="async">`;
}

function navigation() {
  const links = [
    ["HOME", "../index.html"],
    ["ABOUT", "../about.html"],
    ["WORKS", "../works.html"],
    ["INSTAGRAM", "../index.html#beyond"],
    ["CONTACT", "../contact.html"]
  ];
  const items = links.map(([label, href]) => `<a${label === "WORKS" ? ' class="is-active" aria-current="page"' : ""} href="${href}">${label}</a>`).join("");
  return `<div class="mp-shell mp-header"><a class="mp-brand" href="../index.html">JALA <b>HESHAM</b></a><nav class="mp-nav" aria-label="Primary navigation">${items}</nav><button class="mp-menu" type="button" aria-label="Open navigation" aria-expanded="false">☰</button><nav class="mp-mobile" aria-label="Mobile navigation">${items}</nav></div>`;
}

function detailPage(work) {
  const canonical = siteBase + "works/" + work.slug + ".html";
  const synopsis = work.synopsis || "لا تتوفر نبذة موثقة عن هذا العمل في البيانات التي تمت مراجعتها.";
  const status = work.upcoming
    ? `مشروع معلن لعام ${work.year || "غير محدد"}، ولم يُعرض بعد.`
    : work.needsVerification
      ? "اعتماد قيد التحقق؛ لا يُحتسب ضمن الأعمال المؤكدة."
      : work.type === "program"
        ? "ظهور في برنامج تلفزيوني، مفصول عن الأعمال الدرامية."
        : "اعتماد تمثيلي مكتمل وفق سجل الفيلموغرافيا المشار إليه.";
  const description = `${work.title} (${work.year || "سنة غير معلومة"}) — ${work.english}. ` +
    (work.upcoming ? "مشروع معلن ولم يُعرض بعد."
      : work.needsVerification ? "اعتماد قيد التحقق."
        : work.role ? `الشخصية: ${work.role}.`
          : work.type === "program" ? "ظهور في برنامج تلفزيوني."
            : "صفحة أرشيفية للعمل ومصادر البيانات المتاحة.");
  const sourceUrl = work.sourceUrl;
  const sourceLink = `<p class="source-note">مصدر بيانات هذا السجل: <a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer">${work.workId ? "صفحة العمل في ElCinema" : "فيلموغرافيا ElCinema التي تمت مراجعتها"} ↗</a></p>`;
  const poster = work.poster
    ? `<div class="project-poster-wrap"><div class="project-poster-frame">${imagePair(work.poster, "ملصق محلي للعمل " + work.title, "project-poster", "eager")}</div><span class="asset-status">LOCAL IMAGE · ORIGINAL SOURCE AND REUSE RIGHTS UNVERIFIED</span></div>`
    : `<div class="project-poster poster-placeholder"><span>NO LOCAL ARTWORK</span><b>${escapeHtml(work.title)}</b></div>`;
  const facts = [
    ["TYPE / النوع", typeLabel(work.type)],
    ["YEAR / السنة", work.year || "غير متاحة في المصدر"],
    ["STATUS / الحالة", work.upcoming ? "معلن — لم يُعرض بعد" : work.needsVerification ? "قيد التحقق" : work.type === "program" ? "ظهور تلفزيوني" : "عمل مكتمل في السجل"],
    ["JALA / الشخصية", work.role || "اسم الشخصية غير متاح في المصدر"],
    ["GENRE / النوع الدرامي", work.genre || "غير متاح في المصادر التي تمت مراجعتها"],
    ["PREMIERE / تاريخ العرض", work.releaseDate || "غير متاح في المصادر التي تمت مراجعتها"],
    ["DIRECTOR / المخرج", work.director || "غير متاح في المصادر التي تمت مراجعتها"],
    ["WRITERS / المؤلف", [work.writer].concat(work.additionalWriters || []).filter(Boolean).join("، ") || "غير متاح في المصادر التي تمت مراجعتها"],
    ["PRODUCTION / شركة الإنتاج", work.productionCompany || "غير متاح في المصادر التي تمت مراجعتها"],
    ["PLATFORM / المنصة", work.platform || "غير متاح في المصادر التي تمت مراجعتها"],
    ["EPISODES / عدد الحلقات", work.episodeCount || "غير متاح في المصادر التي تمت مراجعتها"],
    ["CAST / فريق العمل", work.cast && work.cast.length ? work.cast.join("، ") : "غير متاح في المصادر التي تمت مراجعتها"]
  ];
  const gallery = work.images && work.images.length
    ? `<section class="project-section"><h2>Available <i>images.</i></h2><div class="project-gallery">${work.images.map(image => {
      const { width, height } = imageDimensions(image.file);
      const src = "../assets/" + encodeAssetPath(image.file);
      const alt = work.title + (image.kind === "poster" ? " — ملصق محلي" : " — صورة دعائية محلية");
      return `<button class="gallery-image" type="button" aria-label="تكبير صورة محلية للعمل ${escapeHtml(work.title)}"><span class="gallery-image-frame"><img class="gallery-image-backdrop" src="${src}" alt="" aria-hidden="true" width="${width}" height="${height}" loading="lazy" decoding="async"><img class="gallery-image-main" src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"></span><span class="asset-status">${image.kind === "poster" ? "ملصق محلي" : "صورة دعائية محلية"} · المصدر وحقوق الاستخدام غير متحققين</span></button>`;
    }).join("")}</div><p class="source-note">المواد محفوظة محليًا؛ وجودها لا يثبت ملكية الحقوق أو الترخيص.</p></section>`
    : `<section class="project-section"><h2>Available <i>images.</i></h2><p>لا توجد صورة محلية لهذا العمل ضمن ملفات المشروع الحالية. يمكن مراجعة المصدر لمعرفة المواد المتاحة.</p>${sourceLink}</section>`;
  const officialTrailer = work.officialTrailer || {};
  const trailer = officialTrailer.verified && officialTrailer.youtubeId
    ? `<section class="project-section"><h2>Official <i>trailer.</i></h2><button class="trailer-stage" type="button" data-video-id="${escapeHtml(officialTrailer.youtubeId)}" data-trailer-url="${escapeHtml(officialTrailer.url)}" aria-label="تشغيل الإعلان الرسمي للعمل ${escapeHtml(work.title)}">${imagePair(work.poster, "ملصق محلي لمعاينة إعلان " + work.title, "trailer-preview", "lazy")}<span class="trailer-play" aria-hidden="true">▶</span></button><p class="source-note">إعلان رسمي موثق من قناة ${escapeHtml(officialTrailer.sourceChannel)}.</p><a class="trailer-cta" href="${escapeHtml(officialTrailer.url)}" target="_blank" rel="noopener noreferrer">OPEN ORIGINAL TRAILER ↗</a></section>`
    : `<section class="project-section"><h2>Official <i>trailer.</i></h2><p>لا يتوفر رابط إعلان رسمي تم التحقق منه لهذا العمل. لن نعرض روابط غير مؤكدة.</p></section>`;
  const notice = work.needsVerification
    ? `<p class="verification-note">${escapeHtml(work.verificationNote || "هذا سجل غير محسوم في مرجع الفيلموغرافيا؛ يلزم تأكيد صلته بالفنانة قبل اعتماده.")}</p>`
    : work.type === "program"
      ? '<p class="verification-note">هذا سجل برنامج تلفزيوني منفصل عن الأعمال الدرامية. سنة 2014 هي سنة البرنامج في قاعدة البيانات، ولا تؤكد تاريخ مشاركة الفنانة.</p>'
    : `<p class="verification-note">${escapeHtml(status)}${work.upcoming ? " لا يظهر ضمن الأعمال المكتملة." : ""}</p>`;
  const metadata = facts.map(([label, value]) => `<div><span>${label}</span><b>${escapeHtml(value)}</b></div>`).join("");
  const castNote = work.cast && work.cast.length && work.castComplete === false
    ? '<p class="source-note">الأسماء المعروضة قائمة جزئية وليست فريق العمل كاملًا.</p>'
    : "";
  const metaImage = work.poster ? `<meta property="og:image" content="${siteBase}assets/${encodeAssetPath(work.poster)}">` : "";
  const projectType = typeLabel(work.type);

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#121110">
  <meta name="description" content="${escapeHtml(work.title)} (${escapeHtml(work.year || "year unconfirmed")}) — ${escapeHtml(work.english)}. ${escapeHtml(description)} Unofficial portfolio concept.">
  <meta property="og:type" content="website"><meta property="og:title" content="${escapeHtml(work.title)} — Jala Hesham"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}">${metaImage}
  <link rel="canonical" href="${canonical}"><link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <title>${escapeHtml(work.title)} — ${escapeHtml(work.english)} | Jala Hesham</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../multipage.css"><link rel="stylesheet" href="../enhancements.css">
</head>
<body class="mp" data-depth="1" data-page="works" data-project="${escapeHtml(work.slug)}" id="top">
  <a class="skip-link" href="#projectPage">Skip to content</a><header id="siteHeader">${navigation()}</header>
  <main class="mp-shell" id="projectPage" data-static="true">
    <div class="project-breadcrumb"><a href="../works.html">WORKS</a> / ${escapeHtml(work.english.toUpperCase())}</div>
    <section class="project-hero theme-${escapeHtml(work.theme || "sand")}">${poster}<div><p class="project-type">${work.year ? escapeHtml(work.year) : "YEAR UNCONFIRMED"} / ${escapeHtml(work.type.toUpperCase())}${work.upcoming ? " / ANNOUNCED · NOT RELEASED" : work.needsVerification ? " / NEEDS VERIFICATION" : ""}</p><h1 class="project-title">${escapeHtml(work.title)}<small>${escapeHtml(work.english)}</small></h1>${notice}<div class="project-facts"><div><span>FORMAT / النوع</span><b>${escapeHtml(projectType)}</b></div><div><span>PROJECT STATUS / الحالة</span><b>${work.upcoming ? "معلن ولم يُعرض بعد" : work.needsVerification ? "اعتماد غير مؤكد" : work.type === "program" ? "ظهور تلفزيوني" : "مدرج ضمن الأعمال المكتملة"}</b></div><div><span>JALA / CHARACTER</span><b>${escapeHtml(work.role || "اسم الشخصية غير متاح في المصدر")}</b></div></div></div></section>
    <section class="project-section"><h2>About the <i>project.</i></h2><p>${escapeHtml(synopsis)}</p>${sourceLink}</section>
    ${gallery}
    <section class="project-section"><h2>Production <i>notes.</i></h2><div class="project-metadata">${metadata}</div>${castNote}${sourceLink}</section>
    ${trailer}
    <section class="project-section"><a class="mp-button" href="../works.html">← BACK TO WORKS</a></section>
  </main>
  <footer id="siteFooter"><div class="mp-shell mp-footer"><span>JALA HESHAM / DIGITAL ARCHIVE</span><span>UNOFFICIAL CONCEPT · 2026</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  <dialog class="mp-lightbox" id="lightbox" aria-label="Work image viewer"><button type="button" aria-label="Close image">×</button><img alt=""></dialog>
  ${officialTrailer.verified && officialTrailer.youtubeId ? '<dialog class="mp-video-modal" id="videoDialog" aria-label="Official trailer"><button type="button" aria-label="Close trailer">×</button><iframe title="Official trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></dialog>' : ""}
  <script src="../data.js"></script><script src="../site.js"></script>
</body>
</html>`;
}

for (const work of data.works.concat(data.otherCredits || [], data.announcedProjects || [], data.unverifiedCredits || [])) {
  fs.writeFileSync(path.join(root, "works", work.slug + ".html"), detailPage(work), "utf8");
}

const normalizeSearch = value => String(value || "").normalize("NFKC").toLocaleLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
  .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").trim().replace(/\s+/g, " ");
function archiveCard(work) {
  const search = [
    work.title, work.english, work.year, work.releaseDate, work.role, work.character,
    work.genre, work.director, work.writer, work.additionalWriters, work.cast, work.platform
  ].flat().filter(Boolean).join(" ");
  const status = work.upcoming ? "PROJECT ANNOUNCED · NOT RELEASED"
    : work.needsVerification ? "CREDIT NEEDS VERIFICATION"
      : work.type === "program" ? "PROGRAM APPEARANCE · YEAR IS PROGRAM YEAR" : "COMPLETED CREDIT";
  const image = work.poster
    ? `<span class="work-card-media poster-media">${imagePair(work.poster, "ملصق محلي للعمل " + work.title, "poster-media", "lazy", "")}</span>`
    : `<span class="work-card-media poster-placeholder"><span>NO LOCAL ARTWORK</span><b>${escapeHtml(work.title)}</b></span>`;
  return `<a class="work-card" data-type="${escapeHtml(work.type)}" data-year="${escapeHtml(work.year || "")}" data-genre="${escapeHtml(normalizeSearch(work.genre))}" data-genre-label="${escapeHtml(work.genre || "")}" data-search="${escapeHtml(normalizeSearch(search))}" data-upcoming="${Boolean(work.upcoming)}" data-unverified="${Boolean(work.needsVerification)}" href="works/${escapeHtml(work.slug)}.html">${image}<h2>${escapeHtml(work.title)}</h2><span class="work-card-meta"><span>${escapeHtml(work.year || "YEAR UNCONFIRMED")}</span><span>${work.type === "program" ? "PROGRAM" : escapeHtml(work.type.toUpperCase())}</span></span><span class="work-status">${status}</span></a>`;
}

function featuredCard(work) {
  const media = work.poster
    ? `<span class="featured-media poster-media">${imagePair(work.poster, "ملصق محلي للعمل " + work.title, "poster-media", "lazy", "")}</span>`
    : `<span class="featured-media poster-placeholder"><span>NO VERIFIED ARTWORK</span><b>${escapeHtml(work.title)}</b></span>`;
  return `<a class="featured-card" href="works/${escapeHtml(work.slug)}.html">${media}<span class="featured-meta"><span>${escapeHtml(work.year)}</span><span>${escapeHtml(work.type.toUpperCase())}</span></span><h3>${escapeHtml(work.title)}</h3><span class="featured-view">VIEW PROJECT ↗</span></a>`;
}

const archiveGroups = [
  { id: "worksGrid", items: data.works },
  { id: "upcomingGrid", items: data.announcedProjects || [] },
  { id: "otherGrid", items: data.otherCredits || [] },
  { id: "verificationGrid", items: data.unverifiedCredits || [] }
];
let archive = fs.readFileSync(path.join(root, "works.html"), "utf8");
for (const group of archiveGroups) {
  group.items.sort((a, b) => Number(b.year || 0) - Number(a.year || 0) || a.title.localeCompare(b.title, "ar"));
  const marker = new RegExp(`(<div class="work-grid" id="${group.id}">)[\\s\\S]*?(<\\/div>)`);
  if (!marker.test(archive)) throw new Error("Archive grid not found: " + group.id);
  archive = archive.replace(marker, `$1${group.items.map(archiveCard).join("")}$2`);
}
fs.writeFileSync(path.join(root, "works.html"), archive, "utf8");

const featuredWorks = data.works.slice()
  .sort((a, b) => Number(b.year || 0) - Number(a.year || 0))
  .slice(0, 4);
const homePath = path.join(root, "index.html");
let home = fs.readFileSync(homePath, "utf8");
const featuredMarker = /(<div class="featured-stage" id="featuredWorks">)[\s\S]*?(<\/div>)/;
if (!featuredMarker.test(home)) throw new Error("Homepage featured-work stage was not found");
home = home.replace(featuredMarker, `$1${featuredWorks.map(featuredCard).join("")}$2`);
fs.writeFileSync(homePath, home, "utf8");

const routes = ["", "works.html", "about.html", "contact.html"]
  .concat(data.works, data.otherCredits || [], data.announcedProjects || [], data.unverifiedCredits || [])
  .map(work => typeof work === "string" ? work : "works/" + work.slug + ".html");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${siteBase}${route}</loc></url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap, "utf8");

console.log(`Generated ${archiveGroups.reduce((count, group) => count + group.items.length, 0)} static archive cards and detail pages.`);
