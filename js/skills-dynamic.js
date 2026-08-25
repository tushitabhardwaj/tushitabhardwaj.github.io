document.addEventListener("DOMContentLoaded", () => {
    const skillCards =
        document.querySelectorAll(".skill-card");

    if (!skillCards.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add(
                    "skill-visible"
                );

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.18
        }
    );

    skillCards.forEach((card, index) => {
        card.classList.add("skill-waiting");

        card.style.setProperty(
            "--skill-delay",
            `${index * 130}ms`
        );

        observer.observe(card);

        card.addEventListener(
            "pointermove",
            (event) => {
                const box =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - box.left;

                const y =
                    event.clientY - box.top;

                card.style.setProperty(
                    "--mouse-x",
                    `${x}px`
                );

                card.style.setProperty(
                    "--mouse-y",
                    `${y}px`
                );
            },
            { passive: true }
        );
    });
});