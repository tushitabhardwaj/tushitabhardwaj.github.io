document.addEventListener("DOMContentLoaded", () => {
    const contact =
        document.querySelector(".contact");

    const contactInformation =
        document.querySelector(
            ".contact-information"
        );

    const introduction =
        document.querySelector(
            ".contact-introduction"
        );

    if (!contact) return;

    /* Availability indicator */

    if (contactInformation && introduction) {
        const availability =
            document.createElement("div");

        availability.className =
            "availability-signal";

        availability.innerHTML = `
            <span class="availability-dot"></span>

            <div>
                <small>Current Status</small>
                <strong>
                    Available for Opportunities
                </strong>
            </div>
        `;

        introduction.after(availability);
    }

    /* Cursor-following section light */

    contact.addEventListener(
        "pointermove",
        (event) => {
            const box =
                contact.getBoundingClientRect();

            contact.style.setProperty(
                "--contact-x",
                `${event.clientX - box.left}px`
            );

            contact.style.setProperty(
                "--contact-y",
                `${event.clientY - box.top}px`
            );
        },
        { passive: true }
    );

    /* Section reveal */

    const observer =
        new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) {
                    return;
                }

                contact.classList.add(
                    "contact-live"
                );

                observer.disconnect();
            },
            {
                threshold: 0.15
            }
        );

    observer.observe(contact);

    /* Magnetic interactive elements */

    const magneticElements =
        contact.querySelectorAll(
            ".send-button, .contact-socials a"
        );

    magneticElements.forEach((element) => {
        element.addEventListener(
            "pointermove",
            (event) => {
                const box =
                    element.getBoundingClientRect();

                const x =
                    event.clientX -
                    box.left -
                    box.width / 2;

                const y =
                    event.clientY -
                    box.top -
                    box.height / 2;

                element.style.transform = `
                    translate(
                        ${x * 0.18}px,
                        ${y * 0.18}px
                    )
                `;
            }
        );

        element.addEventListener(
            "pointerleave",
            () => {
                element.style.transform =
                    "translate(0, 0)";
            }
        );
    });
});