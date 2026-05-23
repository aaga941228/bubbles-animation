import "./style.css";

const container = document.querySelector("#bubbles-container")!;

const createBubble = () => {
  const div = document.createElement("div");
  const size = Math.random() * 20 + 30;

  div.classList.add("bubble");
  div.style.left = `${Math.random() * 100}%`;
  div.style.width = `${size}px`;
  div.style.height = `${size}px`;
  div.style.animationName = "moveUp";
  div.style.animationDuration = `${Math.random() * 2 + 5}s`;

  container.appendChild(div);

  div.addEventListener("animationend", () => {
    div.remove();
  });
};

window.addEventListener("DOMContentLoaded", () => {
  setInterval(createBubble, 500);
});
