(() => {
  "use strict";

  const content = window.CAKE_CONTENT;
  const candleContainer = document.getElementById("candles");
  const bubble = document.getElementById("reason-bubble");
  const buttons = [];
  let selectedIndex = -1;
  let pinnedIndex = -1;
  const validText = (value) => typeof value === "string" && value.trim().length > 0;

  if (
    !content ||
    !Array.isArray(content.accomplishments) ||
    !content.accomplishments.every((reason) =>
      reason && validText(reason.title) &&
      (reason.description === undefined || validText(reason.description)))
  ) {
    const error = document.getElementById("site-error");
    error.textContent = "The candle messages couldn't be loaded. Please check each accomplishment's title and any optional description in content.js.";
    error.hidden = false;
    console.error("Invalid CAKE_CONTENT: expected accomplishments with non-empty titles and optional non-empty descriptions.");
    return;
  }

  const reasons = content.accomplishments;

  function positionBubble() {
    if (selectedIndex < 0) return;
    const candle = buttons[selectedIndex].getBoundingClientRect();
    const bounds = bubble.getBoundingClientRect();
    const above = candle.top - bounds.height - 14;
    const top = above >= 16 ? above : Math.min(window.innerHeight - bounds.height - 16, candle.bottom + 14);
    bubble.style.left = `${Math.max(16, Math.min(window.innerWidth - bounds.width - 16, candle.left + candle.width / 2 - bounds.width / 2))}px`;
    bubble.style.top = `${Math.max(16, top)}px`;
  }

  function showReason(index) {
    selectedIndex = index;
    const reason = reasons[index];
    buttons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    document.getElementById("reason-title").textContent = reason.title;
    const description = document.getElementById("reason-description");
    description.textContent = reason.description === undefined ? "" : reason.description;
    description.hidden = reason.description === undefined;
    bubble.hidden = false;
    positionBubble();
  }

  function hideReason() {
    selectedIndex = -1;
    pinnedIndex = -1;
    bubble.hidden = true;
    buttons.forEach((button) => button.setAttribute("aria-pressed", "false"));
  }

  // Vary depth without lining up stems, so rear candles remain reachable.
  function candlePositions(count) {
    const spacing = 340 / Math.max(1, count - 1);
    const width = Math.min(38, spacing * 1.3);
    const height = Math.min(100, width * 2.7);
    const positions = [];
    for (let index = 0; index < count; index += 1) {
      const x = count === 1 ? 360 : 190 + index * spacing +
        Math.sin(index * 1.7) * Math.min(2, spacing * .07);
      const depth = Math.sqrt(1 - ((x - 360) / 195) ** 2) * 40;
      const y = count === 1 ? 250 : 250 + Math.sin((index + 1) * 2.3999632297) * depth;
      const naturalHeight = height * [.96, 1.03, .93, 1][index % 4];
      positions.push({ x, y, width, height: naturalHeight });
    }
    return positions.sort((a, b) => a.y - b.y);
  }

  const colors = [
    ["#956ca9", "#f2dfed99"],
    ["#bd8ab9", "#f6dce999"],
    ["#796396", "#d9c9e499"],
    ["#af7aaf", "#f3d9e799"],
  ];
  const positions = candlePositions(reasons.length);
  reasons.forEach((reason, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "candle";
    button.setAttribute("aria-label", `Candle ${index + 1}: ${reason.title}`);
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "reason-bubble");
    button.style.left = `${(positions[index].x / 720) * 100}%`;
    button.style.top = `${((positions[index].y - positions[index].height * .96) / 540) * 100}%`;
    button.style.width = `${(positions[index].width / 720) * 100}%`;
    button.style.height = `${(positions[index].height / 540) * 100}%`;
    button.style.zIndex = String(index + 1);
    button.style.setProperty("--wax", colors[index % colors.length][0]);
    button.style.setProperty("--stripe", colors[index % colors.length][1]);
    button.style.setProperty("--delay", `${(index % 7) * -.43}s`);
    button.style.setProperty("--lean", `${[-1.3, .7, -.4, 1.1][index % 4]}deg`);
    ["flame", "wick", "wax"].forEach((part) => {
      const span = document.createElement("span");
      span.className = `candle-${part}`;
      span.setAttribute("aria-hidden", "true");
      button.append(span);
    });
    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") {
        pinnedIndex = -1;
        showReason(index);
      }
    });
    button.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch" && pinnedIndex < 0) hideReason();
    });
    button.addEventListener("focus", () => showReason(index));
    button.addEventListener("blur", () => {
      if (pinnedIndex < 0) hideReason();
    });
    button.addEventListener("click", () => {
      if (pinnedIndex === index) {
        hideReason();
      } else {
        pinnedIndex = index;
        showReason(index);
      }
    });
    button.addEventListener("keydown", (event) => {
      let destination;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") destination = (index + 1) % reasons.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") destination = (index - 1 + reasons.length) % reasons.length;
      if (event.key === "Home") destination = 0;
      if (event.key === "End") destination = reasons.length - 1;
      if (destination !== undefined) {
        event.preventDefault();
        pinnedIndex = -1;
        buttons[destination].focus();
      }
    });
    buttons.push(button);
    candleContainer.append(button);
  });

  document.addEventListener("pointerdown", (event) => {
    if (!candleContainer.contains(event.target) && !bubble.contains(event.target)) hideReason();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideReason();
  });
  window.addEventListener("resize", positionBubble);
  window.addEventListener("scroll", positionBubble, { passive: true });
})();
