document.addEventListener("DOMContentLoaded", () => {
    const projectGrid =
        document.querySelector(".projects-grid");

    const cards = [
        ...document.querySelectorAll(".project-card")
    ];

    if (!projectGrid || !cards.length) return;

    let activeIndex = 0;
    let autoRotation = null;

    const controls =
        document.createElement("div");

    controls.className =
        "project-carousel-controls";

    controls.innerHTML = `
        <button
            class="project-previous"
            type="button"
            aria-label="Previous project"
        >
            <i class="fa-solid fa-arrow-left"></i>
        </button>

        <div class="project-dots"></div>

        <button
            class="project-next"
            type="button"
            aria-label="Next project"
        >
            <i class="fa-solid fa-arrow-right"></i>
        </button>
    `;

    projectGrid.after(controls);

    const dotsContainer =
        controls.querySelector(".project-dots");

    cards.forEach((card, index) => {
        const dot =
            document.createElement("button");

        dot.type = "button";
        dot.className = "project-dot";

        dot.setAttribute(
            "aria-label",
            `Open project ${index + 1}`
        );

        dot.addEventListener("click", () => {
            activeIndex = index;
            updateCarousel();
            restartRotation();
        });

        dotsContainer.appendChild(dot);
    });

    const dots =
        controls.querySelectorAll(".project-dot");

    function updateCarousel() {
        cards.forEach((card, index) => {
            card.classList.remove(
                "project-active",
                "project-previous-card",
                "project-next-card"
            );

            let difference =
                index - activeIndex;

            if (difference > 1) {
                difference -= cards.length;
            }

            if (difference < -1) {
                difference += cards.length;
            }

            if (difference === 0) {
                card.classList.add(
                    "project-active"
                );

                card.setAttribute(
                    "aria-hidden",
                    "false"
                );
            } else if (difference < 0) {
                card.classList.add(
                    "project-previous-card"
                );

                card.setAttribute(
                    "aria-hidden",
                    "true"
                );
            } else {
                card.classList.add(
                    "project-next-card"
                );

                card.setAttribute(
                    "aria-hidden",
                    "true"
                );
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === activeIndex
            );
        });
    }

    function nextProject() {
        activeIndex =
            (activeIndex + 1) % cards.length;

        updateCarousel();
    }

    function previousProject() {
        activeIndex =
            (
                activeIndex -
                1 +
                cards.length
            ) % cards.length;

        updateCarousel();
    }

    function startRotation() {
        autoRotation =
            setInterval(nextProject, 5000);
    }

    function stopRotation() {
        clearInterval(autoRotation);
        autoRotation = null;
    }

    function restartRotation() {
        stopRotation();
        startRotation();
    }

    controls
        .querySelector(".project-next")
        .addEventListener("click", () => {
            nextProject();
            restartRotation();
        });

    controls
        .querySelector(".project-previous")
        .addEventListener("click", () => {
            previousProject();
            restartRotation();
        });

    projectGrid.addEventListener(
        "mouseenter",
        stopRotation
    );

    projectGrid.addEventListener(
        "mouseleave",
        startRotation
    );

    updateCarousel();
    startRotation();
});