document.addEventListener("DOMContentLoaded", () => {
    const education =
        document.getElementById("education");

    const cards =
        document.querySelectorAll(".spiral-step");

    if (!education || !cards.length) {
        return;
    }

    let sectionVisible = false;
    let animationId = null;

    const observer = new IntersectionObserver(
        (entries) => {
            sectionVisible =
                entries[0].isIntersecting;

            if (
                sectionVisible &&
                animationId === null
            ) {
                animationId =
                    requestAnimationFrame(
                        rotateEducation
                    );
            }
        },
        {
            threshold: 0.05
        }
    );

    observer.observe(education);

    function rotateEducation(time) {
        if (!sectionVisible) {
            animationId = null;
            return;
        }

        const isMobile =
            window.innerWidth < 900;

        const radiusX =
            isMobile ? 145 : 315;

        const radiusY =
            isMobile ? 110 : 155;

        const centreX =
            isMobile ? 50 : 70;

        const speed =
            time * 0.00032;

        cards.forEach((card, index) => {
            const angle =
                speed +
                index *
                (
                    Math.PI * 2 /
                    cards.length
                );

            const x =
                Math.cos(angle) *
                radiusX;

            const y =
                Math.sin(angle) *
                radiusY;

            const depth =
                Math.sin(angle);

            const z =
                depth * 230;

            const scale =
                0.78 +
                (
                    depth + 1
                ) * 0.11;

            const opacity =
                0.3 +
                (
                    depth + 1
                ) * 0.35;

            card.style.left =
                centreX + "%";

            card.style.top =
                "51%";

            card.style.opacity =
                opacity;

            card.style.zIndex =
                Math.round(
                    10 + depth * 5
                );

            card.style.filter =
                `blur(${Math.max(
                    0,
                    -depth * 2.2
                )}px)`;

            card.style.transform = `
                translate(-50%, -50%)
                translate3d(
                    ${x}px,
                    ${y}px,
                    ${z}px
                )
                rotateY(
                    ${-Math.cos(angle) * 14}deg
                )
                scale(${scale})
            `;
        });

        animationId =
            requestAnimationFrame(
                rotateEducation
            );
    }
});