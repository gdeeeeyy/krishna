document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
  }

  const toggles = document.querySelectorAll("[data-bibtex-target]");

  toggles.forEach(function (button) {
    button.addEventListener("click", function () {
      const targetId = button.getAttribute("data-bibtex-target");
      const block = document.getElementById(targetId);
      if (!block) return;

      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      block.hidden = isExpanded;
      button.textContent = isExpanded ? "BibTeX" : "Hide BibTeX";
    });
  });
});
