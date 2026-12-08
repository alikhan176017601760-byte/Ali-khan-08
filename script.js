// Edit these values to personalize the demo portfolio.
const portfolio = {
  name: "Ali Khan",
  initials: "AK",
  email: "hello@example.com"
};

document.querySelectorAll("[data-name]").forEach((node) => {
  node.textContent = portfolio.name;
});

document.querySelectorAll("[data-initials]").forEach((node) => {
  node.textContent = portfolio.initials;
});

document.querySelectorAll("[data-email-link]").forEach((node) => {
  node.href = "mailto:" + portfolio.email;
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  });
});

const revealTargets = document.querySelectorAll(".reveal, [data-scroll-reveal]");

revealTargets.forEach((node, index) => {
  const siblingIndex = node.parentElement
    ? [...node.parentElement.children].indexOf(node)
    : index;

  node.style.setProperty(
    "--reveal-delay",
    `${Math.max(0, siblingIndex) * 110}ms`
  );
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle("visible", entry.isIntersecting);
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -4% 0px"
});

revealTargets.forEach((node) => observer.observe(node));