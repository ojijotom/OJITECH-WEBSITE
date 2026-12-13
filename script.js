
/* ========================================
   OJITECH WEBSITE JAVASCRIPT
   Technology Without Boundaries
======================================== */


/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

}


/* ========================================
   2. AUTOMATIC COPYRIGHT YEAR
======================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ========================================
   3. CONTACT FORM - WHATSAPP
======================================== */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const service = document.getElementById("service")?.value;
        const message = document.getElementById("message")?.value.trim();

        // Validate required information
        if (!name || !email || !service || !message) {

            if (formStatus) {
                formStatus.textContent = "Please complete all fields.";
            }

            return;
        }

        // OJITECH WhatsApp contact
        const whatsappNumber = "254721956607";

        const whatsappMessage = `
Hello OJITECH,

My name is ${name}.

Email: ${email}

Service required: ${service}

Project details:
${message}

I would like to discuss this project with OJITECH.
        `.trim();

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        if (formStatus) {
            formStatus.textContent =
                "Your enquiry is ready. Please complete it in WhatsApp.";
        }

        // Open WhatsApp in a new tab
        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}


/* ========================================
   4. SMOOTH SCROLLING
======================================== */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

    });

});


/* ========================================
   5. PROFESSIONAL SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll(
    ".section, .service-card, .project-card, .why-card, .contact-grid"
);

if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {

    // Display content immediately when animations are disabled
    revealElements.forEach(element => {
        element.classList.add("active");
    });

} else {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.10,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* ========================================
   END OF OJITECH JAVASCRIPT
======================================== */
