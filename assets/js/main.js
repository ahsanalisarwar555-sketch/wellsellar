/**
 * ============================================================================
 * WELLSELLARS — VANILLA JS RENDERER & SMART SEARCH
 * ============================================================================
 * Pure static client-side rendering. Zero frameworks, zero backend APIs.
 * Supports root pages, `/categories/<slug>.html`, and `/products/<slug>.html`.
 */

(function () {
  "use strict";

  const PRODUCTS = window.PRODUCTS || [];
  const CATEGORIES = window.CATEGORIES || [];
  const SITE = window.SITE_CONFIG || {};

  function getBasePath() {
    if (document.body && document.body.hasAttribute("data-base-path")) {
      return document.body.getAttribute("data-base-path") || "";
    }
    const p = window.location.pathname;
    return p.indexOf("/products/") !== -1 || p.indexOf("/categories/") !== -1 ? "../" : "";
  }

  function assetUrl(relPath) {
    return getBasePath() + relPath;
  }

  function pageUrl(relPath) {
    const clean = String(relPath || "").replace(/^\/+/, "").replace(/\.html($|[?#])/, "$1");
    if (!clean || clean === "index") return "/";
    return "/" + clean;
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

  function productUrl(productOrSlug) {
    const product =
      typeof productOrSlug === "string"
        ? PRODUCTS.find((p) => p.slug === productOrSlug)
        : productOrSlug;
    if (!product) {
      return pageUrl(`product?slug=${encodeURIComponent(String(productOrSlug))}`);
    }
    return pageUrl(`products/${encodeURIComponent(product.slug)}`);
  }

  function categoryUrl(categoryId) {
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    if (cat && cat.pagePath) {
      return pageUrl(cat.pagePath);
    }
    return pageUrl(`categories/${encodeURIComponent(categoryId)}`);
  }

  function getCategoryCount(categoryId) {
    return PRODUCTS.filter((p) => p.categoryId === categoryId).length;
  }

  /**
   * Returns ONLY categories that contain real products (Rule 4: no empty category pages/links)
   */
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
   * Strictly ONE button: "View Product" (no Amazon button, no ratings, no prices)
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
        <a href="${productUrl(product)}" class="product-card-media" aria-label="View product details for ${escapeHtml(product.name)}">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        </a>
        <div class="product-card-body">
          <div class="product-card-meta">
            <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
            <span class="product-rating-pill">Curated</span>
          </div>
          <h3 class="product-card-title">
            <a href="${productUrl(product)}">${escapeHtml(product.name)}</a>
          </h3>
          <p class="product-card-verdict">${escapeHtml(product.shortIntro)}</p>
          ${highlightsHtml}
          <div class="product-card-actions single">
            <a href="${productUrl(product)}" class="btn btn-primary btn-sm">
              View Product
              ${window.icon("arrowRight", "icon-sm")}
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
    const imgAlt = cat.imageAlt || `${cat.name} collection`;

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
            Explore ${escapeHtml(cat.shortName)}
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
        <p>${query ? `No products matched "${escapeHtml(query)}". ` : ""}Browse our active product categories below.</p>
        ${resetBtnId ? `<button type="button" id="${escapeHtml(resetBtnId)}" class="btn btn-primary">Reset Search</button>` : ""}
      </div>
      <div style="margin-bottom: 14px;">
        <h3 style="font-size: 1.35rem; margin-bottom: 14px;">Explore Popular Categories</h3>
        <div class="visual-categories-grid">
          ${nonEmptyCategories.map((c) => renderVisualCategoryCard(c)).join("")}
        </div>
      </div>
    `;
  }

  /**
   * Matching Product Card (Image, Name, Single "View Product" Button)
   */
  function renderRelatedCard(product) {
    return `
      <article class="product-card fade-in">
        <a href="${productUrl(product)}" class="product-card-media" aria-label="View product ${escapeHtml(product.name)}">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy" />
        </a>
        <div class="product-card-body">
          <div class="product-card-meta">
            <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
          </div>
          <h3 class="product-card-title">
            <a href="${productUrl(product)}">${escapeHtml(product.name)}</a>
          </h3>
          <div class="product-card-actions single" style="margin-top: auto;">
            <a href="${productUrl(product)}" class="btn btn-primary btn-sm">
              View Product
              ${window.icon("arrowRight", "icon-sm")}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Live Suggestion Dropdown Controller (Navbar Search + Hero Search)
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

    // Point 4: Quick Clear (x) button inside full-width search input wrappers
    const inputWrap = inputEl.parentElement;
    let clearBtn = null;
    const supportsClearBtn =
      inputWrap &&
      typeof inputWrap.appendChild === "function" &&
      inputWrap.classList &&
      !inputWrap.classList.contains("mobile-search");
    if (supportsClearBtn) {
      clearBtn = inputWrap.querySelector ? inputWrap.querySelector(".search-clear-btn") : null;
      if (!clearBtn) {
        clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "search-clear-btn";
        clearBtn.setAttribute("aria-label", "Clear search");
        clearBtn.innerHTML = window.icon("x", "icon-sm");
        inputWrap.appendChild(clearBtn);
      }
    }

    function syncClearBtn() {
      if (!clearBtn) return;
      const hasVal = Boolean(inputEl.value && inputEl.value.trim().length > 0);
      clearBtn.classList.toggle("visible", hasVal);
      if (inputEl.style) {
        inputEl.style.paddingRight = hasVal ? "40px" : "";
      }
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        inputEl.value = "";
        syncClearBtn();
        dropdown.innerHTML = "";
        closeDropdown();
        if (typeof onSubmitQuery === "function") {
          onSubmitQuery("");
        }
        if (typeof inputEl.focus === "function") inputEl.focus();
      });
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
          <a href="${productUrl(p)}" class="search-suggestion" role="option">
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
      syncClearBtn();
      renderDropdown(inputEl.value);
    });
    syncClearBtn();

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
      if (!dropdown.classList.contains("open") || items.length === 0) {
        if (e.key === "Enter" && typeof onSubmitQuery === "function") {
          e.preventDefault();
          closeDropdown();
          onSubmitQuery(inputEl.value.trim());
        }
        return;
      }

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
   * Shared Header, Navbar Dropdown (only real-product categories), Search & Mobile Menu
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

    // Populate navbar Categories dropdown with ONLY categories that have real products
    const nonEmptyCategories = getNonEmptyCategories();
    const navMenuMount = document.getElementById("nav-categories-menu");
    if (navMenuMount) {
      navMenuMount.innerHTML = nonEmptyCategories
        .map(
          (cat) => `
          <a href="${categoryUrl(cat.id)}">
            <span>${escapeHtml(cat.name)}</span>
            <span class="nav-mega-badge">${getCategoryCount(cat.id)}</span>
          </a>
        `
        )
        .join("");
    }

    // Point 5: Expandable Categories sub-list inside mobile drawer
    if (mobileDrawer && typeof mobileDrawer.querySelector === "function") {
      const mobileNav = mobileDrawer.querySelector("nav");
      if (mobileNav && typeof mobileNav.querySelectorAll === "function") {
        const catNavLink = Array.from(mobileNav.querySelectorAll("a")).find((a) => {
          const href = a.getAttribute("href") || "";
          return href === "/categories" || href === "categories" || href.endsWith("/categories");
        });
        if (catNavLink && !mobileNav.querySelector(".mobile-cat-toggle")) {
          const toggleBtn = document.createElement("button");
          toggleBtn.type = "button";
          toggleBtn.className = "mobile-cat-toggle";
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.innerHTML = `<span>Categories</span><svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>`;

          const sublist = document.createElement("div");
          sublist.className = "mobile-cat-sublist";
          sublist.innerHTML =
            `<a href="${pageUrl("categories")}"><span>All Active Categories</span></a>` +
            nonEmptyCategories
              .map(
                (cat) => `
                <a href="${categoryUrl(cat.id)}">
                  <span>${escapeHtml(cat.name)}</span>
                  <span class="nav-mega-badge">${getCategoryCount(cat.id)}</span>
                </a>
              `
              )
              .join("");

          toggleBtn.addEventListener("click", () => {
            const expanded = sublist.classList.toggle("open");
            toggleBtn.setAttribute("aria-expanded", String(expanded));
          });

          mobileNav.insertBefore(toggleBtn, catNavLink);
          mobileNav.insertBefore(sublist, catNavLink);
          catNavLink.remove();
        }
      }
    }

    // Navbar search forms on every page
    document.querySelectorAll(".js-header-search-form").forEach((form) => {
      const input = form.querySelector("input");
      attachLiveSearchDropdown(form, input, (query) => {
        if (!query) {
          window.location.href = pageUrl("products");
          return;
        }
        window.location.href = pageUrl(`products?q=${encodeURIComponent(query)}`);
      });
    });
  }

  /**
   * HOME PAGE RENDERER
   */
  function initHomePage() {
    const visualCatMount = document.getElementById("home-visual-categories-mount");
    const featuredMount = document.getElementById("home-featured-mount");
    const latestMount = document.getElementById("home-latest-mount");

    const heroSearchForm = document.getElementById("home-hero-search-form");
    const heroSearchInput = document.getElementById("home-hero-search-input");
    const heroSearchChips = document.querySelectorAll(".js-hero-search-chip");
    const homeSearchSection = document.getElementById("home-search-results-section");
    const homeSearchClear = document.getElementById("home-live-search-clear");
    const homeSearchMeta = document.getElementById("home-search-meta");
    const homeSearchResults = document.getElementById("home-search-results");
    const homeDefaultCatalog = document.getElementById("home-default-catalog");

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

    // Home Hero Smart Search Bar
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
          homeSearchMeta.textContent = `Showing ${matches.length} ${matches.length === 1 ? "product" : "products"} matching "${q}".`;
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
   * ALL PRODUCTS PAGE RENDERER (`products.html`)
   */
  function initAllProductsPage() {
    const pillsMount = document.getElementById("products-category-pills");
    const gridMount = document.getElementById("products-grid-mount");
    const searchInput = document.getElementById("products-search-input");
    const searchForm = searchInput ? searchInput.closest("form") || searchInput.parentElement : null;
    const sortSelect = document.getElementById("products-sort-select");
    const resultsMeta = document.getElementById("products-results-meta");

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
        const aFeat = a.featured ? 1 : 0;
        const bFeat = b.featured ? 1 : 0;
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
   * CATEGORIES OVERVIEW PAGE RENDERER (shows ONLY categories with real products)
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
        const overviewTitle =
          cat.id === "christmas-lights"
            ? "Warm Ambient & Accent Lighting"
            : cat.id === "christmas-decor"
            ? "Mantel, Tree & Room Decor"
            : cat.headline || cat.name;
        return `
        <section id="${escapeHtml(cat.id)}" class="category-section">
          <div class="category-section-head">
            <div class="category-section-title-wrap">
              <div class="category-section-icon">
                ${window.icon(cat.icon, "icon-lg")}
              </div>
              <div>
                <span class="eyebrow" style="margin-bottom: 4px;">${escapeHtml(cat.name)}</span>
                <h2 class="section-title">${escapeHtml(overviewTitle)}</h2>
                <p class="section-subtitle">${escapeHtml(cat.description)}</p>
              </div>
            </div>
            <a href="${categoryUrl(cat.id)}" class="section-link">
              Explore ${escapeHtml(cat.name)}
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
            <a href="${pageUrl("")}">Home</a>
            ${window.icon("chevronRight", "icon-sm")}
            <a href="${pageUrl("categories")}">Categories</a>
            ${window.icon("chevronRight", "icon-sm")}
            <span aria-current="page">${escapeHtml(cat.name)}</span>
          </nav>
          <span class="eyebrow">Curated Department</span>
          <h1 class="page-hero-title">${escapeHtml(cat.headline || cat.name)}</h1>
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
   * PRODUCT PAGE SECTION BUILDERS (5 distinct layout variations, strong benefit headings)
   */
  function buildHeroBlock(product, variant) {
    const ctaHtml = `
      <div class="product-detail-cta-block">
        <div>
          <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-amazon-prominent">
            ${window.icon("shoppingBag", "icon")}
            Check Price on Amazon
            ${window.icon("externalLink", "icon-sm")}
          </a>
        </div>
        <p class="product-detail-cta-note">
          ${window.icon("info", "icon-sm")}
          <span>${escapeHtml(SITE.affiliateTagNote || "")}</span>
        </p>
      </div>
    `;

    const badgesHtml = `
      <div class="product-detail-meta-badges">
        <a href="${categoryUrl(product.categoryId)}" class="product-detail-category-badge">${escapeHtml(product.category)}</a>
        ${product.highlightTag ? `<span class="product-detail-score-badge">${escapeHtml(product.highlightTag)}</span>` : ""}
      </div>
    `;

    const verdictBoxHtml = `
      <div class="product-detail-verdict-box">
        <div class="product-detail-verdict-label">Why It Stands Out</div>
        <div class="product-detail-verdict-text">${escapeHtml(product.verdict)}</div>
      </div>
    `;

    if (variant === "feature-spotlight") {
      return `
        <section class="product-detail-hero product-detail-hero--spotlight fade-in">
          <div class="product-detail-spotlight-header">
            ${badgesHtml}
            <h1 class="product-detail-title">${escapeHtml(product.name)}</h1>
            <p class="product-detail-intro">${escapeHtml(product.shortIntro)}</p>
          </div>
          <div class="product-detail-spotlight-grid">
            <div class="product-detail-image-frame" role="button" tabindex="0" aria-label="View larger image of ${escapeHtml(product.name)}">
              <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" />
            </div>
            <div>
              ${ctaHtml}
              ${verdictBoxHtml}
            </div>
          </div>
        </section>
      `;
    }

    const extraClass =
      variant === "specs-audience-first" || variant === "benefits-first" ? "product-detail-hero--reversed" : "";
    return `
      <section class="product-detail-hero ${extraClass} fade-in">
        <div class="product-detail-image-frame" role="button" tabindex="0" aria-label="View larger image of ${escapeHtml(product.name)}">
          <img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(product.imageAlt || product.name)}" />
        </div>
        <div>
          ${badgesHtml}
          <h1 class="product-detail-title">${escapeHtml(product.name)}</h1>
          <p class="product-detail-intro">${escapeHtml(product.shortIntro)}</p>
          ${ctaHtml}
          ${verdictBoxHtml}
        </div>
      </section>
    `;
  }

  function buildDescriptionCard(product) {
    return `
      <section class="product-detail-section-card">
        <h2>Why This Product Fits Your Home &amp; Routine</h2>
        <div class="product-detail-prose">
          ${(product.detailedDescription || []).map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
        </div>
      </section>
    `;
  }

  function buildFeaturesCard(product) {
    return `
      <section class="product-detail-section-card">
        <h2>Key Features at a Glance</h2>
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
      <section class="product-detail-section-card">
        <h2>Everyday Benefits You Will Notice</h2>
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
      <section class="product-detail-section-card">
        <h2>Strengths &amp; Practical Trade-Offs</h2>
        <div class="pros-cons-grid">
          <div class="pros-box">
            <h3>${window.icon("plusCircle", "icon")} Highlights</h3>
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
            <h3>${window.icon("minusCircle", "icon")} Things to Keep in Mind</h3>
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
      <section class="product-detail-section-card">
        <h2>Technical Specifications &amp; Dimensions</h2>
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
          <h2>${window.icon("users", "icon")} Who This Product Suits Best</h2>
          <p>${escapeHtml(product.whoShouldConsider)}</p>
        </div>
        <div class="quick-fit-card">
          <h2>${window.icon("compass", "icon")} Smart Checks Before You Order</h2>
          <p>${escapeHtml(product.buyingConsiderations)}</p>
        </div>
      </section>
    `;
  }

  function buildSidebarCards(product, includeAudienceCards) {
    return `
      <aside class="product-detail-sidebar">
        ${
          includeAudienceCards
            ? `
          <div class="sidebar-card">
            <h3>${window.icon("users", "icon")} Who This Product Suits Best</h3>
            <p>${escapeHtml(product.whoShouldConsider)}</p>
          </div>
          <div class="sidebar-card">
            <h3>${window.icon("compass", "icon")} Smart Checks Before You Order</h3>
            <p>${escapeHtml(product.buyingConsiderations)}</p>
          </div>
        `
            : ""
        }
        <div class="sidebar-card" style="background-color: var(--bg-warm);">
          <h3>See Full Details on Amazon</h3>
          <p style="margin-bottom: 16px;">Open the Amazon product listing in a new tab to check current availability and delivery options.</p>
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
   * INDIVIDUAL PRODUCT PAGE RENDERER
   */
  function initProductDetailPage() {
    const mount = document.getElementById("product-page-mount");
    if (!mount) return;

    const attrSlug = document.body.getAttribute("data-product-slug") || "";
    const slug = attrSlug || getQueryParam("slug");
    const product = slug
      ? PRODUCTS.find((p) => p.slug === slug)
      : PRODUCTS[0];

    if (!product) {
      document.title = `Product Not Found — ${SITE.brandName || "WellSellars"}`;
      mount.innerHTML = `
        <div class="container section">
          <div class="empty-state">
            <h1>Product not found</h1>
            <p>The product page you requested does not exist or may have moved.</p>
            <a href="${pageUrl("products")}" class="btn btn-primary">Browse All Products</a>
          </div>
        </div>
      `;
      return;
    }

    if (!attrSlug) {
      document.title = `${product.name} — Features, Specs & Buying Guide | WellSellars`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", product.shortIntro);
    }

    const variant = product.layoutVariant || "classic-editorial";
    const related = getRelatedProducts(product);

    let mainBodyHtml = "";

    if (variant === "specs-audience-first") {
      mainBodyHtml = `
        ${buildAudienceInlineCards(product)}
        <div class="product-detail-layout">
          <article class="product-detail-article">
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
        <div class="product-detail-layout">
          <article class="product-detail-article">
            ${buildDescriptionCard(product)}
            ${buildSpecsCard(product)}
            ${buildProsConsCard(product)}
          </article>
          ${buildSidebarCards(product, true)}
        </div>
      `;
    } else if (variant === "tradeoffs-first") {
      mainBodyHtml = `
        <div class="product-detail-layout">
          <article class="product-detail-article">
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
        <div class="product-detail-layout">
          <article class="product-detail-article">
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
        <div class="product-detail-layout">
          <article class="product-detail-article">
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
          <a href="${pageUrl("")}">Home</a>
          ${window.icon("chevronRight", "icon-sm")}
          <a href="${pageUrl("categories")}">Categories</a>
          ${window.icon("chevronRight", "icon-sm")}
          <a href="${categoryUrl(product.categoryId)}">${escapeHtml(product.category)}</a>
          ${window.icon("chevronRight", "icon-sm")}
          <span aria-current="page">${escapeHtml(product.name)}</span>
        </nav>

        <p class="product-detail-associate-notice" role="note">${escapeHtml(SITE.amazonDisclosureLine || "As an Amazon Associate I earn from qualifying purchases.")}</p>

        ${buildHeroBlock(product, variant)}

        ${mainBodyHtml}

        <section class="section" style="padding-top: 12px;" aria-labelledby="matching-products-heading">
          <div class="section-header">
            <div>
              <h2 id="matching-products-heading" class="section-title">Matching Products / You May Also Like</h2>
              <p class="section-subtitle">Explore complementary picks from ${escapeHtml(product.category)} and matching home collections.</p>
            </div>
            <a href="${categoryUrl(product.categoryId)}" class="section-link">
              Browse ${escapeHtml(product.category)}
              ${window.icon("arrowRight", "icon-sm")}
            </a>
          </div>
          <div class="products-grid products-grid-3">
            ${related.map((p) => renderRelatedCard(p)).join("")}
          </div>
        </section>
      </div>
    `;

    // Point 7: Sticky Mobile Bottom Amazon Bar (shown on scroll below hero CTA)
    if (document.body && typeof document.body.appendChild === "function" && !document.querySelector(".mobile-sticky-cta")) {
      document.body.classList.add("has-sticky-cta");
      const stickyBar = document.createElement("div");
      stickyBar.className = "mobile-sticky-cta";
      stickyBar.setAttribute("role", "region");
      stickyBar.setAttribute("aria-label", "Quick Amazon link");
      stickyBar.innerHTML = `
        <span class="mobile-sticky-cta-title">${escapeHtml(product.name)}</span>
        <a href="${escapeHtml(product.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener" class="btn btn-primary btn-sm">
          Check Price on Amazon
          ${window.icon("externalLink", "icon-sm")}
        </a>
      `;
      document.body.appendChild(stickyBar);

      const updateStickyVisibility = () => {
        const scrolledPastHero = (window.scrollY || window.pageYOffset || 0) > 360;
        stickyBar.classList.toggle("is-visible", scrolledPastHero);
      };
      window.addEventListener("scroll", updateStickyVisibility, { passive: true });
      updateStickyVisibility();
    }

    // Lightbox popup when clicking product image
    const imageFrame = mount.querySelector ? mount.querySelector(".product-detail-image-frame") : null;
    if (imageFrame && document.body && typeof document.body.appendChild === "function") {
      let lightbox = document.querySelector(".image-lightbox");
      if (!lightbox) {
        lightbox = document.createElement("div");
        lightbox.className = "image-lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Product image preview");
        lightbox.innerHTML = `
          <div class="image-lightbox-dialog">
            <button type="button" class="image-lightbox-close" aria-label="Close image preview">
              ${window.icon("x", "icon")}
            </button>
            <img class="image-lightbox-img" src="" alt="" />
          </div>
        `;
        document.body.appendChild(lightbox);
      }

      const lightboxImg = lightbox.querySelector ? lightbox.querySelector(".image-lightbox-img") : null;
      const closeBtn = lightbox.querySelector ? lightbox.querySelector(".image-lightbox-close") : null;

      const openLightbox = () => {
        if (lightboxImg) {
          lightboxImg.setAttribute("src", assetUrl(product.image));
          lightboxImg.setAttribute("alt", product.imageAlt || product.name);
        }
        lightbox.classList.add("open");
      };

      const closeLightbox = () => {
        lightbox.classList.remove("open");
      };

      imageFrame.addEventListener("click", openLightbox);
      imageFrame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox();
        }
      });

      if (closeBtn) {
        closeBtn.addEventListener("click", closeLightbox);
      }

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
          closeLightbox();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
          closeLightbox();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSharedUI();
    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "products") initAllProductsPage();
    if (page === "categories") initCategoriesPage();
    if (page === "category-single") initSingleCategoryPage();
    if (page === "product-detail") initProductDetailPage();
  });
})();
