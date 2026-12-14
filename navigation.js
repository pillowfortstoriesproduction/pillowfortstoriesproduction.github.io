"use strict";

const header = document.querySelector(".top");
const entries = [...header.querySelectorAll(".tabs a")].map((link) => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
let activeLink;
let pending = false;

function identifySection() {
  pending = false;
  const boundary = header.getBoundingClientRect().bottom + 24;
  let link = entries[0].link;
  for (const entry of entries) {
    if (entry.section.getBoundingClientRect().top > boundary) break;
    link = entry.link;
  }
  if (link === activeLink) return;
  activeLink?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "location");
  activeLink = link;
}

function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(identifySection);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
scheduleUpdate();
