/* NAVBAR SCROLL */

const navbar =
document.getElementById("navbar");

window.addEventListener("scroll", () => {

  navbar.classList.toggle(
    "scrolled",
    window.scrollY > 50
  );

});

/* MOBILE MENU */

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

/* CLOSE MENU ON CLICK */

document.querySelectorAll(
  ".nav-links a"
).forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");

  });

});