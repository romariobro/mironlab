const header = document.querySelector(".site-header");
const menuToggle = header?.querySelector(".menu-toggle");
const menu = header?.querySelector(".burger-menu");
const menuBackdrop = header?.querySelector("[data-menu-close]");

function setMenuOpen(open) {
  if (!header || !menuToggle || !menu) return;
  const isEnglish = document.documentElement.lang === "en";
  header.classList.toggle("is-menu-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open
    ? (isEnglish ? "Close menu" : "Закрыть меню")
    : (isEnglish ? "Open menu" : "Открыть меню"));
  menu.setAttribute("aria-hidden", String(!open));
}

// Language and metadata are served in HTML; the switch uses real links.

menuToggle?.addEventListener("click", () => {
  setMenuOpen(!header.classList.contains("is-menu-open"));
});
menuBackdrop?.addEventListener("click", () => setMenuOpen(false));
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add("is-visible");
});
