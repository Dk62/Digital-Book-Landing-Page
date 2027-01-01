# 2027 में करोड़पति बनने की राह

A responsive Hindi landing page for Dilkhush Kumar's 2027 business guide. It presents the guide's topics, promotional artwork, ₹149 offer, FAQs, and checkout links.

## Features

- Responsive layout with sticky navigation and a mobile purchase bar
- Hindi and English page copy with a language switch
- All four supplied promotional posters
- Scroll reveal animations and reduced-motion support
- Guide overview, sample artwork, pricing, FAQs, and purchase links
- Superprofile checkout link shared across all purchase buttons
- No build tools, frameworks, or package dependencies

## Run locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
└── assets/
    ├── 2027-business-guide.png
    ├── business-guide-offer.png
    ├── hindi-guide-promotion.png
    └── hindi-guide-banner.png
```

## Checkout

Set the Superprofile URL on the `.checkout-link` purchase buttons in `index.html`. The page script reads the first purchase button URL and applies it to the others.

## Author

**Dilkhush Kumar**
JMC Digital
