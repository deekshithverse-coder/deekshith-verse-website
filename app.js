/* Website rendering and interactions. Usually you only need to edit data.js. */
(() => {
  "use strict";
  const data = window.SITE_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem;color:white'>Website data could not be loaded. Check that data.js is beside index.html.</p>";
    return;
  }
  const $ = (selector) => document.querySelector(selector);
  const safeUrl = (url) => typeof url === "string" && /^https?:\/\//i.test(url);
  const link = (url, label, cls = "small-link") =>
    safeUrl(url) ? `<a class="${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : "";
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[ch]);

  [$("#brandLogo"), $("#footerLogo")].forEach(img => {
    if (img && data.logo) img.src = data.logo;
  });
  ["#headerYoutube", "#heroYoutube"].forEach(selector => {
    const el = $(selector);
    if (el && safeUrl(data.youtube)) el.href = data.youtube;
  });
  if ($("#instagramCta") && safeUrl(data.instagram)) $("#instagramCta").href = data.instagram;

  const videoGrid = $("#videoGrid");
  videoGrid.innerHTML = (data.videos || []).map(video => `
    <article class="video-card">
      <div class="video-thumb">
        ${video.thumbnail ? `<img src="${escapeHtml(video.thumbnail)}" alt="" loading="lazy" onerror="this.style.display='none'">` : `<span class="thumb-placeholder">DV.</span>`}
        <span class="play-icon">▶</span>
      </div>
      <div class="video-info">
        <span class="video-tag">${escapeHtml(video.category || "Video")}</span>
        <h3>${escapeHtml(video.title)}</h3>
        <p>${escapeHtml(video.description || "")}</p>
        <div class="video-actions">
          ${link(video.youtubeUrl, "YouTube ↗")}
          ${link(video.instagramUrl, "Instagram ↗")}
          <button class="text-button products-for-video" type="button" data-video-id="${escapeHtml(video.id)}">Products in this video ↓</button>
        </div>
      </div>
    </article>`).join("") || `<div class="empty-state">Videos will appear here soon.</div>`;

  const productGrid = $("#productGrid");
  const filterMessage = $("#filterMessage");
  function renderProducts(items) {
    productGrid.innerHTML = items.length ? items.map(product => `
      <article class="product-card">
        <div class="product-image">
          ${product.image ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.style.display='none'">` : `<span class="product-fallback">✦</span>`}
        </div>
        <div class="product-info">
          <div class="product-top"><span class="product-type">${escapeHtml(product.type || "Product")}</span><strong class="price">${escapeHtml(product.price || "See link")}</strong></div>
          <h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.description || "")}</p>
          ${link(product.buyUrl, "View / Buy product ↗", "buy-link")}
        </div>
      </article>`).join("") : `<div class="empty-state">No products are linked to this video yet.</div>`;
  }
  renderProducts(data.products || []);

  videoGrid.addEventListener("click", event => {
    const button = event.target.closest(".products-for-video");
    if (!button) return;
    const video = (data.videos || []).find(item => item.id === button.dataset.videoId);
    const ids = video?.productIds || [];
    const matching = (data.products || []).filter(product => ids.includes(product.id));
    renderProducts(matching);
    filterMessage.textContent = `Showing ${matching.length} product(s) for: ${video.title}`;
    $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#clearFilter").addEventListener("click", () => {
    renderProducts(data.products || []);
    filterMessage.textContent = "Showing all products.";
  });

  $("#downloadList").innerHTML = (data.downloads || []).map(file => `
    <div class="download-item">
      <span class="file-icon">${escapeHtml(file.label || "FILE")}</span>
      <span class="download-copy"><strong>${escapeHtml(file.title)}</strong><small>${escapeHtml(file.detail || "")}</small></span>
      <a class="download-link" href="${escapeHtml(file.file)}" download>Download ↓</a>
    </div>`).join("") || `<div class="empty-state">Downloads will appear here soon.</div>`;

  $("#socialLinks").innerHTML = (data.social || []).filter(item => safeUrl(item.url))
    .map(item => link(item.url, escapeHtml(item.name), "")).join("");
  $("#affiliateDisclosure").textContent = data.affiliateDisclosure || "";
  $("#year").textContent = new Date().getFullYear();

  const menuToggle = $("#menuToggle"), nav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(anchor => anchor.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
})();
