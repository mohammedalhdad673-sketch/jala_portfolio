(function () {
  const data = window.JALA_DATA;
  if (!data) return;

  document.addEventListener("error", event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.hidden = true;
    const fallback = document.createElement("span");
    fallback.className = "image-load-fallback";
    fallback.textContent = "IMAGE NOT AVAILABLE";
    image.insertAdjacentElement("afterend", fallback);
  }, true);

  const depth = document.body.dataset.depth === "1";
  const root = depth ? "../" : "";
  const assets = root + "assets/";
  const current = document.body.dataset.page || "";
  const enhancementHref = root + "enhancements.css";
  if (!Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
    .some(link => link.getAttribute("href") === enhancementHref)) {
    const enhancementStyles = document.createElement("link");
    enhancementStyles.rel = "stylesheet";
    enhancementStyles.href = enhancementHref;
    document.head.appendChild(enhancementStyles);
  }
  const nav = [
    ["HOME", "index.html", "home"],
    ["ABOUT", "about.html", "about"],
    ["WORKS", "works.html", "works"],
    ["INSTAGRAM", "index.html#beyond", "instagram"],
    ["CONTACT", "contact.html", "contact"]
  ];
  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
  const navHtml = nav.map(item => {
    const active = current === item[2] ||
      (item[2] === "instagram" && current === "home" && location.hash === "#beyond");
    return "<a" + (active ? ' class="is-active" aria-current="page"' : "") +
      ' href="' + root + item[1] + '">' + item[0] + "</a>";
  }).join("");
  const header = '<div class="mp-shell mp-header"><a class="mp-brand" href="' +
    root + 'index.html">JALA <b>HESHAM</b></a><nav class="mp-nav" aria-label="Primary navigation">' +
    navHtml + '</nav><button class="mp-menu" type="button" aria-label="Open navigation" aria-expanded="false">☰</button><nav class="mp-mobile" aria-label="Mobile navigation">' +
    navHtml + "</nav></div>";
  const footer = '<div class="mp-shell mp-footer"><span>JALA HESHAM / DIGITAL ARCHIVE</span><span>UNOFFICIAL CONCEPT · 2026</span><a href="#top">BACK TO TOP ↑</a></div>';

  const head = document.getElementById("siteHeader");
  if (head) head.innerHTML = header;
  const foot = document.getElementById("siteFooter");
  if (foot) foot.innerHTML = footer;

  const menu = document.querySelector(".mp-menu");
  const mobile = document.querySelector(".mp-mobile");
  if (menu && mobile) {
    const setMenuOpen = open => {
      mobile.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
    };
    menu.addEventListener("click", () => setMenuOpen(menu.getAttribute("aria-expanded") !== "true"));
    mobile.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }

  const pathFor = work => root + "works/" + work.slug + ".html";
  const imageFor = file => assets + encodeURIComponent(file);
  const typeLabel = type => type === "film" ? "FILM" : type === "program" ? "PROGRAM" : "SERIES";
  const posterMarkup = (work, className) => {
    if (!work.poster) {
      return '<span class="' + className + ' poster-placeholder"><span>NO VERIFIED ARTWORK</span><b>' +
        escapeHtml(work.title) + "</b></span>";
    }
    const posterSrc = imageFor(work.poster);
    return '<span class="' + className + ' poster-media">' +
      '<img class="poster-media-backdrop" src="' + posterSrc + '" alt="" aria-hidden="true" loading="lazy">' +
      '<img class="poster-media-image" src="' + posterSrc + '" alt="' +
      escapeHtml(work.title) + ' poster" loading="lazy"></span>';
  };

  function featuredCard(work) {
    return '<a class="featured-card" href="' + pathFor(work) + '">' +
      posterMarkup(work, "featured-media") +
      '<span class="featured-meta"><span>' + work.year + '</span><span>' + typeLabel(work.type) +
      '</span></span><h3>' + escapeHtml(work.title) + '</h3><span class="featured-view">VIEW PROJECT ↗</span></a>';
  }
  const featured = document.getElementById("featuredWorks");
  if (featured && !featured.children.length) {
    const selected = data.works.slice()
      .sort((a, b) => Number(b.year || 0) - Number(a.year || 0))
      .slice(0, 4);
    featured.innerHTML = selected.map(featuredCard).join("");
  }

  const worksGrids = Array.from(document.querySelectorAll(".work-grid"));
  if (worksGrids.length) {
    const searchInput = document.getElementById("workSearch");
    const yearSelect = document.getElementById("workYear");
    const genreSelect = document.getElementById("workGenre");
    const clearButton = document.getElementById("clearWorkFilters");
    const resultCount = document.getElementById("workResultCount");
    const normalizeSearch = value => String(value == null ? "" : value)
      .normalize("NFKC")
      .toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[إأآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
    const cards = worksGrids.reduce((all, grid) => all.concat(Array.from(grid.querySelectorAll(".work-card"))), []);
    const years = Array.from(new Set(cards.map(card => card.dataset.year).filter(Boolean)))
      .sort((a, b) => Number(b) - Number(a));
    const genres = Array.from(new Set(cards.map(card => card.dataset.genre).filter(Boolean)))
      .sort((a, b) => a.localeCompare(b, "ar"));
    if (yearSelect) {
      years.forEach(year => {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
      });
    }
    if (genreSelect) {
      genreSelect.hidden = genres.length === 0;
      genres.forEach(genre => {
        const option = document.createElement("option");
        option.value = genre;
        option.textContent = cards.find(card => card.dataset.genre === genre).dataset.genreLabel;
        genreSelect.appendChild(option);
      });
    }

    const filterWorks = () => {
      const activeFilter = document.querySelector(".work-filter.is-active");
      const filter = activeFilter ? activeFilter.dataset.filter : "all";
      const query = normalizeSearch(searchInput ? searchInput.value : "");
      const year = yearSelect ? yearSelect.value : "";
      const genre = genreSelect ? genreSelect.value : "";
      let visible = 0;
      cards.forEach(card => {
        const matches = (filter === "all" || card.dataset.type === filter) &&
          (!year || card.dataset.year === year) &&
          (!genre || card.dataset.genre === genre) &&
          (!query || card.dataset.search.includes(query));
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      document.querySelectorAll("[data-archive-section]").forEach(section => {
        section.hidden = !section.querySelector(".work-card:not([hidden])");
      });
      const empty = document.getElementById("noWorks");
      if (empty) empty.hidden = visible !== 0;
      if (resultCount) resultCount.textContent = "عدد الأعمال المطابقة: " + visible + " من " + cards.length;
    };
    document.querySelectorAll(".work-filter").forEach(button => button.addEventListener("click", () => {
      document.querySelectorAll(".work-filter").forEach(filter => {
        filter.classList.remove("is-active");
        filter.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
      filterWorks();
    }));
    if (searchInput) searchInput.addEventListener("input", filterWorks);
    if (yearSelect) yearSelect.addEventListener("change", filterWorks);
    if (genreSelect) genreSelect.addEventListener("change", filterWorks);
    if (clearButton) clearButton.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (yearSelect) yearSelect.value = "";
      if (genreSelect) genreSelect.value = "";
      const allFilter = document.querySelector('.work-filter[data-filter="all"]');
      if (allFilter) {
        document.querySelectorAll(".work-filter").forEach(filter => {
          filter.classList.remove("is-active");
          filter.setAttribute("aria-pressed", "false");
        });
        allFilter.classList.add("is-active");
        allFilter.setAttribute("aria-pressed", "true");
      }
      filterWorks();
      if (searchInput) searchInput.focus();
    });
    filterWorks();
  }

  const instagramFeed = document.querySelector(".mp-ig-feed");
  if (instagramFeed && data.instagramPosts) {
    instagramFeed.innerHTML = '<div class="mp-ig-track" id="instagramTrack" aria-label="Instagram posts">' +
      data.instagramPosts.map(post =>
        '<article class="mp-ig-post"><div class="mp-ig-post-head"><span>@jalahesham</span><span>INSTAGRAM</span></div>' +
        '<blockquote class="instagram-media" data-instgrm-permalink="' + post.source +
        '" data-instgrm-version="14"></blockquote><a class="mp-ig-open" href="' + post.source +
        '" target="_blank" rel="noopener">OPEN ORIGINAL POST ↗</a></article>'
      ).join("") + '</div><div class="mp-ig-controls" aria-label="Instagram carousel controls">' +
      '<button type="button" data-scroll="-1" aria-label="Previous posts">←</button>' +
      '<button type="button" data-scroll="1" aria-label="Next posts">→</button></div>';
    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest(".mp-ig-controls [data-scroll]");
      if (!button) return;
      const feed = button.closest(".mp-ig-feed");
      const track = feed && feed.querySelector(".mp-ig-track");
      if (!track) return;
      const posts = Array.from(track.querySelectorAll(".mp-ig-post"));
      if (!posts.length) return;
      const trackLeft = track.getBoundingClientRect().left;
      let currentIndex = 0;
      let closestDistance = Infinity;
      posts.forEach((post, index) => {
        const distance = Math.abs(post.getBoundingClientRect().left - trackLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          currentIndex = index;
        }
      });
      const targetIndex = Math.max(0, Math.min(posts.length - 1, currentIndex + Number(button.dataset.scroll)));
      posts[targetIndex].scrollIntoView({ behavior: "instant", block: "nearest", inline: "start" });
    });
    const embedScript = document.createElement("script");
    embedScript.async = true;
    embedScript.src = "https://www.instagram.com/embed.js";
    embedScript.onload = () => {
      if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
    };
    document.body.appendChild(embedScript);
  }

  const projectHost = document.getElementById("projectPage");
  if (projectHost && projectHost.dataset.static !== "true") {
    const allWorks = data.works.concat(
      data.otherCredits || [],
      data.announcedProjects || [],
      data.unverifiedCredits || []
    );
    const work = allWorks.find(item => item.slug === document.body.dataset.project);
    if (work) {
      const kind = work.type === "film" ? "فيلم" : work.type === "program" ? "برنامج" : "مسلسل";
      const role = work.role
        ? '<div><span>JALA\'S ROLE</span><b>' + escapeHtml(work.role) + "</b></div>"
        : "";
      const poster = work.poster
        ? '<div class="project-poster-wrap"><div class="project-poster-frame">' +
          '<img class="project-poster-backdrop" src="' + imageFor(work.poster) +
          '" alt="" aria-hidden="true"><img class="project-poster" src="' +
          imageFor(work.poster) + '" alt="ملصق محلي للعمل ' +
          escapeHtml(work.title) + '"></div><span class="asset-status">LOCAL ASSET / ORIGINAL SOURCE UNVERIFIED</span></div>'
        : '<div class="project-poster poster-placeholder"><span>NO VERIFIED ARTWORK</span><b>' +
          escapeHtml(work.title) + "</b></div>";
      const character = work.type === "program"
        ? '<section class="project-section"><p class="mp-label">PARTICIPATION</p><h2>' +
          escapeHtml(work.role || "تفاصيل المشاركة غير متاحة") +
          '</h2><p>هذا العمل مصنّف كبرنامج تلفزيوني في المرجع، وليس فيلمًا أو مسلسلًا دراميًا. سنة 2014 هي سنة العمل في قاعدة البيانات، ولا تؤكد سنة مشاركة الفنانة.</p></section>'
        : work.needsVerification
        ? '<section class="project-section"><p class="mp-label">CHARACTER / NOT VERIFIED</p><p>لم يُتحقق من اسم الشخصية لهذا السجل بعد.</p></section>'
        : work.role
        ? '<section class="project-section"><div>' +
          '<div><p class="mp-label">JALA / CHARACTER</p><h2>' + escapeHtml(work.role) +
          "</h2><p>" + (work.characterDescription
            ? escapeHtml(work.characterDescription)
            : "اسم الشخصية مسجل في المرجع المرتبط، لكن لا يتوفر وصف موثق لها حاليًا.") +
          '</p><p class="source-note">مصدر اسم الشخصية: <a href="' + escapeHtml(work.sourceUrl) +
          '" target="_blank" rel="noopener">ElCinema ↗</a></p></div></section>'
        : '<section class="project-section"><p class="mp-label">CHARACTER / NOT LISTED</p><p>لا تعرض قاعدة الأعمال المرتبطة اسم شخصية لهذا العمل.</p></section>';
      const imageGallery = work.images && work.images.length
        ? '<section class="project-section"><h2>Available <i>images.</i></h2><div class="project-gallery">' +
          work.images.map(image => {
            const imageSrc = imageFor(image.file);
            const imageAlt = escapeHtml(work.title) +
              (image.kind === "poster" ? " — ملصق" : " — صورة دعائية");
            return '<button class="gallery-image" type="button" aria-label="Open local image for ' +
              escapeHtml(work.title) + '"><span class="gallery-image-frame">' +
              '<img class="gallery-image-backdrop" src="' + imageSrc +
              '" alt="" aria-hidden="true" loading="lazy"><img class="gallery-image-main" src="' +
              imageSrc + '" alt="' + imageAlt + '" loading="lazy"></span><span class="asset-status">' +
              (image.kind === "poster" ? "ملصق محلي" : "صورة دعائية محلية") +
              " · المصدر وحقوق الاستخدام غير متحققين</span></button>";
          }).join("") + '</div></section>'
        : '<section class="project-section"><h2>Available <i>images.</i></h2><p>لا توجد صورة محلية لهذا العمل ضمن ملفات المشروع الحالية. يمكن مراجعة صفحة المصدر لمعرفة المواد المتاحة.</p><p class="source-note"><a href="' +
          escapeHtml(work.sourceUrl) + '" target="_blank" rel="noopener">افتح صفحة العمل في ElCinema ↗</a></p></section>';
      const officialTrailer = work.officialTrailer || {};
      const trailerPreview = work.poster
        ? '<img class="trailer-preview-backdrop" src="' + imageFor(work.poster) +
          '" alt="" aria-hidden="true" loading="lazy"><img class="trailer-preview-image" src="' +
          imageFor(work.poster) + '" alt="ملصق محلي لمعاينة إعلان ' +
          escapeHtml(work.title) + '" loading="lazy">'
        : "";
      const trailer = officialTrailer.verified && officialTrailer.youtubeId
        ? '<section class="project-section"><h2>Official <i>trailer.</i></h2><button class="trailer-stage" type="button" data-video-id="' +
          escapeHtml(officialTrailer.youtubeId) + '" aria-label="Play official trailer for ' + escapeHtml(work.english) +
          '">' + trailerPreview + '<span class="trailer-play">▶</span></button><p class="source-note">Verified channel: ' +
          escapeHtml(officialTrailer.sourceChannel) + '</p><a class="trailer-cta" href="' +
          escapeHtml(officialTrailer.url) + '" target="_blank" rel="noopener">OPEN ORIGINAL TRAILER ↗</a></section>'
        : '<section class="project-section"><h2>Official <i>trailer.</i></h2><p>لم يتم التحقق من رابط إعلان رسمي لهذا العمل حتى الآن. لن نعرض روابط فيديو غير مؤكدة.</p></section>';
      const source = work.workId
        ? work.sourceUrl
        : data.profile.filmographySource;
      const verificationNote = work.needsVerification
        ? '<p class="verification-note">' + escapeHtml(work.verificationNote ||
          "هذا سجلّ غير محسوم في مصدر الفيلموغرافيا الذي تمت مراجعته؛ يلزم تأكيد صلته بالفنانة قبل اعتماده.") + "</p>"
        : work.upcoming
        ? '<p class="verification-note">مشروع معلن لعام 2027، محفوظ في صفحة مستقلة ولا يظهر ضمن الأعمال المعروضة.</p>'
        : "";
      const writers = [work.writer].concat(work.additionalWriters || []).filter(Boolean).join("، ");
      const releaseDateLabel = work.releaseDate ? work.releaseDate.split("-").reverse().join("/") : null;
      const metadata = [
        ["PREMIERE DATE", releaseDateLabel],
        ["GENRE", work.genre],
        ["DIRECTOR", work.director],
        ["WRITERS", writers],
        ["PRODUCTION", work.productionCompany],
        ["PLATFORM", work.platform],
        ["EPISODES", work.episodeCount],
        ["CAST", work.cast && work.cast.length ? work.cast.join("، ") : null]
      ];
      const castNote = work.cast && work.cast.length && work.castComplete === false
        ? '<p class="source-note">الأسماء المعروضة هي الأسماء الظاهرة في الجزء المقروء من صفحة العمل، وليست قائمة كاملة.</p>'
        : "";
      const metadataMarkup = '<section class="project-section"><h2>Production <i>notes.</i></h2><div class="project-metadata">' +
        metadata.map(entry => '<div><span>' + entry[0] + '</span><b>' +
          (entry[1] ? escapeHtml(entry[1]) : "غير متاح في المصادر التي تمت مراجعتها") +
          '</b></div>').join("") + '</div>' + castNote + '<p class="source-note">بيانات المرجع: <a href="' +
        escapeHtml(source) + '" target="_blank" rel="noopener">ElCinema ↗</a></p></section>';
      const synopsis = work.synopsis
        ? escapeHtml(work.synopsis)
        : "لا تتوفر نبذة موثقة عن هذا العمل في البيانات التي تم فحصها.";

      projectHost.innerHTML = '<div class="mp-shell"><div class="project-breadcrumb"><a href="' +
        root + 'works.html">WORKS</a> / ' + escapeHtml(work.english.toUpperCase()) +
        '</div><section class="project-hero theme-' + escapeHtml(work.theme || "sand") +
        '">' + poster + '<div><p class="project-type">' + (work.year || "YEAR UNCONFIRMED") +
        " / " + typeLabel(work.type) + (work.upcoming ? " / ANNOUNCED" : "") +
        '</p><h1 class="project-title">' + escapeHtml(work.title) + "<small>" +
        escapeHtml(work.english) + '</small></h1>' + verificationNote +
        '<div class="project-facts"><div><span>FORMAT</span><b>' +
        escapeHtml(work.formatDetail || (work.type === "program" ? "برنامج" : kind)) + "</b></div>" +
        (work.genre ? '<div><span>GENRE</span><b>' + escapeHtml(work.genre) + "</b></div>" : "") +
        (work.episodeCount ? '<div><span>EPISODES</span><b>' + escapeHtml(work.episodeCount) + "</b></div>" : "") +
        role +
        '</div></div></section><section class="project-section"><h2>About the <i>project.</i></h2><p>' + synopsis +
        '</p><p class="source-note">مرجع بيانات العمل: <a href="' +
        escapeHtml(source) + '" target="_blank" rel="noopener">ElCinema ↗</a></p></section>' +
        character + imageGallery + metadataMarkup + trailer + '<section class="project-section"><a class="mp-button" href="' +
        root + 'works.html">← BACK TO WORKS</a></section></div>';
      document.title = work.title + " — Jala Hesham";
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
      projectHost.dataset.theme = work.theme || "sand";

      const lightbox = document.getElementById("lightbox");
      projectHost.addEventListener("click", event => {
        const galleryButton = event.target.closest(".gallery-image");
        if (galleryButton && lightbox) {
          const image = galleryButton.querySelector(".gallery-image-main");
          const lightboxImage = lightbox.querySelector("img");
          lightboxImage.src = image.src;
          lightboxImage.alt = image.alt;
          if (typeof lightbox.showModal === "function") lightbox.showModal();
          else window.open(image.src, "_blank", "noopener");
        }
      });

      if (officialTrailer.verified && officialTrailer.youtubeId) {
        const videoDialog = document.createElement("dialog");
        videoDialog.className = "mp-video-modal";
        videoDialog.innerHTML = '<button type="button" aria-label="Close trailer">×</button><iframe title="Official trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
        document.body.appendChild(videoDialog);
        const iframe = videoDialog.querySelector("iframe");
        projectHost.querySelector(".trailer-stage").addEventListener("click", () => {
          iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(officialTrailer.youtubeId) +
            "?autoplay=1&rel=0";
          if (typeof videoDialog.showModal === "function") videoDialog.showModal();
          else window.open(officialTrailer.url, "_blank", "noopener");
        });
        videoDialog.querySelector("button").addEventListener("click", () => videoDialog.close());
        videoDialog.addEventListener("click", event => {
          if (event.target === videoDialog) videoDialog.close();
        });
        videoDialog.addEventListener("close", () => { iframe.src = "about:blank"; });
      }
    }
  }

  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const closeButton = lightbox.querySelector("button");
    if (closeButton) closeButton.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) lightbox.close();
    });
    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;
      const galleryButton = event.target.closest(".gallery-image");
      if (!galleryButton) return;
      const image = galleryButton.querySelector("img");
      const lightboxImage = lightbox.querySelector("img");
      if (!image || !lightboxImage) return;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      if (typeof lightbox.showModal === "function") lightbox.showModal();
      else window.open(lightboxImage.src, "_blank", "noopener");
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && lightbox.open) lightbox.close();
    });
  }

  const videoDialog = document.getElementById("videoDialog");
  if (videoDialog) {
    const iframe = videoDialog.querySelector("iframe");
    const closeButton = videoDialog.querySelector("button");
    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest(".trailer-stage[data-video-id]");
      if (!trigger || !iframe) return;
      iframe.src = "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(trigger.dataset.videoId) + "?autoplay=1&rel=0";
      if (typeof videoDialog.showModal === "function") videoDialog.showModal();
      else window.open(trigger.dataset.trailerUrl, "_blank", "noopener");
    });
    if (closeButton) closeButton.addEventListener("click", () => videoDialog.close());
    videoDialog.addEventListener("click", event => {
      if (event.target === videoDialog) videoDialog.close();
    });
    videoDialog.addEventListener("close", () => {
      if (iframe) iframe.src = "about:blank";
    });
  }

  const revealItems = document.querySelectorAll(
    ".mp-hero-copy,.mp-hero-portrait,.featured-card,.mp-all-works,.mp-beyond-grid > *," +
    ".work-card,.about-photo,.about-editorial,.about-milestone,.project-hero,.project-section"
  );
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach(item => item.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    revealItems.forEach(item => item.classList.add("reveal-item"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  }
})();
