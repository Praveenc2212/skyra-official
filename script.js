const header = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));
const navSections = navLinks
  .map((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    return section ? { link, section } : null;
  })
  .filter(Boolean);

function updateHeader() {
  if (window.scrollY > 24) {
    header.classList.add("is-scrolled");
  } else {
    header.classList.remove("is-scrolled");
  }
}

function updateActiveNav() {
  const activationLine = window.innerHeight * 0.35;
  let activeLink = null;

  navSections.forEach(({ link, section }) => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= activationLine) {
      activeLink = link;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updatePageState() {
  updateHeader();
  updateActiveNav();
}

window.addEventListener("scroll", updatePageState, { passive: true });
window.addEventListener("resize", updatePageState);
updatePageState();
