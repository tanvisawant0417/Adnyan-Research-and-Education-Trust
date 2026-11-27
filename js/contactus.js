
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }

    });

}


/* =========================================
   2. OUR WORK DROPDOWN
========================================= */

const workDropdownToggle =
    document.getElementById("workDropdownToggle");

const workDropdown =
    document.querySelector(".nav-dropdown");

if (workDropdownToggle && workDropdown) {

    workDropdownToggle.addEventListener("click", function () {

        const isOpen = workDropdown.classList.toggle("open");

        workDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =========================================
   3. CONTACT FORM - WHATSAPP
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName =
            document.getElementById("fullName").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value;

        const message =
            document.getElementById("message").value.trim();


        if (!/^[0-9]{10}$/.test(mobile)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;

        }


        const whatsappMessage =
            "CONTACT ENQUIRY - ADNYAN TRUST\n\n" +
            "Name: " + fullName + "\n" +
            "Mobile: " + mobile + "\n" +
            "Email: " + email + "\n" +
            "Subject: " + subject + "\n\n" +
            "Message:\n" + message;


        const whatsappURL =
            "https://wa.me/919930348149?text=" +
            encodeURIComponent(whatsappMessage);


        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}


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
   5. FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
