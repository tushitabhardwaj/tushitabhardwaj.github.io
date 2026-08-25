document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".project-card");

    if (window.matchMedia("(hover: none)").matches) return;

    cards.forEach((card) => {
        let animationFrame = null;

        card.addEventListener(
            "pointermove",
            (event) => {
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                }

                animationFrame = requestAnimationFrame(() => {
                    const box = card.getBoundingClientRect();

                    const x = event.clientX - box.left;
                    const y = event.clientY - box.top;

                    const rotateY =
                        ((x / box.width) - 0.5) * 8;

                    const rotateX =
                        ((y / box.height) - 0.5) * -8;

                    card.style.setProperty(
                        "--rotate-x",
                        `${rotateX}deg`
                    );

                    card.style.setProperty(
                        "--rotate-y",
                        `${rotateY}deg`
                    );

                    card.style.setProperty(
                        "--reflection-x",
                        `${(x / box.width) * 100}%`
                    );

                    card.style.setProperty(
                        "--reflection-y",
                        `${(y / box.height) * 100}%`
                    );
                });
            },
            { passive: true }
        );

        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--rotate-x", "0deg");
            card.style.setProperty("--rotate-y", "0deg");
        });
    });
});