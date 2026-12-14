
/* =====================================================
   A BOND BEYOND MEMORIES
   COMPLETE INTERACTION SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ================================================
     LOADING SCREEN
  ================================================ */

  const loader = document.getElementById("loader");

  function hideLoader() {
    if (loader) {
      loader.classList.add("hide");
    }
  }

  window.addEventListener("load", hideLoader);

  // Fallback in case the load event has already passed
  // or an image takes too long to load.
  setTimeout(hideLoader, 2500);


  /* ================================================
     MOBILE NAVIGATION
  ================================================ */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
    });

    navItems.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }


  /* ================================================
     SCROLL REVEAL
  ================================================ */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  /* ================================================
     GALLERY LIGHTBOX
  ================================================ */

  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(imagePath, altText) {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imagePath;
    lightboxImage.alt = altText || "Expanded photograph";

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    setTimeout(() => {
      if (!lightbox.classList.contains("active")) {
        lightboxImage.src = "";
      }
    }, 350);
  }

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const imagePath = item.dataset.image;
      const image = item.querySelector("img");

      if (imagePath) {
        openLightbox(
          imagePath,
          image ? image.alt : "Gallery photograph"
        );
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLightbox();
      closeMenu();
    }
  });


  /* ================================================
     MAKE A WISH
  ================================================ */

  const wishForm = document.getElementById("wishForm");
  const wishInput = document.getElementById("wishInput");
  const wishResult = document.getElementById("wishResult");

  if (wishForm && wishInput && wishResult) {
    wishForm.addEventListener("submit", event => {
      event.preventDefault();

      const wish = wishInput.value.trim();

      if (!wish) {
        wishInput.focus();
        return;
      }

      wishResult.textContent =
        "Your wish has been made. May beautiful things find their way to you. ♡";

      wishResult.classList.add("show");

      wishForm.querySelector("button").innerHTML =
        'Wish made <span>♡</span>';

      wishInput.value = "";
      wishInput.disabled = true;

      wishForm.querySelector("button").disabled = true;
    });
  }


  /* ================================================
     SMOOTH ANCHOR NAVIGATION
  ================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        closeMenu();
      }
    });
  });


  /* ================================================
     BUTTON FEEDBACK
  ================================================ */

  document.querySelectorAll(".button").forEach(button => {
    button.addEventListener("pointerdown", () => {
      if (!button.disabled) {
        button.style.transform = "scale(.97)";
      }
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(type => {
      button.addEventListener(type, () => {
        button.style.transform = "";
      });
    });
  });


  /* ================================================
     FOOTER YEAR
  ================================================ */

  console.log("♡ A Bond Beyond Memories — Website loaded.");

});
