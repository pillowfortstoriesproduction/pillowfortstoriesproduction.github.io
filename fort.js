"use strict";

const scene = document.querySelector("#room-scene");
const message = document.querySelector("#room-message");
const choices = document.querySelector("#room-choices");
const hotspots = document.querySelector("#room-hotspots");
const activities = [...document.querySelectorAll("[data-activity]")];
const lightsLabel = document.querySelector("#lights-label");
const book = document.querySelector("#mini-book");
const story = document.querySelector("#story-page");
const pagePicture = document.querySelector("#page-picture");
const pageCount = document.querySelector("#page-count");
const turnPage = document.querySelector("#turn-page");

const greetings = [
  "Hello, friend! I saved you a pillow.",
  "Did you see me blink? There’s a little story beside me.",
  "I’m glad you came back. Shall we read together?"
];
const pages = [
  { art: "✦", text: "A little star peeked through the quilt." },
  { art: "☾", text: "The rabbit lifted a corner. Come in, little star." },
  { art: "♡", text: "The star settled beside the book. The fort felt warm and bright." }
];
let nextGreeting = 0;
let page = 0;

function playEffect(name) {
  scene.classList.remove(name);
  // Restart the animation when a visitor chooses the same activity again.
  void scene.offsetWidth;
  scene.classList.add(name);
}

function sayHello() {
  message.textContent = greetings[nextGreeting];
  nextGreeting = (nextGreeting + 1) % greetings.length;
  playEffect("rabbit-awake");
}

function toggleLights() {
  const dimmed = scene.classList.toggle("dimmed");
  for (const control of activities.filter((item) => item.dataset.activity === "lights")) {
    control.setAttribute("aria-pressed", String(dimmed));
  }
  lightsLabel.textContent = dimmed ? "Brighten the lights" : "Dim the lights";
  message.textContent = dimmed ? "The fort is sleepy now. Look for the glowing little lights." : "The lights are bright again. Can you find them above the rabbit?";
  playEffect("lights-twinkle");
}

function openBook() {
  book.hidden = false;
  for (const control of activities.filter((item) => item.dataset.activity === "book")) {
    control.setAttribute("aria-expanded", "true");
  }
  message.textContent = "The rabbit opens The Little Star. Turn a page when you’re ready.";
  playEffect("book-open");
  turnPage.focus({ preventScroll: true });
  book.scrollIntoView({ block: "nearest" });
}

function nextPage() {
  page = (page + 1) % pages.length;
  story.textContent = pages[page].text;
  pagePicture.textContent = pages[page].art;
  pageCount.textContent = `Page ${page + 1} of ${pages.length}`;
  turnPage.textContent = page === pages.length - 1 ? "Read again ↺" : "Turn the page →";
  if (page === pages.length - 1) {
    message.textContent = "The rabbit smiles. What would you say to the little star?";
    playEffect("rabbit-awake");
  } else {
    playEffect("book-open");
  }
}

const handlers = { rabbit: sayHello, lights: toggleLights, book: openBook };
for (const control of activities) {
  control.addEventListener("click", handlers[control.dataset.activity]);
}
turnPage.addEventListener("click", nextPage);
choices.hidden = false;
hotspots.hidden = false;
