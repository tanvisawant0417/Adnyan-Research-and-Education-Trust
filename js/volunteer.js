
// =========================================
// 1. MOBILE NAVIGATION
// =========================================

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


// =========================================
// 2. OUR WORK DROPDOWN
// =========================================

const workDropdownToggle = document.getElementById("workDropdownToggle");
const workDropdownMenu = document.getElementById("workDropdownMenu");

if (workDropdownToggle && workDropdownMenu) {

    const dropdown = workDropdownToggle.closest(".nav-dropdown");

    workDropdownToggle.addEventListener("click", function () {

        const isOpen = dropdown.classList.toggle("open");

        workDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


// =========================================
// 3. VOLUNTEER FORM TO WHATSAPP
// =========================================

const volunteerForm = document.getElementById("volunteerForm");

// ADNYAN WHATSAPP NUMBER
// Country code + number, without + or spaces

const whatsappNumber = "919930348149";

if (volunteerForm) {

    volunteerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!volunteerForm.checkValidity()) {
            volunteerForm.reportValidity();
            return;
        }

        const fullName = document.getElementById("fullName").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const email = document.getElementById("email").value.trim();

        const location = document.getElementById("location").value.trim();

        const interest = document.getElementById("interest").value;

        const availability = document.getElementById("availability").value;

        const message = document.getElementById("message").value.trim();


        // CHECK MOBILE NUMBER

        if (!/^[0-9]{10}$/.test(phone)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;

        }


        // CREATE WHATSAPP MESSAGE

        const whatsappMessage =
`VOLUNTEER INQUIRY - ADNYAN TRUST

Name: ${fullName}

Mobile Number: ${phone}

Email: ${email || "Not provided"}

City / Area: ${location}

Area of Interest: ${interest}

Availability: ${availability || "Not specified"}

About the Volunteer:
${message}

I am interested in volunteering with ADNYAN Research & Educational Trust.`;


        // ENCODE MESSAGE

        const encodedMessage = encodeURIComponent(whatsappMessage);


        // WHATSAPP LINK

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;


        // OPEN WHATSAPP

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}


// =========================================
// 4. BACK TO TOP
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
// 5. CURRENT YEAR
// =========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
