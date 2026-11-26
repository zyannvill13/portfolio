
/* =========================
   MOBILE NAVIGATION MENU
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Toggle the mobile menu when the button is clicked
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close the menu when a navigation link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
