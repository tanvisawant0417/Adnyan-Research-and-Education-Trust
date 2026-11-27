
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

const workDropdownToggle =
    document.getElementById("workDropdownToggle");

const workNavItem =
    document.getElementById("workNavItem");

if (workDropdownToggle && workNavItem) {

    workDropdownToggle.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const isOpen = workNavItem.classList.toggle("open");

        workDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


// =========================================
// 3. CLOSE DROPDOWN WHEN CLICKING OUTSIDE
// =========================================

document.addEventListener("click", function (event) {

    if (
        workNavItem &&
        !workNavItem.contains(event.target)
    ) {

        workNavItem.classList.remove("open");

        if (workDropdownToggle) {
            workDropdownToggle.setAttribute("aria-expanded", "false");
        }

    }

});


// =========================================
// 4. CLOSE MENU AND DROPDOWN WITH ESCAPE
// =========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (workNavItem) {
            workNavItem.classList.remove("open");
        }

        if (workDropdownToggle) {
            workDropdownToggle.setAttribute("aria-expanded", "false");
        }

        if (navbar) {
            navbar.classList.remove("show");
        }

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }

        }

    }

});


// =========================================
// 5. CLOSE MOBILE MENU AFTER NAVIGATION
// =========================================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("show");
        }

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }

        }

        if (workNavItem) {
            workNavItem.classList.remove("open");
        }

        if (workDropdownToggle) {
            workDropdownToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// =========================================
// 6. SHOW ONLY SELECTED WORK CATEGORY
// =========================================

const workOverview = document.getElementById("workOverview");
const backToWork = document.getElementById("backToWork");

const workSections = document.querySelectorAll(".work-detail");

const urlParams = new URLSearchParams(window.location.search);
const selectedWork = urlParams.get("work");

const validCategories = [
    "food",
    "education",
    "healthcare",
    "disaster",
    "rights"
];


// Hide all work sections first.

workSections.forEach(function (section) {
    section.classList.add("hidden");
});


// Show selected category.

if (validCategories.includes(selectedWork)) {

    const selectedSection = document.getElementById(selectedWork);

    if (selectedSection) {

        if (workOverview) {
            workOverview.classList.add("hidden");
        }

        selectedSection.classList.remove("hidden");

        if (backToWork) {
            backToWork.classList.remove("hidden");
        }

        window.addEventListener("load", function () {

            setTimeout(function () {

                selectedSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 150);

        });

    }

} else {

    // Show overview when no valid category is selected.

    if (workOverview) {
        workOverview.classList.remove("hidden");
    }

    if (backToWork) {
        backToWork.classList.add("hidden");
    }

    workSections.forEach(function (section) {
        section.classList.add("hidden");
    });

}


// =========================================
// 7. BACK TO TOP BUTTON
// =========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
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
// 8. FOOTER CURRENT YEAR
// =========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =========================================
// 9. RESET MOBILE MENU ON DESKTOP RESIZE
// =========================================

window.addEventListener("resize", function () {

    if (window.innerWidth > 900) {

        if (navbar) {
            navbar.classList.remove("show");
        }

        if (workNavItem) {
            workNavItem.classList.remove("open");
        }

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }

        }

        if (workDropdownToggle) {
            workDropdownToggle.setAttribute("aria-expanded", "false");
        }

    }

});
