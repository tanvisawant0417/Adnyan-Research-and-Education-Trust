
// =========================================
// 1. MOBILE NAVIGATION
// =========================================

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

}


// =========================================
// 2. OUR WORK DROPDOWN
// =========================================

const workDropdownToggle = document.getElementById("workDropdownToggle");
const workDropdown = document.querySelector(".nav-dropdown");

if (workDropdownToggle && workDropdown) {

    workDropdownToggle.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const isOpen = workDropdown.classList.toggle("open");

        workDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


// Close dropdown when clicking outside

document.addEventListener("click", function (event) {

    if (workDropdown && !workDropdown.contains(event.target)) {

        workDropdown.classList.remove("open");

        if (workDropdownToggle) {
            workDropdownToggle.setAttribute("aria-expanded", "false");
        }

    }

});


// =========================================
// 3. GALLERY CATEGORY FILTER
// =========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const noResults = document.getElementById("noResults");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.getAttribute("data-filter");

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to selected button

        button.classList.add("active");


        let visibleCount = 0;

        // Filter gallery items

        galleryItems.forEach(function (item) {

            const itemCategory = item.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === itemCategory
            ) {

                item.classList.remove("hide");
                visibleCount++;

            } else {

                item.classList.add("hide");

            }

        });


        // Show message if no photos exist

        if (noResults) {

            noResults.classList.toggle("show", visibleCount === 0);

        }

    });

});


// =========================================
// 4. IMAGE LIGHTBOX
// =========================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;


// Get only currently visible gallery images

function getVisibleGalleryItems() {

    return Array.from(galleryItems).filter(function (item) {

        return !item.classList.contains("hide");

    });

}


// Open image

function openLightbox(index) {

    const visibleItems = getVisibleGalleryItems();

    if (visibleItems.length === 0) {
        return;
    }

    currentImageIndex = index;

    updateLightbox();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

    lightboxClose.focus();

}


// Update lightbox image and caption

function updateLightbox() {

    const visibleItems = getVisibleGalleryItems();

    if (visibleItems.length === 0) {
        return;
    }

    // Keep index within available images

    currentImageIndex =
        (currentImageIndex + visibleItems.length) % visibleItems.length;


    const selectedItem = visibleItems[currentImageIndex];

    const image = selectedItem.querySelector("img");

    const caption = selectedItem.querySelector("h3");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxCaption.textContent = caption
        ? caption.textContent
        : image.alt;

}


// Open lightbox when clicking a gallery image or view button

galleryItems.forEach(function (item) {

    const viewButton = item.querySelector(".image-view-btn");
    const image = item.querySelector(".gallery-image img");

    function openSelectedImage() {

        const visibleItems = getVisibleGalleryItems();

        const index = visibleItems.indexOf(item);

        if (index !== -1) {
            openLightbox(index);
        }

    }

    if (viewButton) {

        viewButton.addEventListener("click", openSelectedImage);

    }

    if (image) {

        image.addEventListener("click", openSelectedImage);

    }

});


// Next image

if (lightboxNext) {

    lightboxNext.addEventListener("click", function () {

        currentImageIndex++;
        updateLightbox();

    });

}


// Previous image

if (lightboxPrev) {

    lightboxPrev.addEventListener("click", function () {

        currentImageIndex--;
        updateLightbox();

    });

}


// Close lightbox

function closeLightbox() {

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


// Close button

if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}


// Close when clicking the dark background

if (lightbox) {

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


// Keyboard controls

document.addEventListener("keydown", function (event) {

    if (!lightbox || !lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        currentImageIndex++;
        updateLightbox();

    }

    if (event.key === "ArrowLeft") {

        currentImageIndex--;
        updateLightbox();

    }

});


// =========================================
// 5. BACK TO TOP
// =========================================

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


// =========================================
// 6. CURRENT YEAR
// =========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
