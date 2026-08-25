// ======================================
// FIRST-VISIT VOICE INTRODUCTION
// ======================================

document.addEventListener("DOMContentLoaded", function () {
  const introduction = document.getElementById("voice-intro");

  const audio = document.getElementById("introduction-audio");

  const playButton = document.getElementById("play-introduction");

  const skipButton = document.getElementById("skip-introduction");

  const closeButton = document.getElementById("voice-close");

  const progressBar = document.getElementById("audio-progress-bar");

  if (!introduction || !audio) {
    return;
  }

  function openIntroduction() {
    introduction.classList.add("visible");

    document.body.style.overflow = "hidden";
  }

  function closeIntroduction() {
    introduction.classList.remove("visible");

    document.body.style.overflow = "";

    audio.pause();

    localStorage.setItem("tushitaVoiceIntroSeen", "true");
  }

  /*
        Show only when visitor opens
        portfolio for the first time.
        */

  const introSeen = localStorage.getItem("tushitaVoiceIntroSeen");

  if (!introSeen) {
    setTimeout(openIntroduction, 700);
  }

  playButton.addEventListener("click", function () {
    audio.play();

    playButton.innerHTML = `
                    <i class="fa-solid fa-volume-high"></i>
                    Introduction Playing
                `;
  });

  skipButton.addEventListener("click", closeIntroduction);

  closeButton.addEventListener("click", closeIntroduction);

  audio.addEventListener("timeupdate", function () {
    if (!audio.duration) {
      return;
    }

    const progress = (audio.currentTime / audio.duration) * 100;

    progressBar.style.width = progress + "%";
  });

  audio.addEventListener("ended", function () {
    progressBar.style.width = "100%";

    setTimeout(closeIntroduction, 600);
  });
});
