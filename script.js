// Mobile navigation drawer
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const siteHeader = document.querySelector(".site-header");

if (menuToggle && mobileNav) {
  const setMenuOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (siteHeader && !siteHeader.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

// Scroll-triggered staggered reveal animations
const revealNodes = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && revealNodes.length) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

// Interactive Roofing Sheet colour selector (live photo + accent update)
const swatches = document.querySelectorAll(".swatch-picker .swatch");
const swatchLabel = document.getElementById("swatchLabel");
const roofingAccentBar = document.getElementById("roofingAccentBar");
const roofingPreviewImg = document.getElementById("roofingPreviewImg");

swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");

    const colorName = btn.dataset.colorName;
    const colorHex = btn.dataset.colorHex;
    const colorImg = btn.dataset.colorImg;

    if (swatchLabel && colorName) {
      swatchLabel.textContent = colorName;
    }
    if (roofingAccentBar && colorHex) {
      roofingAccentBar.style.backgroundColor = colorHex;
    }
    if (roofingPreviewImg && colorImg) {
      roofingPreviewImg.src = colorImg;
      roofingPreviewImg.alt = `${colorName} colour-coated roofing sheets`;
    }
  });
});

// Gallery category filters, horizontal scroll controls & lightbox viewer
const galleryTrack = document.getElementById("galleryTrack");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;

if (galleryTrack && galleryPrev && galleryNext) {
  const scrollStep = () => Math.max(galleryTrack.clientWidth * 0.78, 260);
  galleryPrev.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: -scrollStep(), behavior: "smooth" });
  });
  galleryNext.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: scrollStep(), behavior: "smooth" });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter || "all";
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    btn.classList.add("is-active");

    galleryCards.forEach((card) => {
      const cat = card.dataset.category || "all";
      card.hidden = filter !== "all" && cat !== filter;
    });
  });
});

const getVisibleCards = () => galleryCards.filter((card) => !card.hidden);

const showLightboxItem = (index) => {
  const visible = getVisibleCards();
  if (!visible.length || !lightbox || !lightboxImg) return;
  currentIndex = (index + visible.length) % visible.length;
  const card = visible[currentIndex];
  const img = card.querySelector("img");
  if (!img) return;

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  if (lightboxCaption) {
    lightboxCaption.textContent = card.dataset.caption || img.alt;
  }
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentIndex + 1} / ${visible.length}`;
  }
};

const openLightbox = (card) => {
  if (!lightbox) return;
  const visible = getVisibleCards();
  const idx = visible.indexOf(card);
  showLightboxItem(idx >= 0 ? idx : 0);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
};

galleryCards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}
if (lightboxPrev) {
  lightboxPrev.addEventListener("click", () => showLightboxItem(currentIndex - 1));
}
if (lightboxNext) {
  lightboxNext.addEventListener("click", () => showLightboxItem(currentIndex + 1));
}
if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showLightboxItem(currentIndex - 1);
  if (event.key === "ArrowRight") showLightboxItem(currentIndex + 1);
});
