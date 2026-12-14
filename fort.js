"use strict";

const scene = document.querySelector("#room-scene");
const rabbit = document.querySelector("#rabbit");
const greetingButton = document.querySelector("#rabbit-greet");
const lightsButton = document.querySelector("#fairy-lights");
const message = document.querySelector("#room-message");
const story = document.querySelector("#story-page");
const pageCount = document.querySelector("#page-count");
const turnPage = document.querySelector("#turn-page");

const greetings = [
  "Hello, friend! I saved you a pillow.",
  "The rabbit wiggles its ears. Is it time for a story?",
  "The rabbit gives a tiny hop. I’m glad you’re here!"
];
const pages = [
  "A little star peeked through the quilt.",
  "The rabbit lifted a corner. Come in, little star.",
  "The star settled beside the book. The fort felt warm and bright."
];
let greeting = 0;
let page = 0;
let hop;

function sayHello() {
  message.textContent = greetings[greeting];
  greeting = (greeting + 1) % greetings.length;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  hop?.cancel();
  hop = rabbit.querySelector("img").animate([
    { transform: "translateY(0) rotate(0)" },
    { transform: "translateY(-16%) rotate(-8deg)", offset: 0.36 },
    { transform: "translateY(0) rotate(6deg)", offset: 0.73 },
    { transform: "translateY(0) rotate(0)" }
  ], { duration: 620, easing: "ease-in-out" });
}

rabbit.addEventListener("click", sayHello);
greetingButton.addEventListener("click", sayHello);

lightsButton.addEventListener("click", () => {
  const dimmed = scene.classList.toggle("dimmed");
  lightsButton.setAttribute("aria-pressed", String(dimmed));
  message.textContent = dimmed ? "The fairy lights soften to a sleepy glow." : "The fairy lights are bright again.";
});

turnPage.addEventListener("click", () => {
  page = (page + 1) % pages.length;
  story.textContent = pages[page];
  pageCount.textContent = `Page ${page + 1} of ${pages.length}`;
  turnPage.textContent = page === pages.length - 1 ? "Read again ↺" : "Turn the page →";
});

rabbit.hidden = false;
document.querySelector("#room-controls").hidden = false;
document.querySelector("#mini-book-controls").hidden = false;
