# Skibui Technologies — Official Multi-Page Frontend Website

A modern, responsive multi-page frontend website for **Skibui Technologies** (Viluppuram, Tamil Nadu) — covering IT Software Development, Student Training & Internships, IEEE Final Year Projects, and the SKIBUITRONICS Electronics Store.

## Tech Stack
- **HTML5** (6 semantic pages)
- **CSS3** (Custom properties, Flexbox, CSS Grid, Glassmorphism, Scroll Reveal & Responsive Breakpoints)
- **Vanilla JavaScript (ES6+)** (Modular scripts, client-side filtering, search, modals, form validation, toast notifications, and syllabus download)
- **Typography & Icons**: Google Fonts (`Plus Jakarta Sans`, `Inter`) & Lucide Icons + inline SVG technical illustrations

## Pages Included
- `index.html` — Home (Hero dashboard mockup, Three Core Pillars, Featured Services, Popular Courses, Featured Projects, SKIBUITRONICS highlight, Why Choose Us, Testimonials, FAQ accordion, Contact CTA)
- `services.html` — IT Services (9 services + Request a Quote modal with validation & toast)
- `training.html` — Training & Internships (11 courses, category filter tabs, Enrollment modal, client-side syllabus download)
- `projects.html` — Final Year Projects (12 projects across AI/ML, IoT/Embedded, Web/Mobile, Robotics + Project Details & Book Project Demo modals + SKIBUITRONICS banner)
- `electronics.html` — Electronics Store (14 SKIBUITRONICS components across 7 categories, real-time search, Product Detail popup & Product Enquiry modal)
- `contact.html` — Contact (Validated Enquiry Form, clickable `tel:`, `mailto:`, WhatsApp links, and stylized Viluppuram location illustration)

## Running Locally
Simply open `index.html` directly in any modern browser, or serve the folder via any static file server.


## Visual Effects Upgrade
- Portal-inspired animated hero background with a subtle technology grid and aurora glow.
- 3D-style orbiting programming/technology badges around the home-page dashboard (HTML, CSS, JavaScript, Python, Java, PHP, React, Node.js, Git and C++).
- Continuously moving code/technology ticker beneath the hero description.
- Shared scroll progress indicator, page transition, reveal-on-scroll effects, animated stat counters, and pointer-following card highlights.
- Shared motion styling and reduced-motion accessibility support across all six pages.

## Notes
This is a frontend-only project built with HTML, CSS and Vanilla JavaScript. Forms use client-side validation and simulated success messages; no form data is sent to a server.

## Motion & Visual Enhancements (v2)
Added `css/enhancements.css` + `js/enhancements.js` (loaded last on every page):
- Branded intro loader (first visit per session) and sliding-curtain page transitions
- Staggered hero entrance, animated gradient headings, dashboard graph draw-in and mouse tilt
- Interactive particle-network backgrounds on heroes and dark sections
- Animated stats band with count-up numbers (home page)
- 3D card tilt, rotating glow borders, icon bounce, ripple + magnetic buttons
- Blur-and-rise scroll reveals with grid stagger; filtered cards pop in
- Auto-hiding navbar, back-to-top button with scroll-progress ring, soft cursor glow
- Fixed hero title overflowing the viewport on desktop
- Honors `prefers-reduced-motion`

## Dark Theme (logo palette)
`css/theme-dark.css` + recoloured design tokens in `css/style.css`: yellow `#ffd23f`, orange `#ff5a1f`, hot pink `#f01080`, violet `#8a1fd6` on deep plum `#0d0816`, taken from the Skibui logo. The previous blue theme is not included in this build.

## Home page tech-logo motion
`assets/tech/*.png` (10 transparent logos), `css/home-motion.css`, `js/home-motion.js`: real logos in the hero orbit (kept upright), intro-loader logo parade, scrolling "Technologies we teach & build with" strip, rising logo field + aurora in the hero, and a scroll-linked ambient background that shifts colour per section.
