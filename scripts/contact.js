(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const contactLaunch = document.querySelector("#contact-launch"),
    contactStatus = document.querySelector("#contact-status");
  contactLaunch.addEventListener("click", async () => {
    if (contactLaunch.disabled) return;
    contactLaunch.disabled = true;
    contactStatus.textContent = "";
    if (reduced.matches) {
      contactStatus.textContent = "Thanks for stopping by!";
      contactLaunch.disabled = false;
      return;
    }
    const rect = contactLaunch.getBoundingClientRect(),
      startX = rect.left + rect.width / 2 - 22,
      startY = rect.top + rect.height / 2 - 22;
    const endX = Math.min(
        innerWidth - 62,
        Math.max(36, startX + Math.min(170, innerWidth * 0.23)),
      ),
      endY = Math.max(62, startY - Math.min(310, innerHeight * 0.43));
    const rocket = document.createElement("div");
    rocket.className = "paper-rocket";
    rocket.style.left = startX + "px";
    rocket.style.top = startY + "px";
    rocket.innerHTML =
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M4 20 43 5 29 44 22 27Z" fill="none"/><path d="M22 27 43 5M22 27l-2 10 7-6"/></svg>';
    document.body.append(rocket);
    contactLaunch.classList.add("launching");
    try {
      await rocket.animate(
        [
          {
            transform: "translate(0,0) rotate(12deg) scale(.45)",
            opacity: 0,
          },
          {
            transform: "translate(-15px,-12px) rotate(-10deg) scale(1)",
            opacity: 1,
            offset: 0.16,
          },
          {
            transform: `translate(${(endX - startX) * 0.35}px,${(endY - startY) * 0.3}px) rotate(5deg) scale(1)`,
            opacity: 1,
            offset: 0.5,
          },
          {
            transform: `translate(${endX - startX}px,${endY - startY}px) rotate(20deg) scale(.7)`,
            opacity: 1,
          },
        ],
        {
          duration: 1150,
          easing: "cubic-bezier(.4,0,.65,1)",
          fill: "forwards",
        },
      ).finished;
      rocket.remove();
      const particles = [];
      for (let i = 0; i < 22; i++) {
        const dot = document.createElement("i");
        dot.className = "burst-particle";
        dot.style.left = endX + 22 + "px";
        dot.style.top = endY + 22 + "px";
        dot.style.background = ["#f4f4f5", "#64a0ff", "#39ce7c"][i % 3];
        document.body.append(dot);
        const angle = (i / 22) * Math.PI * 2,
          distance = 35 + Math.random() * 65;
        particles.push(
          dot
            .animate(
              [
                { transform: "translate(0,0) scale(1)", opacity: 1 },
                {
                  transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance + 20}px) scale(0)`,
                  opacity: 0,
                },
              ],
              {
                duration: 650 + Math.random() * 250,
                easing: "cubic-bezier(.1,.7,.3,1)",
                fill: "forwards",
              },
            )
            .finished.then(() => dot.remove()),
        );
      }
      await Promise.all(particles);
      contactStatus.textContent = "Thanks for stopping by!";
    } finally {
      rocket.remove();
      contactLaunch.classList.remove("launching");
      contactLaunch.disabled = false;
    }
  });
})();
