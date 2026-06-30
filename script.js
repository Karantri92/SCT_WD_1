// Select the navbar
const navbar = document.getElementById("navbar");

// Change navbar background on scroll
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Get all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Add click effect
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// Get Started button functionality
const getStartedBtn = document.querySelector(".hero button");

getStartedBtn.addEventListener("click", function () {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});