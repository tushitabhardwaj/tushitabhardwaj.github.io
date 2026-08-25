document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card");

  if (!cards.length) return;

  cards.forEach((card) => {
    card.style.opacity = "0";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const index = [...cards].indexOf(card);

        let startingTransform;

        if (index % 3 === 0) {
          startingTransform =
            "translate3d(-85vw, 100px, -400px) rotateY(55deg) rotateZ(-12deg)";
        } else if (index % 3 === 1) {
          startingTransform =
            "translate3d(85vw, 120px, -400px) rotateY(-55deg) rotateZ(12deg)";
        } else {
          startingTransform =
            "translate3d(0, 75vh, -500px) rotateX(-50deg) rotateZ(10deg)";
        }

        const animation = card.animate(
          [
            {
              opacity: 0,
              transform: startingTransform,
              filter: "blur(10px)",
            },
            {
              opacity: 1,
              transform:
                "translate3d(0, -45px, 40px) rotateY(-9deg) rotateZ(3deg)",
              filter: "blur(0)",
            },
            {
              transform:
                "translate3d(0, 18px, 10px) rotateY(6deg) rotateZ(-2deg)",
            },
            {
              transform:
                "translate3d(0, -8px, 5px) rotateY(-3deg) rotateZ(1deg)",
            },
            {
              opacity: 1,
              transform:
                "translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(0)",
              filter: "blur(0)",
            },
          ],
          {
            duration: 3000,
            delay: 400 + index * 650,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          },
        );

        animation.addEventListener("finish", () => {
          card.style.opacity = "1";
          card.style.transform = "";
          card.style.filter = "";
          animation.cancel();
        });

        observer.unobserve(card);
      });
    },
    {
      threshold: 0.3,
    },
  );

  cards.forEach((card) => observer.observe(card));
});
