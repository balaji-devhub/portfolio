// Play the greeting once when the music player scrolls into view.
(() => {
  const player = document.querySelector("#player");
  const stage = player.querySelector(".robot-stage");
  const robot = stage.querySelector(".robot-companion");
  const peek = stage.querySelector(".robot-peek");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  async function greet() {
    const music = player.closest(".music");
    await Promise.allSettled(music.getAnimations().map(animation => animation.finished));
    try {
      await Promise.all(Array.from(stage.querySelectorAll("img"), image => image.decode()));
    } catch {
      stage.remove();
      return;
    }

    const narrow = innerWidth < 600;
    const floor = stage.clientHeight - (narrow ? 83 : 95);
    const stop = Math.max(15, stage.clientWidth - (narrow ? 90 : 110));
    const outside = stage.clientWidth + 25;
    const position = (x, y = floor) => ({ transform: `translate(${x}px, ${y}px)` });
    function pose(state, classes) {
      robot.className = "robot-companion " + classes;
      robot.dataset.state = state;
    }
    function move(element, frames, duration, easing = "linear") {
      return element.animate(frames, { duration, easing, fill: "forwards" }).finished;
    }

    robot.hidden = false;
    if (reduced.matches) {
      pose("standing", "say-hi");
      robot.style.transform = position(stop).transform;
      setTimeout(() => stage.remove(), 6000);
      return;
    }

    robot.style.transform = position(outside).transform;
    peek.style.top = (floor + 6) + "px";
    pose("walking-in", "walking face-left");
    await move(robot, [position(outside), position(stop)], 1400);
    pose("standing", "say-hi face-left");
    await move(robot, [position(stop), position(stop)], 1000);
    pose("jump-turn", "face-left");
    setTimeout(() => pose("jump-turn", "face-right"), 300);
    await move(robot, [
      position(stop),
      { ...position(stop, floor - 24), offset: 0.48 },
      position(stop)
    ], 600, "cubic-bezier(.35,0,.65,1)");
    pose("walking-away", "walking face-right");
    await move(robot, [position(stop), position(outside)], 1200);
    robot.hidden = true;
    peek.hidden = false;
    peek.dataset.state = "half-body-peek";
    const peekAt = x => ({ transform: `translateX(${x}px)` });
    await move(peek, [peekAt(0), peekAt(-70)], 500, "ease-out");
    await move(peek, [peekAt(-70), peekAt(-75), peekAt(-70)], 800, "ease-in-out");
    await move(peek, [peekAt(-70), peekAt(8)], 500, "ease-in");
    stage.remove();
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      greet().catch(() => stage.remove());
    }
  }, { threshold: 0.2 });
  observer.observe(player);
})();
