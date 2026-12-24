// Replace this value with your Superprofile product checkout URL when it is ready.
const SUPERPROFILE_CHECKOUT_URL = "https://superprofile.bio/vp/6b2cc9716fd3a10007ea91e3";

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
      if (note)
        note.textContent =
          "Opening secure checkout...";
    });
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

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
