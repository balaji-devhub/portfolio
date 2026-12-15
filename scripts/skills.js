(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Five repeating layouts. Each skill moves smoothly to a new position, with no icons.
  const cloud = document.querySelector("#skill-cloud"),
    pills = [...cloud.children];
  let phase = 0;
  const orders = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
    [4, 5, 6, 7, 8, 0, 1, 2, 3],
    [8, 2, 0, 5, 1, 7, 3, 6, 4],
    [1, 6, 3, 8, 5, 2, 4, 0, 7],
    [7, 0, 4, 2, 6, 3, 8, 1, 5],
  ];
  function layout() {
    const max = cloud.clientWidth;
    let x = 0,
      y = 0,
      row = 0;
    // Keep the original nine-skill choreography and include any added skills.
    const order = orders[phase].filter(index => index < pills.length);
    for (let index = orders[0].length; index < pills.length; index++) {
      order.push(index);
    }
    order.forEach((i) => {
      const p = pills[i],
        w = p.offsetWidth,
        h = p.offsetHeight;
      if (x + w > max && x > 0) {
        x = 0;
        y += row + 10;
        row = 0;
      }
      p.style.transform = `translate(${x}px,${y}px)`;
      x += w + 10;
      row = Math.max(row, h);
    });
    cloud.style.height = y + row + 3 + "px";
  }
  layout();
  new ResizeObserver(layout).observe(cloud);
  setInterval(() => {
    if (document.hidden || reduced.matches) return;
    phase = (phase + 1) % orders.length;
    layout();
  }, 3000);
})();
