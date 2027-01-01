const SUPERPROFILE_CHECKOUT_URL =
  document.querySelector(".checkout-link")?.getAttribute("href") || "";

const englishText = {
  navInside: "What's inside",
  navPreview: "Preview",
  navBuy: "Get the ebook",
  heroEyebrow: "2027 BUSINESS GUIDE",
  heroTitle: "The Roadmap to Becoming a Crorepati in 2027",
  heroSubtitle:
    "25 business ideas for India, sales and expense examples, and a 30-day launch plan to help you get started—all in one Hindi ebook.",
  heroCta: "Get the ebook · ₹149",
  heroSecondary: "Explore what's inside",
  heroStat1: "25 business ideas",
  heroStat1Note: "For the Indian market",
  heroStat2: "30-day plan",
  heroStat2Note: "To get started",
  heroStat3: "12-month roadmap",
  heroStat3Note: "A longer-term direction",
  heroNoteTitle: "A practical business guide",
  heroNoteSubtitle: "Ideas · Plan · Roadmap",
  painEyebrow: "It's normal to feel unsure at the start",
  painTitle1: "Have an idea, but",
  painTitle2: "not sure what to do next?",
  painCard1Title: "Which business should I choose?",
  painCard1Body:
    "With many options, it can be hard to find a starting point that suits your budget and interests.",
  painCard2Title: "How do I get started?",
  painCard2Body:
    "Starting without a clear order can make it easy to miss important steps and use time poorly.",
  painCard3Title: "How do I track sales and costs?",
  painCard3Body:
    "Examples of pricing, expenses, and profit can help you understand how to plan.",
  solutionEyebrow: "A starting framework in one place",
  solutionTitle1: "Turn your ideas",
  solutionTitle2: "into a clear direction.",
  solutionBody:
    "This Hindi guide organizes information from choosing a business idea to planning your first steps. Adapt it to your circumstances, budget, and market.",
  insideEyebrow: "What's in the ebook?",
  insideTitle1: "Useful information",
  insideTitle2: "to start a business.",
  insideIntro: "A look at the topics and examples featured in the guide.",
  insideCard1Title: "25 business ideas",
  insideCard1Body: "A list of practical options for India.",
  insideCard2Title: "Sales and expense examples",
  insideCard2Body: "Examples to help explain revenue, costs, and profit.",
  insideCard3Title: "30-day launch plan",
  insideCard3Body: "A plan to put your first steps in order.",
  insideCard4Title: "12-month roadmap",
  insideCard4Body: "A direction for tracking sales and profit.",
  insideCard5Title: "Avoid common mistakes",
  insideCard5Body: "A summary of things to watch for when starting out.",
  insideCard6Title: "New business opportunities",
  insideCard6Body:
    "Topics include local marketing, AI, tiffin services, online stores, and digital products.",
  previewEyebrow: "A look at the posters and ebook",
  previewTitle1: "See the guide's style",
  previewTitle2: "and the topics it covers.",
  previewBody:
    "View the promotional artwork and key information about the ebook.",
  previewLink: "See the offer",
  offerEyebrow: "Hindi digital ebook",
  offerTitle1: "Keep a guide handy",
  offerTitle2: "as you get started.",
  offerProduct: '"The Roadmap to Becoming a Crorepati in 2027" · By Dilkhush Kumar',
  offerFeature1: "Business ideas for readers in India",
  offerFeature2: "A 30-day launch plan and a 12-month roadmap",
  offerFeature3: "Digital ebook · Access after purchase",
  priceLabel: "Offer shown on the poster",
  priceNote: "One-time payment · Digital ebook",
  offerCta: "Get the ebook",
  checkoutNote: "See payment and delivery details at checkout.",
  disclaimer:
    "This is educational information; no income, profit, or crorepati outcome is guaranteed. Results depend on your skills, market, investment, and execution. Confirm the final price at checkout.",
  proofEyebrow: "About the guide",
  proofTitle1: "Dilkhush Kumar's",
  proofTitle2: "Hindi business guide.",
  proofLead: "Clear information, honest expectations",
  proofBody:
    "No customer reviews have been added to this page. Guide topics and offer details are based on the posters and information shown above.",
  proofStampHindi: "Hindi",
  proofStampDigital: "Digital",
  proofStampEbook: "Ebook",
  faqEyebrow: "Frequently asked questions",
  faqTitle: "Before you buy.",
  faqQ1: "Who is this ebook for?",
  faqA1:
    "For people looking for Hindi information about business ideas, first steps, and planning in India.",
  faqQ2: "What's included in the ebook?",
  faqA2:
    "According to the poster, it includes 25 business ideas, sales and expense examples, a 30-day launch plan, a 12-month roadmap, and tips for avoiding common mistakes.",
  faqQ3: "How will I receive the ebook?",
  faqA3:
    "After purchase, follow the delivery and access instructions shown at Superprofile checkout.",
  faqQ4: "What is the offer price?",
  faqA4:
    "The poster shows an offer price of ₹149 and an original price of ₹199. Confirm the final price at checkout before paying.",
  faqQ5: "Does the ebook guarantee income?",
  faqA5:
    "No. This guide is intended to help with information and planning; no income or business result is guaranteed.",
  finalEyebrow: "Start planning your business",
  finalTitle1: "Move beyond an idea",
  finalTitle2: "toward a clear plan.",
  finalBody: "2027 Hindi business guide · Poster offer ₹149",
  finalCta: "View and get the ebook",
  footerCopyright: "JMC Digital · 2027 Business Guide",
  backToTop: "Back to top",
  mobileLabel: "Hindi digital ebook",
  mobileCta: "Buy now",
};

const checkoutLinks = document.querySelectorAll(".checkout-link");
checkoutLinks.forEach((link) => {
  if (SUPERPROFILE_CHECKOUT_URL.trim()) {
    link.href = SUPERPROFILE_CHECKOUT_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#offer";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector("#offer")?.scrollIntoView({ behavior: "smooth" });
      const note = document.querySelector(".checkout-note");
      if (note) note.textContent = "Opening secure checkout...";
    });
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const languageToggle = document.querySelector("#language-toggle");
const translatableElements = document.querySelectorAll("[data-i18n]");
const defaultText = new Map(
  [...translatableElements].map((element) => [element, element.textContent]),
);
const labeledElements = document.querySelectorAll("[data-en-label]");
const defaultLabels = new Map(
  [...labeledElements].map((element) => [
    element,
    element.getAttribute("aria-label"),
  ]),
);
const altElements = document.querySelectorAll("[data-en-alt]");
const defaultAltText = new Map(
  [...altElements].map((element) => [element, element.alt]),
);
const description = document.querySelector('meta[name="description"]');
const defaultTitle = document.title;
const defaultDescription = description.content;
let currentLanguage = "hi";

function setLanguage(language) {
  const isEnglish = language === "en";

  translatableElements.forEach((element) => {
    const text = isEnglish
      ? englishText[element.dataset.i18n]
      : defaultText.get(element);
    if (text === undefined) {
      throw new Error(`Missing translation: ${element.dataset.i18n}`);
    }
    element.textContent = text;
  });

  document.documentElement.lang = language;
  document.title = isEnglish
    ? "The Roadmap to Becoming a Crorepati in 2027 | JMC Digital"
    : defaultTitle;
  description.content = isEnglish
    ? "A Hindi business guide by Dilkhush Kumar featuring 25 business ideas, a 30-day launch plan, and a 12-month roadmap."
    : defaultDescription;

  labeledElements.forEach((element) => {
    element.setAttribute(
      "aria-label",
      isEnglish
        ? element.dataset.enLabel
        : defaultLabels.get(element),
    );
  });
  altElements.forEach((element) => {
    element.alt = isEnglish ? element.dataset.enAlt : defaultAltText.get(element);
  });

  languageToggle.firstChild.nodeValue = isEnglish ? "हिन्दी " : "English ";
  languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "भाषा हिन्दी में बदलें" : "Switch language to English",
  );
  languageToggle.setAttribute("aria-pressed", String(isEnglish));
}

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "hi" ? "en" : "hi";
  setLanguage(currentLanguage);
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
