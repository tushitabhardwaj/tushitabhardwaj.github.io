document.addEventListener("DOMContentLoaded", () => {
    const glow = document.querySelector(".cursor-glow");

    if (!glow || window.matchMedia("(hover: none)").matches) {
        return;
    }

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let animationRunning = false;

    function animateGlow() {
        currentX += (targetX - currentX) * 0.18;
        currentY += (targetY - currentY) * 0.18;

        glow.style.setProperty("--glow-x", `${currentX}px`);
        glow.style.setProperty("--glow-y", `${currentY}px`);

        const distance =
            Math.abs(targetX - currentX) +
            Math.abs(targetY - currentY);

        if (distance > 0.5) {
            requestAnimationFrame(animateGlow);
        } else {
            animationRunning = false;
        }
    }

    document.addEventListener(
        "pointermove",
        (event) => {
            targetX = event.clientX;
            targetY = event.clientY;
            glow.style.opacity = "1";

            if (!animationRunning) {
                animationRunning = true;
                requestAnimationFrame(animateGlow);
            }
        },
        { passive: true }
    );

    document.addEventListener("pointerover", (event) => {
        if (
            event.target.closest(
                "a, button, .about-card, .project-card, .profile-frame"
            )
        ) {
            glow.classList.add("hovering");
        }
    });

    document.addEventListener("pointerout", (event) => {
        if (
            event.target.closest(
                "a, button, .about-card, .project-card, .profile-frame"
            )
        ) {
            glow.classList.remove("hovering");
        }
    });

    document.addEventListener("pointerdown", () => {
        glow.classList.add("clicking");
    });

    document.addEventListener("pointerup", () => {
        glow.classList.remove("clicking");
    });

    document.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
    });
});