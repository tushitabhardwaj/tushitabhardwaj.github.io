document.addEventListener("DOMContentLoaded", () => {
    const timeline =
        document.querySelector(".experience-grid");

    const experienceCards =
        document.querySelectorAll(".experience-card");

    if (!timeline || !experienceCards.length) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                timeline.classList.add("timeline-live");

                experienceCards.forEach(
                    (card, index) => {
                        setTimeout(() => {
                            card.classList.add(
                                "experience-visible"
                            );
                        }, index * 350);
                    }
                );

                observer.disconnect();
            });
        },
        {
            threshold: 0.18
        }
    );

    observer.observe(timeline);
});