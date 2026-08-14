/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


/* =========================
   CLOSE MOBILE MENU
   AFTER CLICKING A LINK
========================= */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((item) => {

    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || phone === "" || message === "") {

        alert("Please fill in all the fields.");

        return;
    }

    alert(
        "Thank you, " +
        name +
        "! Your enquiry has been received. We will contact you soon."
    );

    contactForm.reset();

});


/* =========================
   CURRENT YEAR
========================= */

const yearElement = document.querySelector(".footer p:last-child");

if (yearElement) {

    yearElement.innerHTML =
        "© " + new Date().getFullYear() +
        " Urban Spice. Demo Website.";

}