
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

}


/* =========================================
   2. OUR WORK DROPDOWN
========================================= */

const workDropdownToggle = document.getElementById("workDropdownToggle");
const workDropdown = document.querySelector(".nav-dropdown");

if (workDropdownToggle && workDropdown) {

    workDropdownToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = workDropdown.classList.toggle("open");

        workDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =========================================
   3. DONATION AMOUNT SELECTION
========================================= */

const amountButtons = document.querySelectorAll(".amount-btn");

const customAmount = document.getElementById("customAmount");

const selectedAmount = document.getElementById("selectedAmount");

const qrAmount = document.getElementById("qrAmount");


function formatAmount(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN");

}


function updateDonationAmount(amount) {

    const formattedAmount = formatAmount(amount);

    selectedAmount.textContent = formattedAmount;

    qrAmount.textContent = formattedAmount;

}


/* PRESET AMOUNTS */

amountButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        amountButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        customAmount.value = "";

        updateDonationAmount(button.dataset.amount);

    });

});


/* CUSTOM AMOUNT */

customAmount.addEventListener("input", function () {

    amountButtons.forEach(function (button) {

        button.classList.remove("active");

    });

    if (customAmount.value === "") {

        const defaultButton = document.querySelector(
            '.amount-btn[data-amount="500"]'
        );

        if (defaultButton) {

            defaultButton.classList.add("active");

        }

        updateDonationAmount(500);

        return;

    }

    const amount = Number(customAmount.value);

    if (Number.isFinite(amount) && amount > 0) {

        updateDonationAmount(amount);

    } else {

        selectedAmount.textContent = "Enter a valid amount";

        qrAmount.textContent = "₹0";

    }

});


/* =========================================
   4. BACK TO TOP
========================================= */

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


/* =========================================
   5. CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
