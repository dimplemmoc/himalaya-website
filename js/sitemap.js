(function () {
  "use strict";

  function esc(value) {
    return String(value || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function updateTotalCount() {
    var totalEl = document.getElementById("sitemap-total-count");
    if (!totalEl) return;
    var items = document.querySelectorAll(".sitemap-item:not([hidden])").length;
    totalEl.textContent = items + (items === 1 ? " page indexed" : " pages indexed");
  }

  function appendCmsPosts(posts) {
    var list = document.getElementById("sitemap-journal-list");
    var badge = document.getElementById("sitemap-journal-count");
    if (!list || !Array.isArray(posts) || posts.length === 0) return;

    var existingSlugs = new Set();
    Array.prototype.forEach.call(list.querySelectorAll("[data-slug]"), function (el) {
      existingSlugs.add(String(el.getAttribute("data-slug") || "").toLowerCase());
    });

    var added = 0;
    posts.forEach(function (post) {
      if (!post || !post.slug || post.is_indexable === false) return;
      var slugLower = String(post.slug).toLowerCase();
      if (existingSlugs.has(slugLower)) return;
      existingSlugs.add(slugLower);

      var title = post.h1 || post.seo_title || post.slug;
      var category = post.category_label || "Journal Story";
      var dateStr = post.published_at ? String(post.published_at).slice(0, 10) : "";
      var meta = category + (dateStr ? " · " + dateStr : "");

      var li = document.createElement("li");
      li.className = "sitemap-item";
      li.setAttribute("data-slug", slugLower);
      li.innerHTML =
        '<a href="blog-details.html?slug=' + encodeURIComponent(post.slug) + '">' +
          '<span>' +
            '<span class="sitemap-item-title">' + esc(title) + '</span>' +
            '<span class="sitemap-item-meta">' + esc(meta) + '</span>' +
          '</span>' +
          '<span class="sitemap-item-arrow" aria-hidden="true">→</span>' +
        '</a>';

      list.insertBefore(li, list.firstChild);
      added += 1;
    });

    if (added > 0 && badge) {
      var count = list.querySelectorAll(".sitemap-item").length;
      badge.textContent = count + (count === 1 ? " story" : " stories");
      updateTotalCount();
    }
  }

  async function loadLiveCmsPosts() {
    var sbUrl = window.HIMALAYA_SUPABASE_URL;
    var sbKey = window.HIMALAYA_SUPABASE_PUBLISHABLE_KEY;
    if (!sbUrl || !sbKey || !window.fetch) return;

    try {
      var url = sbUrl + "/rest/v1/blog_posts?select=slug,h1,seo_title,category_label,published_at,is_indexable&status=eq.published&deleted_at=is.null&order=published_at.desc.nullslast";
      var res = await fetch(url, {
        headers: { apikey: sbKey, Authorization: "Bearer " + sbKey }
      });
      if (!res.ok) return;
      var data = await res.json();
      appendCmsPosts(data);
    } catch (e) {
      // Static curated stories remain rendered on offline/local fallback
    }
  }

  function setupSearch() {
    var input = document.getElementById("sitemap-filter");
    var emptyState = document.getElementById("sitemap-empty-state");
    if (!input) return;

    input.addEventListener("input", function () {
      var term = input.value.trim().toLowerCase();
      var cards = document.querySelectorAll(".sitemap-card");
      var visibleTotal = 0;

      Array.prototype.forEach.call(cards, function (card) {
        var items = card.querySelectorAll(".sitemap-item");
        var visibleInCard = 0;

        Array.prototype.forEach.call(items, function (item) {
          var text = (item.textContent || "").toLowerCase();
          var show = !term || text.indexOf(term) !== -1;
          item.hidden = !show;
          if (show) {
            visibleInCard += 1;
            visibleTotal += 1;
          }
        });

        card.hidden = visibleInCard === 0;
      });

      if (emptyState) {
        emptyState.hidden = visibleTotal > 0;
      }
      updateTotalCount();
    });
  }

  function init() {
    setupSearch();
    updateTotalCount();
    loadLiveCmsPosts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
