(() => {
  "use strict";

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false
    );
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  const exploreLinks = document.querySelectorAll('.navbar .nav-link[href="/listings"]');
  const headingEl = document.getElementById("activeCategoryTitle");
  const filterLinks = document.querySelectorAll(".category-subnav .filter, #filters .filter");
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const urlParams = new URLSearchParams(window.location.search);
  const queryCategory = (urlParams.get("category") || "").trim();

  function setActiveCategoryUI(categoryName) {
    const cleanCat = (categoryName || "").trim();
    const isAll = cleanCat.toLowerCase() === "all";
    const isSpecificCategory = Boolean(cleanCat) && !isAll;

    document.body.classList.toggle("category-filtered", isAll || isSpecificCategory);

    if (headingEl) {
      if (isAll) {
        headingEl.textContent = "All Listings";
      } else if (isSpecificCategory) {
        headingEl.textContent = `${cleanCat} Listings`;
      } else if (currentPath === "/listings") {
        headingEl.textContent = "Explore Listings";
      }
    }

    if (isAll || isSpecificCategory) {
      exploreLinks.forEach((exploreLink) => {
        exploreLink.classList.remove("active");
        exploreLink.removeAttribute("aria-current");
      });
    } else if (currentPath === "/listings") {
      exploreLinks.forEach((exploreLink) => {
        exploreLink.classList.add("active");
        exploreLink.setAttribute("aria-current", "page");
      });
    }
  }

  navLinks.forEach((link) => {
    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#")) return;

    try {
      const linkUrl = new URL(rawHref, window.location.origin);
      const linkPath = linkUrl.pathname.replace(/\/+$/, "") || "/";

      if (linkPath === currentPath) {
        if (linkPath === "/listings" && queryCategory) {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
        } else {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        }
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    } catch (err) {
      // Ignore invalid URLs
    }

    link.addEventListener("click", () => {
      navLinks.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
      document.body.classList.remove("category-filtered");
    });
  });

  if (queryCategory) {
    setActiveCategoryUI(queryCategory);
  }

  filterLinks.forEach((filter) => {
    filter.addEventListener("click", () => {
      const labelEl = filter.querySelector("span, p");
      const catName =
        filter.dataset.category ||
        (labelEl ? labelEl.textContent.trim() : filter.textContent.trim());

      filterLinks.forEach((item) => item.classList.remove("active-filter", "active"));
      filter.classList.add("active-filter", "active");
      setActiveCategoryUI(catName);
    });
  });
});