document.addEventListener("DOMContentLoaded", () => {
    const sectionHeadings =
        document.querySelectorAll(
            `
            .about-story-column,
            .spiral-heading,
            .skills-heading,
            .experience-heading,
            .projects-heading
            `
        );

    if (!sectionHeadings.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add(
                    "heading-visible"
                );

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -10% 0px"
        }
    );

    sectionHeadings.forEach((heading) => {
        heading.classList.add(
            "heading-reveal"
        );

        observer.observe(heading);
    });
});