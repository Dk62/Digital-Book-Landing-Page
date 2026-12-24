# Digital Marketing for Local Business

A responsive landing page for *Digital Marketing for Local Business*, a practical ebook for local business owners who want to attract and retain nearby customers.

The page presents the ebook's key topics, a video preview, sample pages, pricing, FAQs, and purchase links.

## Features

- Responsive layout for desktop and mobile devices
- Sticky navigation and mobile purchase bar
- MP4 video preview
- Scroll reveal animations
- Ebook overview, topics, preview, pricing, and FAQ sections
- Superprofile checkout integration
- Accessible semantic HTML and reduced-motion support

## Preview

Open `index.html` in a browser, or visit the deployed GitHub Pages site:

**[Digital Marketing for Local Business](https://dk62.github.io/Digital-Book-Landing-Page/)**

## Run locally

No build tools or dependencies are required.

```bash
git clone https://github.com/Dk62/Digital-Book-Landing-Page.git
cd Digital-Book-Landing-Page
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
.
├── index.html  # Page structure and content
├── style.css   # Responsive styles and animations
├── script.js   # Checkout links, year, and reveal effects
└── video.mp4   # Ebook promotional video
```

## Customize the checkout link

The purchase URL is configured in `script.js`:

```javascript
const SUPERPROFILE_CHECKOUT_URL =
  "https://superprofile.bio/vp/6b2cc9716fd3a10007ea91e3";
```

Update the value to use a different checkout provider or product page.

## Author

**Dilkhush Kumar**
JMC Digital
