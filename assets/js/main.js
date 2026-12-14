/**
 * ============================================================================
 * THE CURATED REPORT — VANILLA JS RENDERER & SMART SEARCH
 * ============================================================================
 * Pure static client-side rendering. Zero frameworks, zero backend APIs.
 * Supports root pages, `/categories/<slug>.html`, and `/reviews/<slug>.html`.
 */

(function () {
  "use strict";

  const PRODUCTS = window.PRODUCTS || [];
  const CATEGORIES = window.CATEGORIES || [];
  const SITE = window.SITE_CONFIG || {};
  const COMPARISON_ROWS = window.COMPARISON_ROWS || [];
  const EDITORS_PICKS = window.EDITORS_PICKS || [];

  function getBasePath() {
    if (document.body && document.body.hasAttribute("data-base-path")) {
      return document.body.getAttribute("data-base-path") || "";
    }
    const p = window.location.pathname;
    return p.indexOf("/reviews/") !== -1 || p.indexOf("/categories/") !== -1 ? "../" : "";
  }

  function assetUrl(relPath) {
    return getBasePath() + relPath;
  }

  function pageUrl(relPath) {
    return getBasePath() + relPath;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || "";
  }

  function reviewUrl(productOrSlug) {
    const product =
      typeof productOrSlug === "string"
        ? PRODUCTS.find((p) => p.slug === productOrSlug)
        : productOrSlug;
    if (!product) {
      return pageUrl(`review.html?slug=${encodeURIComponent(String(productOrSlug))}`);
    }
    return pageUrl(`reviews/${encodeURIComponent(product.slug)}.html`);
  }

  function categoryUrl(categoryId) {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    if (cat && cat.pagePath) {
      return pageUrl(cat.pagePath);
    }
    return pageUrl(`categories/${encodeURIComponent(categoryId)}.html`);
  }

  function getCategoryCount(categoryId) {
    return PRODUCTS.filter((p) => p.categoryId === categoryId).length;
  }

  function getNonEmptyCategories() {
    return CATEGORIES.filter((cat) => getCategoryCount(cat.id) > 0);
  }

  /**
   * Smart keyword matcher across product name, category, and all detail fields.
   */
  function getSearchableText(product) {
    const specText = (product.specifications || [])
      .map((s) => `${s.label} ${s.value}`)
      .join(" ");
    return [
      product.name,
      product.category,
      product.badge,
      product.highlightTag,
      product.bestFor,
      product.shortIntro,
      product.verdict,
      ...(product.detailedDescription || []),
      ...(product.keyFeatures || []),
      ...(product.mainBenefits || []),
      ...(product.pros || []),
      ...(product.cons || []),
      specText,
      product.whoShouldConsider,
      product.buyingConsiderations
    ]
      .join(" ")
      .toLowerCase();
  }

  function matchesSearch(product, query) {
    const clean = (query || "").trim().toLowerCase();
    if (!clean) return true;
    const tokens = clean.split(/\s+/).filter(Boolean);
    const haystack = getSearchableText(product);
    return tokens.every((token) => haystack.includes(token));
  }

  /**
   * Reusable Editorial Product Card
   */
  function renderProductCard(product, options = {}) {
    const showHighlights = options.showHighlights !== false;
    const pros = (product.pros || []).slice(0, 2);
    const cons = (product.cons || []).slice(0, 1);

    const highlightsHtml = showHighlights
      ? `
        <ul class="product-card-highlights">
          ${pros
            .map(
              (pro) => `
              <li>
                ${window.icon("check", "icon-sm")}
                <span>${escapeHtml(pro)}</span>
              </li>`
            )
            .join("")}
          ${cons
            .map(
              (con) => `
              <li class="is-con">
                ${window.icon("minusCircle", "icon-sm")}
                <span>${escapeHtml(con)}</span>
              </li>`
            )
            .join("")}
        </ul>
      `
      : "";

    return `
      <article class="product-card fade-in">
        <a href="${reviewUrl(product)}" class="product-card-media" aria-label="Read review of ${escapeHtml(product.name)}">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        </a>
        <div class="product-card-body">
          <div class="product-card-meta">
            <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
            <span class="product-rating-pill">Guide</span>
          </div>
          <h3 class="product-card-title">
            <a href="${reviewUrl(product)}">${escapeHtml(product.name)}</a>
          </h3>
          <p class="product-card-verdict">${escapeHtml(product.shortIntro)}</p>
          ${highlightsHtml}
          <div class="product-card-actions">
            <a href="${reviewUrl(product)}" class="btn btn-primary btn-sm">Read Full Review</a>
            <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-outline btn-sm">
              Check on Amazon
              ${window.icon("externalLink", "icon-sm")}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Visual Category Card (with image, name, product count & link)
   */
  function renderVisualCategoryCard(cat) {
    const count = getCategoryCount(cat.id);
    const firstProd = PRODUCTS.find((p) => p.categoryId === cat.id);
    const imgSrc = cat.image || (firstProd ? firstProd.image : "");
    const imgAlt = cat.imageAlt || `${cat.name} product collection`;

    return `
      <a href="${categoryUrl(cat.id)}" class="visual-category-card fade-in">
        <div class="visual-category-media">
          <img src="${escapeHtml(assetUrl(imgSrc))}" alt="${escapeHtml(imgAlt)}" loading="lazy" />
          <span class="visual-category-count">${count} ${count === 1 ? "Product" : "Products"}</span>
        </div>
        <div class="visual-category-body">
          <h3 class="visual-category-title">${escapeHtml(cat.name)}</h3>
          <p class="visual-category-desc">${escapeHtml(cat.description)}</p>
          <span class="visual-category-cta">
            Browse ${escapeHtml(cat.shortName)}
            ${window.icon("arrowRight", "icon-sm")}
          </span>
        </div>
      </a>
    `;
  }

  /**
   * Empty search state with "No products found" and popular categories below
   */
  function renderNoProductsState(query, resetBtnId) {
    const nonEmptyCategories = getNonEmptyCategories();
    return `
      <div class="empty-state" style="margin-bottom: 28px;">
        <h3>No products found</h3>
        <p>${query ? `No products matched "${escapeHtml(query)}". ` : ""}Explore our popular categories below to browse all available items.</p>
        ${resetBtnId ? `<button type="button" id="${escapeHtml(resetBtnId)}" class="btn btn-primary">Reset Search</button>` : ""}
      </div>
      <div style="margin-bottom: 14px;">
        <h3 style="font-size: 1.35rem; margin-bottom: 14px;">Popular Categories</h3>
        <div class="visual-categories-grid">
          ${nonEmptyCategories.map((c) => renderVisualCategoryCard(c)).join("")}
        </div>
      </div>
    `;
  }

  /**
   * Compact Related Product Card (Image, Name, Read Review Button)
   */
  function renderRelatedCard(product) {
    return `
      <article class="product-card fade-in">
        <a href="${reviewUrl(product)}" class="product-card-media" aria-label="Read review of ${escapeHtml(product.name)}">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy" />
        </a>
        <div class="product-card-body">
          <div class="product-card-meta">
            <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
          </div>
          <h3 class="product-card-title">
            <a href="${reviewUrl(product)}">${escapeHtml(product.name)}</a>
          </h3>
          <div class="product-card-actions single" style="margin-top: auto;">
            <a href="${reviewUrl(product)}" class="btn btn-primary btn-sm">Read Review</a>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Live Suggestion Dropdown Controller (used by Navbar Search + Hero Search)
   */
  function attachLiveSearchDropdown(containerEl, inputEl, onSubmitQuery) {
    if (!containerEl || !inputEl) return;

    let dropdown = containerEl.querySelector(".search-dropdown");
    if (!dropdown) {
      dropdown = document.createElement("div");
      dropdown.className = "search-dropdown";
      dropdown.setAttribute("role", "listbox");
      containerEl.appendChild(dropdown);
    }

    let activeIndex = -1;

    function closeDropdown() {
      dropdown.classList.remove("open");
      activeIndex = -1;
    }

    function renderDropdown(query) {
      const clean = query.trim();
      if (!clean) {
        dropdown.innerHTML = "";
        closeDropdown();
        return;
      }

      const matches = PRODUCTS.filter((p) => matchesSearch(p, clean)).slice(0, 6);
      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-suggestion-empty">No products found for "${escapeHtml(clean)}"</div>`;
        dropdown.classList.add("open");
        activeIndex = -1;
        return;
      }

      dropdown.innerHTML = matches
        .map(
          (p) => `
          <a href="${reviewUrl(p)}" class="search-suggestion" role="option">
            <img src="${escapeHtml(assetUrl(p.image))}" alt="${escapeHtml(p.name)}" class="search-suggestion-thumb" />
            <span class="search-suggestion-info">
              <span class="search-suggestion-name">${escapeHtml(p.name)}</span>
              <span class="search-suggestion-cat">${escapeHtml(p.category)}</span>
            </span>
          </a>
        `
        )
        .join("");

      dropdown.classList.add("open");
      activeIndex = -1;
    }

    inputEl.addEventListener("input", () => {
      renderDropdown(inputEl.value);
    });

    inputEl.addEventListener("focus", () => {
      if (inputEl.value.trim()) {
        renderDropdown(inputEl.value);
      }
    });

    inputEl.addEventListener("keydown", (e) => {
      const items = dropdown.querySelectorAll(".search-suggestion");
      if (e.key === "Escape") {
        closeDropdown();
        return;
      }
      if (!dropdown.classList.contains("open") || items.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        items.forEach((el, idx) => el.classList.toggle("is-active", idx === activeIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        items.forEach((el, idx) => el.classList.toggle("is-active", idx === activeIndex));
      } else if (e.key === "Enter" && activeIndex >= 0 && items[activeIndex]) {
        e.preventDefault();
        window.location.href = items[activeIndex].getAttribute("href");
      } else if (e.key === "Enter" && typeof onSubmitQuery === "function") {
        e.preventDefault();
        closeDropdown();
        onSubmitQuery(inputEl.value.trim());
      }
    });

    document.addEventListener("click", (e) => {
      if (!containerEl.contains(e.target)) {
        closeDropdown();
      }
    });

    if (typeof onSubmitQuery === "function") {
      const form = inputEl.closest("form");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          closeDropdown();
          onSubmitQuery(inputEl.value.trim());
        });
      }
    }
  }

  /**
   * Shared Header, Navbar Live Search & Mobile Menu Initialization
   */
  function initSharedUI() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.innerHTML = isOpen ? window.icon("x", "icon") : window.icon("menu", "icon");
      });
    }

    document.querySelectorAll(".js-header-search-form").forEach((form) => {
      const input = form.querySelector("input");
      attachLiveSearchDropdown(form, input, (query) => {
        if (!query) {
          window.location.href = pageUrl("reviews.html");
          return;
        }
        window.location.href = pageUrl(`reviews.html?q=${encodeURIComponent(query)}`);
      });
    });
  }

  /**
   * HOME PAGE RENDERER
   */
  function initHomePage() {
    const heroMount = document.getElementById("home-hero-mount");
    const visualCatMount = document.getElementById("home-visual-categories-mount");
    const featuredMount = document.getElementById("home-featured-mount");
    const latestMount = document.getElementById("home-latest-mount");
    const comparisonMount = document.getElementById("home-comparison-mount");
    const picksMount = document.getElementById("home-picks-mount");

    const heroSearchForm = document.getElementById("home-hero-search-form");
    const heroSearchInput = document.getElementById("home-hero-search-input");
    const heroSearchChips = document.querySelectorAll(".js-hero-search-chip");
    const homeSearchSection = document.getElementById("home-search-results-section");
    const homeSearchClear = document.getElementById("home-live-search-clear");
    const homeSearchMeta = document.getElementById("home-search-meta");
    const homeSearchResults = document.getElementById("home-search-results");
    const homeDefaultCatalog = document.getElementById("home-default-catalog");

    if (heroMount) {
      const hero = PRODUCTS.find((p) => p.hero) || PRODUCTS[0];
      if (hero) {
        heroMount.innerHTML = `
          <div class="hero-card fade-in">
            <div class="hero-content">
              <span class="eyebrow">${escapeHtml(hero.badge || "Featured Guide")}</span>
              <h1 class="hero-title">${escapeHtml(hero.name)}</h1>
              <div class="hero-rating-line">
                <span>${escapeHtml(hero.category)}</span>
                <span class="dot">&bull;</span>
                <span>${escapeHtml(hero.highlightTag || hero.bestFor || "")}</span>
              </div>
              <p class="hero-description">${escapeHtml(hero.shortIntro)}</p>
              <div class="hero-actions">
                <a href="${reviewUrl(hero)}" class="btn btn-primary">
                  Read Full Review
                  ${window.icon("arrowRight", "icon-sm")}
                </a>
                <a href="${escapeHtml(hero.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-outline">
                  ${window.icon("shoppingBag", "icon-sm")}
                  Check Price on Amazon
                </a>
              </div>
            </div>
            <a href="${reviewUrl(hero)}" class="hero-media" aria-label="Read review of ${escapeHtml(hero.name)}">
              <img src="${escapeHtml(assetUrl(hero.image))}" alt="${escapeHtml(hero.imageAlt || hero.name)}" />
            </a>
          </div>
        `;
      }
    }

    if (visualCatMount) {
      const nonEmptyCategories = getNonEmptyCategories();
      visualCatMount.innerHTML = nonEmptyCategories.map((cat) => renderVisualCategoryCard(cat)).join("");
    }

    if (featuredMount) {
      const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
      featuredMount.innerHTML = featured.map((p) => renderProductCard(p, { showHighlights: true })).join("");
    }

    if (latestMount) {
      const latest = PRODUCTS.filter((p) => p.latest).slice(0, 4);
      latestMount.innerHTML = latest.map((p) => renderProductCard(p, { showHighlights: false })).join("");
    }

    if (comparisonMount) {
      comparisonMount.innerHTML = COMPARISON_ROWS.map((row) => {
        const product = PRODUCTS.find((p) => p.slug === row.productSlug);
        if (!product) return "";
        return `
          <tr>
            <td>
              <a href="${reviewUrl(product)}" class="comparison-product-name">${escapeHtml(row.shortName)}</a>
            </td>
            <td>${escapeHtml(row.category)}</td>
            <td>${escapeHtml(row.keyBenefit)}</td>
            <td>${escapeHtml(row.bestFor)}</td>
            <td>
              <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-primary btn-sm">
                View on Amazon
                ${window.icon("externalLink", "icon-sm")}
              </a>
            </td>
          </tr>
        `;
      }).join("");
    }

    if (picksMount) {
      picksMount.innerHTML = EDITORS_PICKS.map(
        (pick) => `
        <a href="${reviewUrl(pick.slug)}" class="pick-item">
          <div class="pick-kicker">${escapeHtml(pick.kicker)}</div>
          <div class="pick-title">${escapeHtml(pick.title)}</div>
          <div class="pick-subtitle">${escapeHtml(pick.subtitle)}</div>
        </a>
      `
      ).join("");
    }

    // Home Hero Smart Search Bar (live dropdown + Enter/Search button results grid)
    if (heroSearchForm && heroSearchInput && homeSearchResults && homeDefaultCatalog && homeSearchSection) {
      const showHomeSearchGrid = (query, shouldScroll) => {
        const q = (query || "").trim();
        if (!q) {
          homeSearchSection.style.display = "none";
          homeSearchResults.innerHTML = "";
          if (homeSearchMeta) homeSearchMeta.textContent = "";
          homeDefaultCatalog.style.display = "";
          return;
        }

        homeDefaultCatalog.style.display = "none";
        homeSearchSection.style.display = "block";

        const matches = PRODUCTS.filter((p) => matchesSearch(p, q));
        if (homeSearchMeta) {
          homeSearchMeta.textContent = `Showing ${matches.length} ${matches.length === 1 ? "result" : "results"} for "${q}".`;
        }

        if (matches.length === 0) {
          homeSearchResults.innerHTML = renderNoProductsState(q, "home-empty-reset-btn");
          const emptyReset = document.getElementById("home-empty-reset-btn");
          if (emptyReset) {
            emptyReset.addEventListener("click", () => {
              heroSearchInput.value = "";
              showHomeSearchGrid("", false);
            });
          }
        } else {
          homeSearchResults.innerHTML = `
            <div class="products-grid products-grid-3">
              ${matches.map((p) => renderProductCard(p, { showHighlights: true })).join("")}
            </div>
          `;
        }

        if (shouldScroll && typeof homeSearchSection.scrollIntoView === "function") {
          homeSearchSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };

      attachLiveSearchDropdown(heroSearchForm, heroSearchInput, (submittedQuery) => {
        showHomeSearchGrid(submittedQuery, true);
      });

      heroSearchChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          const term = chip.getAttribute("data-query") || chip.textContent || "";
          heroSearchInput.value = term;
          showHomeSearchGrid(term, true);
        });
      });

      if (homeSearchClear) {
        homeSearchClear.addEventListener("click", () => {
          heroSearchInput.value = "";
          showHomeSearchGrid("", false);
          heroSearchInput.focus();
        });
      }
    }
  }

  /**
   * ALL REVIEWS PAGE RENDERER
   */
  function initAllReviewsPage() {
    const pillsMount = document.getElementById("reviews-category-pills");
    const gridMount = document.getElementById("reviews-grid-mount");
    const searchInput = document.getElementById("reviews-search-input");
    const searchForm = searchInput ? searchInput.closest("form") || searchInput.parentElement : null;
    const sortSelect = document.getElementById("reviews-sort-select");
    const resultsMeta = document.getElementById("reviews-results-meta");

    if (!gridMount || !pillsMount) return;

    const nonEmptyCategories = getNonEmptyCategories();
    let activeCategory = getQueryParam("category") || "all";
    if (activeCategory !== "all" && !nonEmptyCategories.some((c) => c.id === activeCategory)) {
      activeCategory = "all";
    }
    let searchQuery = getQueryParam("q") || "";
    let sortMode = "featured";

    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
    }

    function renderPills() {
      const items = [
        { id: "all", label: `All (${PRODUCTS.length})` },
        ...nonEmptyCategories.map((c) => ({
          id: c.id,
          label: `${c.shortName} (${getCategoryCount(c.id)})`
        }))
      ];

      pillsMount.innerHTML = items
        .map(
          (item) => `
          <button type="button" class="filter-pill ${activeCategory === item.id ? "active" : ""}" data-category="${escapeHtml(item.id)}">
            ${escapeHtml(item.label)}
          </button>
        `
        )
        .join("");

      pillsMount.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-category") || "all";
          renderPills();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const q = searchQuery.trim();
      let filtered = PRODUCTS.filter((p) => {
        const matchesCat = activeCategory === "all" || p.categoryId === activeCategory;
        if (!matchesCat) return false;
        return matchesSearch(p, q);
      });

      filtered = filtered.slice().sort((a, b) => {
        if (sortMode === "newest") return new Date(b.datePublished) - new Date(a.datePublished);
        if (sortMode === "alpha") return a.name.localeCompare(b.name);
        const aFeat = a.hero ? 2 : a.featured ? 1 : 0;
        const bFeat = b.hero ? 2 : b.featured ? 1 : 0;
        if (bFeat !== aFeat) return bFeat - aFeat;
        return new Date(b.datePublished) - new Date(a.datePublished);
      });

      if (resultsMeta) {
        const catObj = nonEmptyCategories.find((c) => c.id === activeCategory);
        const catLabel = catObj ? catObj.name : "All Categories";
        resultsMeta.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "product" : "products"} in ${catLabel}${q ? ` matching "${q}"` : ""}.`;
      }

      if (filtered.length === 0) {
        gridMount.className = "";
        gridMount.innerHTML = renderNoProductsState(q, "reset-filters-btn");
        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCategory = "all";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            renderPills();
            renderGrid();
          });
        }
        return;
      }

      gridMount.className = "products-grid products-grid-3";
      gridMount.innerHTML = filtered.map((p) => renderProductCard(p, { showHighlights: true })).join("");
    }

    if (searchInput) {
      attachLiveSearchDropdown(searchForm, searchInput, (submittedQuery) => {
        searchQuery = submittedQuery;
        renderGrid();
      });
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        sortMode = sortSelect.value;
        renderGrid();
      });
    }

    renderPills();
    renderGrid();
  }

  /**
   * CATEGORIES OVERVIEW PAGE RENDERER
   */
  function initCategoriesPage() {
    const jumpMount = document.getElementById("category-jump-nav");
    const sectionsMount = document.getElementById("categories-sections-mount");
    if (!sectionsMount) return;

    const nonEmptyCategories = getNonEmptyCategories();

    if (jumpMount) {
      jumpMount.innerHTML = nonEmptyCategories
        .map(
          (cat) => `
        <a href="${categoryUrl(cat.id)}" class="filter-pill">
          ${escapeHtml(cat.name)} (${getCategoryCount(cat.id)})
        </a>
      `
        )
        .join("");
    }

    sectionsMount.innerHTML = nonEmptyCategories
      .map((cat) => {
        const catProducts = PRODUCTS.filter((p) => p.categoryId === cat.id);
        return `
        <section id="${escapeHtml(cat.id)}" class="category-section">
          <div class="category-section-head">
            <div class="category-section-title-wrap">
              <div class="category-section-icon">
                ${window.icon(cat.icon, "icon-lg")}
              </div>
              <div>
                <h2 class="section-title">${escapeHtml(cat.name)}</h2>
                <p class="section-subtitle">${escapeHtml(cat.description)}</p>
              </div>
            </div>
            <a href="${categoryUrl(cat.id)}" class="section-link">
              Open ${escapeHtml(cat.name)} Page
              ${window.icon("arrowRight", "icon-sm")}
            </a>
          </div>
          <div class="products-grid products-grid-3">
            ${catProducts.map((p) => renderProductCard(p, { showHighlights: true })).join("")}
          </div>
        </section>
      `;
      })
      .join("");
  }

  /**
   * DEDICATED SINGLE CATEGORY PAGE RENDERER (`categories/*.html`)
   */
  function initSingleCategoryPage() {
    const mount = document.getElementById("single-category-mount");
    const catId = document.body.getAttribute("data-category-id") || "";
    if (!mount || !catId) return;

    const cat = CATEGORIES.find((c) => c.id === catId);
    const catProducts = PRODUCTS.filter((p) => p.categoryId === catId);
    if (!cat || catProducts.length === 0) return;

    const otherCats = getNonEmptyCategories().filter((c) => c.id !== catId);

    mount.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb" style="padding-top: 0;">
            <a href="${pageUrl("index.html")}">Home</a>
            ${window.icon("chevronRight", "icon-sm")}
            <a href="${pageUrl("categories.html")}">Categories</a>
            ${window.icon("chevronRight", "icon-sm")}
            <span aria-current="page">${escapeHtml(cat.name)}</span>
          </nav>
          <span class="eyebrow">Category Department</span>
          <h1 class="page-hero-title">${escapeHtml(cat.name)}</h1>
          <p class="page-hero-desc">${escapeHtml(cat.description)}</p>
          <nav class="category-jump-nav" aria-label="Other categories">
            ${otherCats
              .map(
                (c) => `
              <a href="${categoryUrl(c.id)}" class="filter-pill">
                ${escapeHtml(c.name)} (${getCategoryCount(c.id)})
              </a>
            `
              )
              .join("")}
          </nav>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <p class="results-meta">Showing ${catProducts.length} ${catProducts.length === 1 ? "product" : "products"} in ${escapeHtml(cat.name)}.</p>
          <div class="products-grid products-grid-3">
            ${catProducts.map((p) => renderProductCard(p, { showHighlights: true })).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * PRODUCT PAGE SECTION BUILDERS (5 distinct layout variations)
   */
  function buildHeroBlock(product, variant) {
    const ctaHtml = `
      <div class="review-cta-block">
        <div>
          <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-amazon-prominent">
            ${window.icon("shoppingBag", "icon")}
            Check Price on Amazon
            ${window.icon("externalLink", "icon-sm")}
          </a>
        </div>
        <p class="review-cta-note">
          ${window.icon("info", "icon-sm")}
          <span>${escapeHtml(SITE.affiliateTagNote || "")}</span>
        </p>
      </div>
    `;

    const badgesHtml = `
      <div class="review-meta-badges">
        <a href="${categoryUrl(product.categoryId)}" class="review-category-badge">${escapeHtml(product.category)}</a>
        ${product.highlightTag ? `<span class="review-score-badge">${escapeHtml(product.highlightTag)}</span>` : ""}
      </div>
    `;

    const verdictBoxHtml = `
      <div class="review-verdict-box">
        <div class="review-verdict-label">Editorial Summary</div>
        <div class="review-verdict-text">${escapeHtml(product.verdict)}</div>
      </div>
    `;

    if (variant === "feature-spotlight") {
      return `
        <section class="review-hero review-hero--spotlight fade-in">
          <div class="review-spotlight-header">
            ${badgesHtml}
            <h1 class="review-title">${escapeHtml(product.name)}</h1>
            <p class="review-intro" style="margin-bottom: 0;">${escapeHtml(product.shortIntro)}</p>
          </div>
          <div class="review-spotlight-grid">
            <div class="review-image-frame">
              <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" />
            </div>
            <div>
              ${verdictBoxHtml}
              ${ctaHtml}
            </div>
          </div>
        </section>
      `;
    }

    const extraClass =
      variant === "specs-audience-first" || variant === "benefits-first" ? "review-hero--reversed" : "";
    return `
      <section class="review-hero ${extraClass} fade-in">
        <div class="review-image-frame">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" />
        </div>
        <div>
          ${badgesHtml}
          <h1 class="review-title">${escapeHtml(product.name)}</h1>
          <p class="review-intro">${escapeHtml(product.shortIntro)}</p>
          ${verdictBoxHtml}
          ${ctaHtml}
        </div>
      </section>
    `;
  }

  function buildDescriptionCard(product) {
    return `
      <section class="review-section-card">
        <h2>Full Product Description</h2>
        <div class="review-prose">
          ${(product.detailedDescription || []).map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
        </div>
      </section>
    `;
  }

  function buildFeaturesCard(product) {
    return `
      <section class="review-section-card">
        <h2>Key Features</h2>
        <ul class="editorial-list">
          ${(product.keyFeatures || [])
            .map(
              (feat) => `
            <li>
              ${window.icon("sliders", "icon list-icon")}
              <span>${escapeHtml(feat)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function buildBenefitsCard(product) {
    return `
      <section class="review-section-card">
        <h2>Benefits</h2>
        <ul class="editorial-list">
          ${(product.mainBenefits || [])
            .map(
              (benefit) => `
            <li>
              ${window.icon("shieldCheck", "icon list-icon")}
              <span>${escapeHtml(benefit)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </section>
    `;
  }

  function buildProsConsCard(product) {
    return `
      <section class="review-section-card">
        <h2>Pros and Cons</h2>
        <div class="pros-cons-grid">
          <div class="pros-box">
            <h3>${window.icon("plusCircle", "icon")} Pros</h3>
            <ul class="editorial-list">
              ${(product.pros || [])
                .map(
                  (pro) => `
                <li>
                  ${window.icon("check", "icon-sm list-icon")}
                  <span>${escapeHtml(pro)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="cons-box">
            <h3>${window.icon("minusCircle", "icon")} Cons</h3>
            <ul class="editorial-list">
              ${(product.cons || [])
                .map(
                  (con) => `
                <li>
                  ${window.icon("x", "icon-sm list-icon")}
                  <span>${escapeHtml(con)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  function buildSpecsCard(product) {
    return `
      <section class="review-section-card">
        <h2>Specifications</h2>
        <table class="specs-table">
          <tbody>
            ${(product.specifications || [])
              .map(
                (spec) => `
              <tr>
                <th scope="row">${escapeHtml(spec.label)}</th>
                <td>${escapeHtml(spec.value)}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>
    `;
  }

  function buildAudienceInlineCards(product) {
    return `
      <section class="quick-fit-grid" aria-label="Who should consider and buying considerations">
        <div class="quick-fit-card">
          <h2>${window.icon("users", "icon")} Who Should Consider It</h2>
          <p>${escapeHtml(product.whoShouldConsider)}</p>
        </div>
        <div class="quick-fit-card">
          <h2>${window.icon("compass", "icon")} Buying Considerations</h2>
          <p>${escapeHtml(product.buyingConsiderations)}</p>
        </div>
      </section>
    `;
  }

  function buildSidebarCards(product, includeAudienceCards) {
    return `
      <aside class="review-sidebar">
        ${
          includeAudienceCards
            ? `
          <div class="sidebar-card">
            <h3>${window.icon("users", "icon")} Who Should Consider It</h3>
            <p>${escapeHtml(product.whoShouldConsider)}</p>
          </div>
          <div class="sidebar-card">
            <h3>${window.icon("compass", "icon")} Buying Considerations</h3>
            <p>${escapeHtml(product.buyingConsiderations)}</p>
          </div>
        `
            : ""
        }
        <div class="sidebar-card" style="background-color: var(--bg-warm);">
          <h3>View Product on Amazon</h3>
          <p style="margin-bottom: 16px;">Open the Amazon product page in a new tab to check current availability and details.</p>
          <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-primary" style="width: 100%;">
            Check Price on Amazon
            ${window.icon("externalLink", "icon-sm")}
          </a>
        </div>
        <div class="disclosure-box">
          <strong>${window.icon("info", "icon-sm")} Affiliate Disclosure</strong>
          <p>${escapeHtml(SITE.disclosureFull || "")}</p>
        </div>
      </aside>
    `;
  }

  function getRelatedProducts(product) {
    const sameCat = PRODUCTS.filter((p) => p.slug !== product.slug && p.categoryId === product.categoryId);
    const otherCat = PRODUCTS.filter((p) => p.slug !== product.slug && p.categoryId !== product.categoryId);
    return [...sameCat, ...otherCat].slice(0, 3);
  }

  /**
   * INDIVIDUAL PRODUCT REVIEW PAGE RENDERER
   */
  function initReviewPage() {
    const mount = document.getElementById("review-page-mount");
    if (!mount) return;

    const attrSlug = document.body.getAttribute("data-product-slug") || "";
    const slug = attrSlug || getQueryParam("slug");
    const product = slug
      ? PRODUCTS.find((p) => p.slug === slug)
      : PRODUCTS.find((p) => p.hero) || PRODUCTS[0];

    if (!product) {
      document.title = `Review Not Found — ${SITE.brandName || "The Curated Report"}`;
      mount.innerHTML = `
        <div class="container section">
          <div class="empty-state">
            <h1>Product review not found</h1>
            <p>The product review you requested does not exist or may have moved.</p>
            <a href="${pageUrl("reviews.html")}" class="btn btn-primary">Browse All Product Reviews</a>
          </div>
        </div>
      `;
      return;
    }

    if (!attrSlug) {
      document.title = `${product.name} Review — The Curated Report`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", product.shortIntro);
    }

    const variant = product.layoutVariant || "classic-editorial";
    const related = getRelatedProducts(product);

    let mainBodyHtml = "";

    if (variant === "specs-audience-first") {
      mainBodyHtml = `
        ${buildAudienceInlineCards(product)}
        <div class="review-layout">
          <article class="review-article">
            ${buildSpecsCard(product)}
            ${buildProsConsCard(product)}
            ${buildDescriptionCard(product)}
            ${buildFeaturesCard(product)}
            ${buildBenefitsCard(product)}
          </article>
          ${buildSidebarCards(product, false)}
        </div>
      `;
    } else if (variant === "feature-spotlight") {
      mainBodyHtml = `
        <div class="two-col-cards">
          ${buildFeaturesCard(product)}
          ${buildBenefitsCard(product)}
        </div>
        <div class="review-layout">
          <article class="review-article">
            ${buildDescriptionCard(product)}
            ${buildSpecsCard(product)}
            ${buildProsConsCard(product)}
          </article>
          ${buildSidebarCards(product, true)}
        </div>
      `;
    } else if (variant === "tradeoffs-first") {
      mainBodyHtml = `
        <div class="review-layout">
          <article class="review-article">
            ${buildProsConsCard(product)}
            ${buildDescriptionCard(product)}
            ${buildFeaturesCard(product)}
            ${buildBenefitsCard(product)}
            ${buildSpecsCard(product)}
          </article>
          ${buildSidebarCards(product, true)}
        </div>
      `;
    } else if (variant === "benefits-first") {
      mainBodyHtml = `
        <div class="review-layout">
          <article class="review-article">
            ${buildBenefitsCard(product)}
            ${buildSpecsCard(product)}
            ${buildDescriptionCard(product)}
            ${buildFeaturesCard(product)}
            ${buildProsConsCard(product)}
          </article>
          ${buildSidebarCards(product, true)}
        </div>
      `;
    } else {
      mainBodyHtml = `
        <div class="review-layout">
          <article class="review-article">
            ${buildDescriptionCard(product)}
            ${buildFeaturesCard(product)}
            ${buildBenefitsCard(product)}
            ${buildProsConsCard(product)}
            ${buildSpecsCard(product)}
          </article>
          ${buildSidebarCards(product, true)}
        </div>
      `;
    }

    mount.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="${pageUrl("index.html")}">Home</a>
          ${window.icon("chevronRight", "icon-sm")}
          <a href="${pageUrl("categories.html")}">Categories</a>
          ${window.icon("chevronRight", "icon-sm")}
          <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
          ${window.icon("chevronRight", "icon-sm")}
          <span aria-current="page">${escapeHtml(product.name)}</span>
        </nav>

        <p class="review-associate-notice" role="note">${escapeHtml(SITE.amazonDisclosureLine || "As an Amazon Associate I earn from qualifying purchases.")}</p>

        ${buildHeroBlock(product, variant)}

        ${mainBodyHtml}

        <section class="section" style="padding-top: 12px;" aria-labelledby="matching-products-heading">
          <div class="section-header">
            <div>
              <h2 id="matching-products-heading" class="section-title">Matching Products / You May Also Like</h2>
              <p class="section-subtitle">Related selections from ${escapeHtml(product.category)} and matching seasonal collections.</p>
            </div>
            <a href="${categoryUrl(product.categoryId)}" class="section-link">
              View ${escapeHtml(product.category)}
              ${window.icon("arrowRight", "icon-sm")}
            </a>
          </div>
          <div class="products-grid products-grid-3">
            ${related.map((p) => renderRelatedCard(p)).join("")}
          </div>
        </section>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSharedUI();
    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "reviews") initAllReviewsPage();
    if (page === "categories") initCategoriesPage();
    if (page === "category-single") initSingleCategoryPage();
    if (page === "review" || page === "product-review") initReviewPage();
  });
})();
