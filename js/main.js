document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  const updateNavbar = () => {
    navbar.classList.toggle("navbar-light", window.scrollY > 1);
  };

  const closeMenu = () => {
    if (!mobileMenu || !menuToggle) return;

    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.classList.remove("close-menu");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
    document.body.style.overflow = "";

    if (window.scrollY <= 1) {
      navbar.classList.remove("navbar-light");
    }
  };

  const openMenu = () => {
    if (!mobileMenu || !menuToggle) return;

    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.classList.add("close-menu");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Закрыть меню");
    document.body.style.overflow = "hidden";
    navbar.classList.add("navbar-light");
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.contains("is-open") ? closeMenu() : openMenu();
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) closeMenu();
  });

  updateNavbar();
  window.addEventListener("scroll", updateNavbar);
});
