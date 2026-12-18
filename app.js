(() => {
  const data = window.PROJECT_CONTENT;
  const blog = window.BLOG || { posts: [] };
  const nav = document.querySelector("#site-nav");
  const info = document.querySelector("#project-info");
  const content = document.querySelector("#page-content");

  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function mediaMarkup(media, className = "media-slot") {
    const src = media?.src?.trim();
    if (!src) {
      const label = media?.label || "Add image";
      return `<figure class="${className} media-empty" role="img" aria-label="${escapeHTML(media?.alt || label)}">
        <span class="media-mark" aria-hidden="true">＋</span>
        <figcaption>${escapeHTML(label)}</figcaption>
      </figure>`;
    }

    const label = media.alt || media.label || "image";
    const description = media.description
      ? `<figcaption class="media-description">${escapeHTML(media.description)}</figcaption>`
      : "";

    return `<figure class="${className}">
      <a class="media-link" href="${escapeHTML(src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: ${escapeHTML(label)}">
        <img src="${escapeHTML(src)}" alt="${escapeHTML(media.alt || "")}">
      </a>
      ${description}
    </figure>`;
  }

  function videoMarkup(video) {
    const id = encodeURIComponent(video.youtubeId);
    // YouTube embeds fail with error 153 on file:// pages (no referrer), so link out instead.
    if (location.protocol === "file:") {
      return `<a class="video-embed video-fallback" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${escapeHTML(video.title)} on YouTube">
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="">
        <span class="video-play" aria-hidden="true">▶</span>
      </a>`;
    }
    return `<div class="video-embed">
      <iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${escapeHTML(video.title)}" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>`;
  }

  function renderSidebar() {
    info.innerHTML = `
      <h1>${escapeHTML(data.project.title)}</h1>
      <p class="synopsis">${escapeHTML(data.project.synopsis)}</p>
      <section class="info-group">
        <h2>Character models needed</h2>
        <ul>${data.project.characters.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      </section>
      <section class="info-group">
        <h2 class="team-name">${escapeHTML(data.project.teamName)}</h2>
        <ul>${data.project.team.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      </section>`;
  }

  function renderHero(hero) {
    if (!hero) return "";
    const panels = hero.panels.map((panel) => `
      <figure class="comic-panel${panel.main ? " is-main" : ""}">
        <a class="media-link" href="${escapeHTML(panel.src)}" aria-label="Open full-size image: ${escapeHTML(panel.caption || panel.alt)}"><img src="${escapeHTML(panel.src)}" alt="${escapeHTML(panel.alt)}" loading="eager"></a>
        ${panel.caption ? `<figcaption class="comic-caption">${escapeHTML(panel.caption)}</figcaption>` : ""}
        ${panel.sfx ? `<span class="comic-sfx" aria-hidden="true">${escapeHTML(panel.sfx)}</span>` : ""}
      </figure>`).join("");
    return `<section class="comic-hero" aria-label="Robot Heist comic panels">
      <div class="comic-page">
        ${panels}
        <div class="comic-title"><strong>${escapeHTML(hero.title)}</strong><span>${escapeHTML(hero.tagline || "")}</span></div>
      </div>
    </section>`;
  }

  function renderConcepts(page) {
    const concepts = page.concepts.map((item) => `
      <article class="concept-card">
        ${mediaMarkup({ src: item.src, alt: item.alt, label: item.title }, "concept-art")}
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.text)}</p>
      </article>`).join("");
    const precedents = page.precedents.images
      .map((item) => mediaMarkup(item, "precedent-art"))
      .join("");

    return `<section class="concept-section">
      <h2 class="content-heading">Char/Enviro Concepts</h2>
      <div class="concept-grid">${concepts}</div>
    </section>
    <section class="precedents-section">
      <h2 class="content-heading">${escapeHTML(page.precedents.title || "Precedents")}</h2>
      <p class="precedent-citation">${escapeHTML(page.precedents.citation)}</p>
      <div class="precedents-grid">${precedents}</div>
    </section>`;
  }

  function renderPage() {
    const id = location.hash.slice(1) || "home";
    const page = data.pages.find((item) => item.id === id) || data.pages[0];
    nav.innerHTML = data.pages.map((item) => `
      <a href="#${escapeHTML(item.id)}"${item.id === page.id ? ' aria-current="page"' : ""}>${escapeHTML(item.label)}</a>`).join("");
    document.title = `${page.title} — Robot Heist`;

    switch (page.kind) {
      case "blog":
        const sortedPosts = [...blog.posts].sort((a, b) =>
          Date.parse(b.date) - Date.parse(a.date)
        );
        content.innerHTML = `${renderHero(page.hero)}<section class="blog-section">
          <h2 class="content-heading">${escapeHTML(blog.title || "Blog")}</h2>
          <p class="blog-intro">${escapeHTML(blog.intro || "")}</p>
          <div class="blog-list">${sortedPosts.map((post) => `
            <article class="blog-post" data-tag="${escapeHTML(post.tag || "")}">
              ${post.src ? mediaMarkup({ src: post.src, alt: post.alt, label: post.title }, "blog-art") : ""}
              <div class="blog-body">
                <p class="section-kicker">${escapeHTML([post.tag, post.date].filter(Boolean).join(" · "))}</p>
                <h3>${escapeHTML(post.title)}</h3>
                <p>${escapeHTML(post.text)}</p>
                ${post.link ? `<p><a class="blog-link" href="${escapeHTML(post.link.href)}">${escapeHTML(post.link.label)} →</a></p>` : ""}
              </div>
            </article>`).join("")}</div>
        </section>`;
        break;
      case "script":
        content.innerHTML = `<section class="script-section">
          <h2 class="content-heading">Script</h2>
          <article class="script-copy">
            ${page.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}
          </article>
        </section>`;
        break;
      case "storyboard": {
        content.innerHTML = `${page.frames.length ? `<section class="storyboard-section">
          <h2 class="content-heading">Pitched Storyboard</h2>
          <div class="storyboard-carousel">
            <button class="storyboard-nav" type="button" data-storyboard-prev aria-label="Previous storyboard image">←</button>
            <div class="storyboard-current">${mediaMarkup(page.frames[0], "story-frame")}</div>
            <button class="storyboard-nav" type="button" data-storyboard-next aria-label="Next storyboard image">→</button>
          </div>
          <p class="storyboard-count" aria-live="polite">Page 1 of ${page.frames.length}</p>
        </section>` : ""}
        ${page.video ? `<section class="video-section">
          <h2 class="content-heading">${escapeHTML(page.video.title)}</h2>
          <div class="storyboard-board">
            <figure class="story-frame video-frame">${videoMarkup(page.video)}</figure>
          </div>
        </section>` : ""}`;

        if (page.frames.length) {
          let currentFrameIndex = 0;
          const updateFrame = () => {
            content.querySelector(".storyboard-current").innerHTML = mediaMarkup(page.frames[currentFrameIndex], "story-frame");
            content.querySelector(".storyboard-count").textContent = `Page ${currentFrameIndex + 1} of ${page.frames.length}`;
          };

          content.querySelector("[data-storyboard-prev]").addEventListener("click", () => {
            currentFrameIndex = (currentFrameIndex - 1 + page.frames.length) % page.frames.length;
            updateFrame();
          });
          content.querySelector("[data-storyboard-next]").addEventListener("click", () => {
            currentFrameIndex = (currentFrameIndex + 1) % page.frames.length;
            updateFrame();
          });
        }
        break;
      }
      case "concepts":
        content.innerHTML = renderConcepts(page);
        break;
      case "development":
        content.innerHTML = `<section class="concept-section">
          <h2 class="content-heading">Development</h2>
          <div class="concept-grid">${page.images.map((item) => `
            <article class="concept-card">
              ${mediaMarkup({ src: item.src, alt: item.alt, label: item.title }, "concept-art")}
              <h3>${escapeHTML(item.title)}</h3>
              <p>${escapeHTML(item.text)}</p>
            </article>`).join("")}
          </div>
        </section>`;
        break;
      default:
        content.innerHTML = `<div class="placeholder-page">
          ${page.showComingSoon === false ? "" : '<p class="section-kicker">Coming soon</p>'}
          <h2>${escapeHTML(page.title)}</h2>
          ${page.note ? `<p>${escapeHTML(page.note)}</p>` : ""}
          ${page.media ? mediaMarkup(page.media, "placeholder-art") : ""}
        </div>
        ${page.video ? `<section class="video-section">
          <h2 class="content-heading">${escapeHTML(page.video.title)}</h2>
          <div class="storyboard-board">
            <figure class="story-frame video-frame">${videoMarkup(page.video)}</figure>
          </div>
        </section>` : ""}`;
    }
  }

  // ---- Lightbox: open images in place instead of a new tab ----
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Image viewer");
  lightbox.innerHTML = `<button class="lightbox-close" type="button" aria-label="Close image">✕ Close</button>
    <figure class="lightbox-figure"><img alt=""><figcaption></figcaption></figure>`;
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("figcaption");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  let lastFocus = null;

  function openLightbox(link) {
    const img = link.querySelector("img");
    lastFocus = link;
    lightboxImg.src = link.getAttribute("href");
    lightboxImg.alt = img?.alt || "";
    const description = link.closest("figure")?.querySelector(".media-description")?.textContent || img?.alt || "";
    lightboxCaption.textContent = description;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.classList.remove("lightbox-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest(".media-link");
    if (link && !event.defaultPrevented && event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      openLightbox(link);
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.closest(".lightbox-close")) closeLightbox();
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });
  window.addEventListener("hashchange", closeLightbox);

  renderSidebar();
  window.addEventListener("hashchange", renderPage);
  renderPage();
})();
