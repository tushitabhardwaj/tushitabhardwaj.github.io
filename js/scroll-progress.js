document.addEventListener("DOMContentLoaded", () => {
    const progressTrack =
        document.createElement("div");

    const progressBar =
        document.createElement("span");

    progressTrack.className =
        "scroll-progress";

    progressBar.className =
        "scroll-progress-bar";

    progressTrack.appendChild(progressBar);

    document.body.appendChild(progressTrack);

    let animationFrame = null;

    function updateProgress() {
        animationFrame = null;

        const totalScroll =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            totalScroll > 0
                ? window.scrollY / totalScroll
                : 0;

        progressBar.style.transform =
            `scaleX(${Math.min(1, progress)})`;
    }

    function requestUpdate() {
        if (animationFrame !== null) return;

        animationFrame =
            requestAnimationFrame(updateProgress);
    }

    updateProgress();

    window.addEventListener(
        "scroll",
        requestUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestUpdate,
        { passive: true }
    );
});