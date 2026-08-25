document.addEventListener("DOMContentLoaded", () => {
    const educationItems =
        document.querySelectorAll(".education-item");

    if (!educationItems.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("stair-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.2
        }
    );

    educationItems.forEach((item, index) => {
        item.classList.add("stair-ready");

        item.style.setProperty(
            "--stair-delay",
            `${index * 220}ms`
        );

        observer.observe(item);
    });
});