document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const isFront = document.body.classList.contains("front-page");
  let menuIsOpen = false;

  const lightModeOn = () => {
    navbar.classList.add("navbar-light");
  };

  const lightModeOff = () => {
    navbar.classList.remove("navbar-light");
  };

  const changeNavHeight = (height) => {
    navbar.style.height = height;
  };

  const updateNavbar = () => {
    if (menuIsOpen) {
      lightModeOn();
      return;
    }

    changeNavHeight(window.scrollY > 1 ? "4.5rem" : "5.875rem");

    if (isFront) {
      window.scrollY > 1 ? lightModeOn() : lightModeOff();
    }
  };

  const openMenu = (event) => {
    if (event) event.preventDefault();

    menuIsOpen = true;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.classList.add("close-menu");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Закрыть меню");
    document.body.style.overflow = "hidden";
    changeNavHeight("4.5rem");
    lightModeOn();
  };

  const closeMenu = (event) => {
    menuIsOpen = false;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.classList.remove("close-menu");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
    document.body.style.overflow = "";
    updateNavbar();
  };

  menuToggle.addEventListener("click", (event) => {
    menuIsOpen ? closeMenu(event) : openMenu(event);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuIsOpen) closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992 && menuIsOpen) closeMenu();
  });

  window.addEventListener("scroll", updateNavbar);
  updateNavbar();
});
