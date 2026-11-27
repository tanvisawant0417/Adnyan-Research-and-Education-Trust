/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        const menuIcon = menuToggle.querySelector("i");

        if (menuIcon) {
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        }

    });

    /* CLOSE MENU AFTER CLICKING A LINK */

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.add("fa-bars");
                menuIcon.classList.remove("fa-xmark");
            }

        });

    });

}


/* =========================================
   2. HERO BANNER SLIDER
========================================= */

const sliderTrack = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentSlide = 0;
let slideInterval;

function showSlide(index) {

    if (!sliderTrack || slides.length === 0) {
        return;
    }

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    sliderTrack.style.transform =
        "translateX(-" + (currentSlide * 25) + "%)";

    dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("active", dotIndex === currentSlide);
    });

}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function startSlideshow() {

    stopSlideshow();

    if (slides.length > 1) {
        slideInterval = setInterval(nextSlide, 2000);
    }

}

function stopSlideshow() {

    if (slideInterval) {
        clearInterval(slideInterval);
    }

}

if (sliderTrack && slides.length > 0) {

    showSlide(0);
    startSlideshow();

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            nextSlide();
            startSlideshow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            previousSlide();
            startSlideshow();
        });
    }

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {
            showSlide(index);
            startSlideshow();
        });

    });

    /* PAUSE SLIDESHOW WHILE THE USER HOVERS OVER THE BANNER */

    const heroSlider = document.querySelector(".hero-slider");

    if (heroSlider) {
        heroSlider.addEventListener("mouseenter", stopSlideshow);
        heroSlider.addEventListener("mouseleave", startSlideshow);
    }

}


/* =========================================
   3. BACK TO TOP BUTTON
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
