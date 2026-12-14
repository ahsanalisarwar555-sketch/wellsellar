# The Curated Report — Holiday Lighting, Christmas Decor & Gift Guides

A static editorial Amazon affiliate website built strictly with **HTML5, CSS3, and Vanilla JavaScript**. Zero frameworks, zero backend, zero database, and deployable directly on **Netlify**, **Vercel**, or **GitHub Pages**.

## Project Structure

- `index.html` — Editorial Home Page (Hero spotlight, 4 Category cards, live Vanilla JS product search by name and category, Featured Reviews, Quick Feature Comparison, Buying Guides, Coming Soon Newsletter banner, Footer)
- `reviews.html` — All Reviews page with category filter buttons, live search by name/category, and sorting
- `categories.html` — Categories overview page linking to each dedicated department
- `categories/christmas-lights.html`, `categories/christmas-decor.html`, `categories/beauty.html`, `categories/kids-gifts.html` — Dedicated category pages showing each category's products
- `reviews/<slug>.html` — Dedicated product review pages (each with unique title, meta description, canonical URL, distinct layout ordering, top Amazon Associate disclosure, Amazon CTA, and Matching Products / You May Also Like)
- `about.html`, `contact.html`, `privacy-policy.html`, `affiliate-disclosure.html` — Publication and policy pages linked in every footer
- `assets/css/styles.css` — Responsive mobile-first editorial design system
- `assets/js/products.js` — Product catalog and category definitions
- `assets/js/icons.js` — Lucide-style inline SVG icons
- `assets/js/main.js` — Vanilla JavaScript search, category filtering, and page rendering
- `assets/images/` — Local product images matched 1-to-1 to the 10 reviewed products
