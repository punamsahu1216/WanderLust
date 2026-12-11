(function () {
  function getElements() {
    return {
      overlay: document.getElementById("wlAuthLoader"),
      titleEl: document.getElementById("wlLoaderTitle"),
      subEl: document.getElementById("wlLoaderSub"),
      logoImg: document.getElementById("wlLoaderLogoImg"),
    };
  }

  function syncNavbarLogo() {
    const { logoImg } = getElements();
    if (!logoImg) return;
    const navLogo = document.querySelector(".navbar-brand img, nav img");
    if (navLogo && navLogo.getAttribute("src")) {
      logoImg.src = navLogo.getAttribute("src");
    }
  }

  function showAuthLoader(title, subtitle) {
    const { overlay, titleEl, subEl } = getElements();
    if (!overlay) return;
    syncNavbarLogo();
    if (titleEl && title) titleEl.textContent = title;
    if (subEl && subtitle) subEl.textContent = subtitle;
    overlay.classList.add("is-active");
    overlay.setAttribute("aria-hidden", "false");
  }

  function hideAuthLoader() {
    const { overlay } = getElements();
    if (!overlay) return;
    overlay.classList.remove("is-active");
    overlay.setAttribute("aria-hidden", "true");
  }

  // 1. Login, Signup & Forgot Password Form Submit
  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!form || form.tagName !== "FORM") return;

    const action = (form.getAttribute("action") || "").toLowerCase();
    const isAuthForm =
      action.includes("/login") ||
      action.includes("/signup") ||
      action.includes("/forgot");

    if (!isAuthForm) return;
    if (form.dataset.wlSubmitting === "true") return;

    // Agar form empty ya invalid hai toh loader mat dikhao
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    event.preventDefault();
    form.dataset.wlSubmitting = "true";

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    if (action.includes("/signup")) {
      showAuthLoader("Creating your account...", "Welcome to WanderLust");
    } else if (action.includes("/forgot")) {
      showAuthLoader("Updating password...", "Securing your account");
    } else {
      showAuthLoader("Signing you in...", "Preparing your journey");
    }

    setTimeout(() => {
      HTMLFormElement.prototype.submit.call(form);
    }, 950);
  });

  // 2. Navbar Logout Link Click
  document.addEventListener("click", (event) => {
    const logoutLink = event.target.closest('a[href="/logout"], a[href*="/logout"]');
    if (!logoutLink) return;

    // New tab click (Ctrl/Shift/Middle click) ko disturb mat karo
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
      return;
    }

    event.preventDefault();
    showAuthLoader("Logging you out...", "See you soon on WanderLust");

    setTimeout(() => {
      window.location.href = logoutLink.href;
    }, 850);
  });

  // 3. Browser Back button dabane par loader reset ho jaye
  window.addEventListener("pageshow", () => {
    hideAuthLoader();
    document.querySelectorAll('form[data-wl-submitting="true"]').forEach((form) => {
      form.dataset.wlSubmitting = "false";
      const btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = false;
    });
  });

  document.addEventListener("DOMContentLoaded", syncNavbarLogo);
})();