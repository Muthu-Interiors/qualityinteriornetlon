document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 5200);
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".project-tile").forEach((tile) => {
      tile.hidden = selectedFilter !== "all" && tile.dataset.category !== selectedFilter;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("p");

document.querySelectorAll(".project-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const image = tile.dataset.full;
    if (!image) return;
    lightboxImage.src = image;
    lightboxImage.alt = tile.querySelector("img").alt;
    lightboxCaption.textContent = tile.dataset.caption || "";
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
});

const heroArt = document.querySelector(".hero-art");
const heroPhotoWrap = document.querySelector(".hero-photo-wrap");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelector(".back-top").addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion.matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroPhotoWrap.style.setProperty("--hero-ry", `${(-x * 7).toFixed(2)}deg`);
    heroPhotoWrap.style.setProperty("--hero-rx", `${(y * 6).toFixed(2)}deg`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroPhotoWrap.style.setProperty("--hero-ry", "-4deg");
    heroPhotoWrap.style.setProperty("--hero-rx", "2deg");
  });
}

document.querySelector("#enquiry-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const formStatus = form.querySelector(".form-help");
  const formData = new FormData(form);
  const controller = new AbortController();
  const requestTimeout = window.setTimeout(() => controller.abort(), 15000);

  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  formStatus.setAttribute("role", "status");
  formStatus.setAttribute("aria-live", "polite");
  formStatus.textContent = "Sending your enquiry…";
  showToast("Sending your enquiry…");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
      signal: controller.signal,
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      const validationMessage = Array.isArray(result.errors)
        ? result.errors.map((item) => item.message).filter(Boolean).join(" ")
        : "";
      throw new Error(validationMessage || result.error || "The enquiry could not be sent. Please try again.");
    }

    form.reset();
    formStatus.textContent = "Your enquiry has been submitted.";
    showToast("Thanks — your enquiry has been submitted.");
  } catch (error) {
    const message = error.name === "AbortError"
      ? "The server took too long to confirm the send. Check your inbox before trying again."
      : error.message || "We couldn't send your enquiry. Please try again or email qualityinteriornetlon@gmail.com.";
    formStatus.textContent = message;
    showToast(message);
  } finally {
    window.clearTimeout(requestTimeout);
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
