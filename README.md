# Yulia Dashchuk — Personal Portfolio

A responsive, multi-page personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Designed with zero external build dependencies, the site showcases software engineering and data science projects—dynamically synchronized with the GitHub REST API—alongside photography, visual art, events, and creative writing.

---

## Overview

This repository hosts the source code for my personal portfolio. The project focuses on clean frontend architecture, fast load times, and maintainable vanilla code without frameworks or bundlers:

- **Dynamic Project Showcase:** Automatically fetches, paginates, caches, and categorizes public repositories from GitHub into *University Projects*, *Personal Projects*, and *Released Apps*.
- **Responsive Multi-Page Layout:** Custom CSS Grid and Flexbox layouts with CSS design tokens for consistent typography, spacing, and color theming across desktop and mobile viewports.
- **Interactive UI & Media Galleries:** Category-based filtering for artworks, magazine-style photography grids, scroll-triggered reveal animations, and an integrated contact/booking form.

---

## Key Technical Highlights

- **GitHub REST API Integration & Client-Side Caching (`js/main.js`):**
  - Paginates through all public repositories (`per_page=100`) via `fetchAllGithubRepos()`.
  - Caches API responses in `sessionStorage` with a 1-hour TTL to reduce redundant network requests and improve page-to-page navigation speed.
  - Dynamically renders project cards with language color badges, star counts, course tags for academic projects, and direct repository links.
- **Performance and Progressive Enhancement:**
  - Uses `IntersectionObserver` for lightweight scroll-reveal animations (`.fade-in`).
  - Uses the CSS Font Loading API (`document.fonts.load`) with a timeout fallback to prevent flash of unstyled text (FOUT) on display script fonts.
  - Applies native `loading="lazy"` across media galleries.
  - Automated age and copyright year updates, plus a date-aware birthday banner and modal.

---

## Site Structure

| Page | Description |
| :--- | :--- |
| [`index.html`](index.html) | Landing page with hero bio, featured GitHub projects (`FarFromHome`, `SecureNotes`, `Clock`), and section previews. |
| [`about.html`](about.html) | Academic background (B.Sc. in Computer Science, M.Sc. in Data Science & Machine Learning), Erasmus experience, technical/soft skills, and languages. |
| [`progetti.html`](progetti.html) | Full dynamic repository catalog split into *University Projects*, *Personal Projects*, and *Released Apps* (`Clock`, `Insieme`, `AvanziZero`). |
| [`fotografia.html`](fotografia.html) | Magazine-style highlights and travel photography organized by country. |
| [`eventi.html`](eventi.html) | Event photography portfolio (graduations, special events, parties) with a Formspree inquiry form. |
| [`arte.html`](arte.html) | Filterable artwork gallery (*Disegno*, *Pittura*, *Bianco e Nero*, *Mixed media*). |
| [`scrittura.html`](scrittura.html) | Creative writing works and literary competition awards, linking to [`scrittura-osservatrice.html`](scrittura-osservatrice.html) and [`scrittura-ricordi.html`](scrittura-ricordi.html). |

---

## Tech Stack

- **Markup and Styling:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, Keyframe Animations)
- **Scripting:** Vanilla JavaScript (ES6+, Fetch API, `IntersectionObserver`, Web Storage API)
- **External Services & Libraries (CDN):**
  - [GitHub REST API](https://docs.github.com/en/rest) — live repository metadata
  - [Formspree](https://formspree.io/) — static form submission handling
  - [Google Fonts](https://fonts.google.com/) (`Inter`, `Playfair Display`, `Sacramento`)
  - [Font Awesome 6](https://fontawesome.com/) & [flag-icons](https://flagicons.lipis.dev/)

---

## Contact

- **Email:** [yuliadashchuk26@gmail.com](mailto:yuliadashchuk26@gmail.com)
- **GitHub:** [github.com/YuliaD2609](https://github.com/YuliaD2609)
- **LinkedIn:** [linkedin.com/in/yulia-dashchuk](https://www.linkedin.com/in/yulia-dashchuk)
