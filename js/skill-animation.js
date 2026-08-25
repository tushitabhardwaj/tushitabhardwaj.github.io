// ======================================
// SKILLS PROGRESS ANIMATION
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const skillsSection =
            document.querySelector(
                ".skills"
            );

        const progressBars =
            document.querySelectorAll(
                ".skill-progress span"
            );

        if (!skillsSection) {
            return;
        }

        const observer =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                progressBars.forEach(
                                    function (bar) {

                                        bar.style.width =
                                            bar.dataset.level
                                            + "%";

                                    }
                                );

                                observer.disconnect();

                            }

                        }
                    );

                },

                {
                    threshold: 0.25
                }

            );

        observer.observe(
            skillsSection
        );

    }
);