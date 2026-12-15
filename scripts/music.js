(() => {
  const waves = document.querySelector("#waves");
  [3, 5, 8, 4, 11, 16, 9, 6, 13, 18, 10, 8, 5, 7].forEach((h, i) =>
    waves.insertAdjacentHTML(
      "beforeend",
      `<i style="--h:${h}px;--d:${-i * 0.12}s"></i>`,
    ),
  );
  const audio = document.querySelector("#audio"),
    play = document.querySelector("#play"),
    label = document.querySelector("#play-label"),
    player = document.querySelector("#player");
  async function toggleMusic() {
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
    } catch {
      play.setAttribute("aria-label", "Try playing music again");
    }
  }
  function syncMusic() {
    const p = !audio.paused;
    player.classList.toggle("playing", p);
    play.textContent = p ? "Ⅱ" : "▶";
    play.setAttribute("aria-label", p ? "Pause music" : "Play music");
    play.setAttribute("aria-pressed", String(p));
    if (label) label.textContent = p ? "Pause Song Ⅱ" : "Play Song ▶";
  }
  audio.addEventListener("play", syncMusic);
  audio.addEventListener("pause", syncMusic);
  play.onclick = toggleMusic;
  if (label) label.onclick = toggleMusic;
})();
