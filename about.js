"use strict";

const panels = [...document.querySelectorAll("[data-about-panel]")];
const links = [...document.querySelectorAll("[data-about-link]")];

function showPanel() {
  const requested = window.location.hash.slice(1);
  if (requested && !panels.some((panel) => panel.id === requested)) return;
  const active = requested || panels[0].id;

  for (const panel of panels) {
    panel.hidden = panel.id !== active;
  }
  for (const link of links) {
    if (link.hash === "#" + active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", showPanel);
showPanel();
