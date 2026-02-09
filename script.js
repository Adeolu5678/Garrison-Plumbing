// ================================================================
// GARRISON PLUMBING - JavaScript
// ================================================================

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      mobileMenu.classList.toggle("active");

      // Toggle icon between menu and close
      const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
      if (icon) {
        icon.textContent = mobileMenu.classList.contains("active")
          ? "close"
          : "menu";
      }
    });

    // Close mobile menu when clicking a link
    const mobileMenuLinks = mobileMenu.querySelectorAll("a");
    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("active");
        const icon = mobileMenuBtn.querySelector(".material-symbols-outlined");
        if (icon) {
          icon.textContent = "menu";
        }
      });
    });
  }

  // Click-to-call functionality
  const callButtons = document.querySelectorAll("[data-call]");
  callButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const phoneNumber = this.getAttribute("data-call");
      if (phoneNumber) {
        window.location.href = "tel:" + phoneNumber;
      }
    });
  });

  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Add scroll effect to navigation
  const nav = document.querySelector(".nav");
  if (nav) {
    let lastScroll = 0;

    window.addEventListener("scroll", function () {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        nav.style.backgroundColor = "rgba(15, 23, 42, 0.95)";
        nav.style.backdropFilter = "blur(10px)";
      } else {
        nav.style.backgroundColor = "#0F172A";
        nav.style.backdropFilter = "none";
      }

      lastScroll = currentScroll;
    });
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    ".service-card, .feature-list-item",
  );
  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });

  // Add animate-in class styles
  const style = document.createElement("style");
  style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
  document.head.appendChild(style);
});
