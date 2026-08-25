document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(
        "#home, #about, #education, #skills, #experience, #projects, #contact"
    );

    const railLinks = document.querySelectorAll(".rail-link");

    function updateSectionRail() {
        const scrollPosition = window.scrollY + window.innerHeight * 0.42;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                railLinks.forEach((link) => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.rail-link[href="#${section.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }
        });
    }

    window.addEventListener("scroll", updateSectionRail, {
        passive: true
    });

    updateSectionRail();
});