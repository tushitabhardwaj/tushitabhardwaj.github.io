document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(
        "#home, #about, #education, #skills, #experience, #projects, #contact"
    );

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle(
                    "performance-paused",
                    !entry.isIntersecting
                );
            });
        },
        {
            root: null,
            rootMargin: "250px 0px",
            threshold: 0
        }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
});