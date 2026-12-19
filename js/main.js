document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");

  const updateNavbar = () => {
    navbar.classList.toggle("navbar-light", window.scrollY > 1);
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar);
});
