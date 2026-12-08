document.addEventListener("DOMContentLoaded", function () {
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

