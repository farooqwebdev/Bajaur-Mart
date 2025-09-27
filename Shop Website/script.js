const hamberBtn = document.querySelector("#hamBurger");
const mobileMenu = document.querySelector("#mobileHamburgerMenu");
const closeBtn = document.querySelector("#closeBtn");

hamberBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  document.body.classList.toggle("body");
});

closeBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
});
