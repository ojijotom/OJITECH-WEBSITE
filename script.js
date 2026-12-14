
/* ========================================
   OJITECH WEBSITE JAVASCRIPT
   Technology Without Boundaries
======================================== */

const API_BASE_URL = "http://127.0.0.1:8000/api";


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

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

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
   3. LOAD SERVICES FROM DJANGO API
======================================== */

const serviceSelect = document.getElementById("service");

async function loadServices() {
    if (!serviceSelect) return;

    try {
        const response = await fetch(`${API_BASE_URL}/services/`);

        if (!response.ok) {
            throw new Error("Unable to load services.");
        }

        const data = await response.json();

        serviceSelect.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Select a service";
        serviceSelect.appendChild(placeholder);

        data.forEach(service => {
            const option = document.createElement("option");

            option.value = service.slug;
            option.textContent = service.title;

            serviceSelect.appendChild(option);
        });

        if (data.length === 0) {
            placeholder.textContent = "No services currently available";
        }

    } catch (error) {
        console.error("Services API error:", error);

        serviceSelect.replaceChildren();

        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Unable to load services";

        serviceSelect.appendChild(option);
    }
}

loadServices();


/* ========================================
   4. LOAD PROJECTS FROM DJANGO API
======================================== */

async function loadProjects() {
    try {
        const response = await fetch(`${API_BASE_URL}/projects/`);

        if (!response.ok) {
            throw new Error("Unable to load projects.");
        }

        const projects = await response.json();

        console.log("OJITECH projects loaded:", projects);

        // Project rendering will be added after
        // we prepare the projects section in HTML.

    } catch (error) {
        console.error("Projects API error:", error);
    }
}

loadProjects();


/* ========================================
   5. CONTACT FORM - DJANGO API
======================================== */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", async event => {

        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const service = serviceSelect?.value;
        const message = document.getElementById("message")?.value.trim();

        if (!name || !email || !service || !message) {
            if (formStatus) {
                formStatus.textContent =
                    "Please complete all fields and select a service.";
            }
            return;
        }

        const selectedService = serviceSelect.options[
            serviceSelect.selectedIndex
        ].textContent;

        const enquiryData = {
            name: name,
            email: email,
            service: service,
            subject: `Project enquiry: ${selectedService}`,
            message: message
        };

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        try {

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Submitting...";
            }

            if (formStatus) {
                formStatus.textContent = "Submitting your enquiry...";
            }

            const response = await fetch(`${API_BASE_URL}/enquiries/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(enquiryData)
            });

            const result = await response.json();

            if (!response.ok) {
                const errorMessage = Object.entries(result)
                    .map(([field, errors]) =>
                        `${field}: ${Array.isArray(errors) ? errors.join(", ") : errors}`
                    )
                    .join(" | ");

                throw new Error(errorMessage || "Enquiry submission failed.");
            }

            if (formStatus) {
                formStatus.textContent =
                    "Thank you! Your enquiry has been received successfully.";
            }

            contactForm.reset();

        } catch (error) {

            console.error("Enquiry submission error:", error);

            if (formStatus) {
                formStatus.textContent =
                    error.message || "Something went wrong. Please try again.";
            }

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Prepare My Enquiry ↗";
            }

        }

    });

}


/* ========================================
   6. SMOOTH SCROLLING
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
   7. PROFESSIONAL SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll(
    ".section, .service-card, .project-card, .why-card, .contact-grid"
);

if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
) {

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
