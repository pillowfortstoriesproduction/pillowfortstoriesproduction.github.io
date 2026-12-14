"use strict";

const scene = document.querySelector("#room-scene");
const plate = document.querySelector("#room-plate");
const controls = document.querySelector("#room-interactions");
const hotspot = document.querySelector("#rabbit-hotspot");
const hello = document.querySelector("#rabbit-hello");
const wiggle = document.querySelector("#rabbit-wiggle");
const motion = document.querySelector("#rabbit-motion");
const message = document.querySelector("#room-message");
const bubble = document.querySelector("#rabbit-bubble");
const bookArt = document.querySelector("#book-art");
const pickupArt = document.querySelector("#pickup-art");
const choices = [...document.querySelectorAll(".rabbit-book-option")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrowScreen = window.matchMedia("(max-width: 720px)");

const books = {
  star: { title: "The Little Star", mark: "✦", color: "#a98ab4" },
  rain: { title: "A Rainy Day", mark: "☂", color: "#7795a9" },
  leaf: { title: "The Lost Leaf", mark: "❧", color: "#8b9b72" }
};
const greetings = ["Hello, friend!", "I saved you a pillow!", "I’m glad you’re here!"];
let greeting = 0;
let actionTimer;
let swapTimer;
let nextBook;
let paused = false;

function announce(text, caption = text) {
  bubble.textContent = text;
  message.textContent = caption;
}

function setBook(key) {
  scene.dataset.book = key;
  bookArt.textContent = books[key].mark;
  for (const choice of choices) {
    choice.setAttribute("aria-pressed", String(choice.dataset.title === key));
  }
}

function finishAction() {
  window.clearTimeout(actionTimer);
  window.clearTimeout(swapTimer);
  if (nextBook) {
    setBook(nextBook);
    announce("A new story!", `The rabbit is now reading ${books[nextBook].title}.`);
    nextBook = undefined;
  }
  for (const control of [hello, wiggle, hotspot, ...choices]) {
    control.removeAttribute("aria-disabled");
  }
  delete scene.dataset.action;
}

function play(action, duration) {
  if (narrowScreen.matches && !paused && !reducedMotion.matches) {
    const frame = scene.getBoundingClientRect();
    const banner = document.querySelector(".top").getBoundingClientRect().bottom;
    if (frame.top < banner || frame.bottom > window.innerHeight) {
      window.scrollBy({ top: frame.top - banner - 8, behavior: "instant" });
    }
  }
  window.clearTimeout(actionTimer);
  delete scene.dataset.action;
  // Repeat the motion even when the same button is pressed twice.
  void scene.offsetWidth;
  scene.dataset.action = action;
  if (!paused && !reducedMotion.matches) {
    actionTimer = window.setTimeout(finishAction, duration);
  }
}

function sayHi() {
  if (nextBook) return;
  announce(greetings[greeting]);
  greeting = (greeting + 1) % greetings.length;
  play("hello", 1750);
}

function wiggleEars() {
  if (nextBook) return;
  announce("Wiggle, wiggle!", "The rabbit wiggles both floppy ears.");
  play("wiggle", 1150);
}

function chooseBook(key) {
  if (key === scene.dataset.book || nextBook) return;
  const book = books[key];
  if (paused || reducedMotion.matches) {
    delete scene.dataset.action;
    setBook(key);
    announce("A new story!", `The rabbit is now reading ${book.title}.`);
    return;
  }

  nextBook = key;
  for (const control of [hello, wiggle, hotspot, ...choices]) {
    control.setAttribute("aria-disabled", "true");
  }
  scene.style.setProperty("--pickup-color", book.color);
  pickupArt.textContent = book.mark;
  announce("One moment…", `The rabbit is reaching for ${book.title}.`);
  play("swap", 1420);
  swapTimer = window.setTimeout(() => setBook(key), 1050);
}

function applyMotionPreference() {
  if (paused || reducedMotion.matches) finishAction();
  const current = paused || reducedMotion.matches;
  scene.classList.toggle("motion-paused", current);
  motion.hidden = reducedMotion.matches;
  motion.setAttribute("aria-pressed", String(current));
}

hello.addEventListener("click", sayHi);
hotspot.addEventListener("click", sayHi);
wiggle.addEventListener("click", wiggleEars);
motion.addEventListener("click", () => {
  paused = !paused;
  applyMotionPreference();
});
for (const choice of choices) {
  choice.addEventListener("click", () => chooseBook(choice.dataset.title));
}
reducedMotion.addEventListener("change", applyMotionPreference);
controls.hidden = false;
hotspot.hidden = false;
applyMotionPreference();

function useCleanBackdrop() {
  if (plate.naturalWidth) scene.classList.add("rabbit-layered");
}
plate.addEventListener("load", useCleanBackdrop);
if (plate.complete) useCleanBackdrop();

if ("IntersectionObserver" in window) {
  const visibility = new IntersectionObserver(([entry]) => {
    scene.classList.toggle("room-visible", entry.isIntersecting);
  });
  visibility.observe(scene);
} else {
  scene.classList.add("room-visible");
}
