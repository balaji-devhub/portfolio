(() => {
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    github:
      '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.3A4.4 4.4 0 0 0 18.6 2S17.4 1.7 15 3.3a12 12 0 0 0-6 0C6.6 1.7 5.4 2 5.4 2a4.4 4.4 0 0 0-.1 3.7A4.7 4.7 0 0 0 4 9c0 4.5 3 5.7 6 6a3.5 3.5 0 0 0-1 3v4"/>',
    linkedin:
      '<rect x="3" y="3" width="18" height="18" rx="1" fill="currentColor" stroke="none"/><path d="M7 10v7m0-10v.1m4 10v-7m0 3c0-4 6-4 6 0v4" stroke="#202022" stroke-width="2.3"/>',
    x: '<path d="M4 3h4l12 18h-4zM20 3 4 21"/>',
    youtube:
      '<rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor" stroke="none"/><path d="m10 9 5 3-5 3z" fill="#202022" stroke="none"/>',
    instagram:
      '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/>',
    calendar:
      '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
    moon: '<path d="M20 14.4A8.5 8.5 0 0 1 9.6 4 8.5 8.5 0 1 0 20 14.4Z"/><path d="M17 2v4m-2-2h4M22 7v2m-1-1h2"/>',
  };
  const svg = (k) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]}</svg>`;
  const dock = document.querySelector("#dock");
  [
    "home",
    "github",
    "linkedin",
    "x",
    "youtube",
    "instagram",
    "calendar",
  ].forEach((k, i) => {
    if (i === 1 || i === 6)
      dock.insertAdjacentHTML("beforeend", '<span class="divider"></span>');
    let a = document.createElement("a");
    let label = {
      home: "Home",
      github: "GitHub",
      linkedin: "LinkedIn",
      x: "X",
      youtube: "YouTube",
      instagram: "Instagram",
      calendar: "Calendar",
    }[k];
    a.href = k === "home" ? "#home" : PROFILE[k] || "#contact";
    if (PROFILE[k]) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.setAttribute("aria-label", label);
    a.dataset.tip = label;
    a.innerHTML = svg(k);
    dock.append(a);
  });
  dock.insertAdjacentHTML(
    "beforeend",
    `<span class="divider"></span><button id="theme" aria-label="Switch color theme" data-tip="Theme">${svg("moon")}</button>`,
  );
  const theme = document.querySelector("#theme");
  try {
    document.body.classList.toggle(
      "light",
      localStorage.getItem("theme") === "light",
    );
  } catch {}
  theme.onclick = () => {
    document.body.classList.toggle("light");
    try {
      localStorage.setItem(
        "theme",
        document.body.classList.contains("light") ? "light" : "dark",
      );
    } catch {}
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  dock.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType === "touch") return;
    dock.querySelectorAll("a,button").forEach((el) => {
      const r = el.getBoundingClientRect(),
        d = Math.abs(e.clientX - (r.left + r.width / 2)),
        size = 36 + Math.max(0, 1 - d / 100) * 13;
      el.style.width = size + "px";
      el.style.height = size + "px";
    });
  });
  dock.addEventListener("pointerleave", () =>
    dock.querySelectorAll("a,button").forEach((el) => {
      el.style.width = "";
      el.style.height = "";
    }),
  );
})();
