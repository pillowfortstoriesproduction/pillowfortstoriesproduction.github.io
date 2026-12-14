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
  const boundary = header.offsetHeight + 24;
  let link = entries[0].link;
  for (const entry of entries) {
    if (entry.section.getBoundingClientRect().top > boundary) break;
    link = entry.link;
  }
  const page = document.documentElement;
  if (window.scrollY > 0 && window.scrollY + page.clientHeight >= page.scrollHeight - 2) {
    link = entries[entries.length - 1].link;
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

function updateHeaderHeight() {
  document.documentElement.style.setProperty("--navigation-height", `${header.offsetHeight}px`);
  scheduleUpdate();
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", updateHeaderHeight);
window.addEventListener("pageshow", updateHeaderHeight);
if ("ResizeObserver" in window) {
  new ResizeObserver(updateHeaderHeight).observe(header);
}
updateHeaderHeight();
