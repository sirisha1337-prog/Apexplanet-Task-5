# ShopWave — E-Commerce Website
A modern, professional, fully responsive e-commerce website built with **only HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no build step.
> Submitted for **ApexPlanet Internship Task-5**.
## 📁 Project Structure
```
ecommerce/
├── index.html    # Semantic markup
├── style.css     # Design system, layout, responsive rules
├── script.js     # Products, cart (localStorage), filters, UI
└── README.md     # This file
```
## ✨ Features
- Responsive navigation bar with mobile menu
- Hero section with animated visual card
- Featured products grid (16 demo products)
- Categories section (click a card to filter)
- Search products (live, debounced)
- Filter by category & sort by price / name
- Shopping cart with **LocalStorage persistence** (full CRUD)
- Slide-in cart drawer with totals & checkout
- Dark / Light mode toggle (remembers preference)
- Contact section with client-side form validation
- Smooth scrolling, scroll-spy active nav link
- Loading animation, toast notifications, reveal-on-scroll
- Back-to-top button, footer with social links
## 🚀 Getting Started
No install required. Open `index.html` in any modern browser, or serve locally:
```bash
npx serve .
# or
python3 -m http.server 5500
```
## 🎨 Tech Highlights
- **HTML5** — semantic tags (`header`, `main`, `section`, `article`, `footer`)
- **CSS3** — CSS variables, Flexbox, Grid, Media Queries, `color-mix`, gradients
- **JavaScript ES6+** — arrow fns, destructuring, `IntersectionObserver`, `localStorage`
- Debounced search + delegated event handling
- Reduced-motion support (`prefers-reduced-motion`)
## ⚡ Performance
- Zero dependencies
- `defer` script loading
- Event delegation minimizes listeners
- `IntersectionObserver` for reveal animations
- CSS-only transitions
## 🌐 Browser Support
Tested on latest Chrome, Firefox, Edge, Safari, and Android/iOS mobile browsers.
## 📱 Breakpoints
| Device   | Width     |
|----------|-----------|
| Mobile   | ≤ 480px   |
| Tablet   | ≤ 768px   |
| Laptop   | ≤ 1024px  |
| Desktop  | > 1024px  |
## 📝 License
MIT
