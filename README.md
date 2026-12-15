# WellSellars — Lighting, Home Decor & Everyday Gift Guides

A static editorial Amazon affiliate website built strictly with **HTML5, CSS3, and Vanilla JavaScript**. Zero frameworks, zero backend, zero database, and deployable directly on **Netlify**, **Vercel**, or **GitHub Pages**.

## Project Structure

- `index.html` — Editorial Home Page (Full-width Hero Banner with background photo, light overlay, headline, description, and Smart Search Bar; Featured Products; Comparison & Buying Guides; Visual Categories Showcase; Footer)
- `products.html` — All Products catalog with category filter pills, live search suggestions, and sorting
- `categories.html` — Overview of active categories with real products
- `categories/christmas-lights.html`, `categories/christmas-decor.html`, `categories/home-kitchen.html`, `categories/home-appliances.html`, `categories/beauty-personal-care.html`, `categories/kids-gifts.html`, `categories/toys-games.html`, `categories/smart-home.html`, `categories/fashion-accessories.html`, `categories/womens-winter-clothing.html`, `categories/health-wellness.html`, `categories/cleaning-supplies.html`, `categories/everyday-essentials.html` — Dedicated category pages (pages are created only for categories containing real products)
- `products/<slug>.html` — Dedicated product detail pages (unique title, meta description, canonical URL, distinct layout order, top Amazon Associate notice, Check Price on Amazon CTA, and Matching Products / You May Also Like)
- `about.html`, `contact.html`, `privacy-policy.html`, `affiliate-disclosure.html` — Publication and policy pages linked in every footer
- `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` — Brand favicon and Apple touch icon
- `sitemap.xml` — Clean URL sitemap covering all 70 live pages
- `robots.txt` — Allows crawling and points to `https://wellsellars.vercel.app/sitemap.xml`
- `vercel.json` — Enables `cleanUrls: true` and permanent redirects from `.html` paths to clean URLs
- `assets/css/styles.css` — Mobile-first editorial design system
- `assets/js/products.js` — 50 real products and department category definitions
- `assets/js/icons.js` — Lucide-style inline SVG icon registry
- `assets/js/main.js` — Vanilla JavaScript search, live dropdown suggestions, category filtering, and page rendering
- `assets/images/` — Local hero background photo and 50 matched product images
