const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const mobileNavLinks = [...document.querySelectorAll(".mobile-nav-link")];

if (localStorage.getItem("sanzprime-theme") === "dark") {
  root.dataset.theme = "dark";
}

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
}

themeToggle.addEventListener("click", () => {
  const isDark = root.dataset.theme === "dark";
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("sanzprime-theme", isDark ? "light" : "dark");
  updateThemeButton();
});

function setActiveNav(id) {
  mobileNavLinks.forEach((link) => {
    const isActive = link.hash === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => setActiveNav(link.hash.slice(1)));
});

const sectionObserver = new IntersectionObserver((entries) => {
  const visibleSections = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

  if (visibleSections[0]) {
    setActiveNav(visibleSections[0].target.id);
  }
}, { rootMargin: "-25% 0px -60% 0px" });

["beranda", "tentang", "project", "kontak"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

updateThemeButton();
document.querySelector("#year").textContent = new Date().getFullYear();
