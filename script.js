const slider = document.querySelector(".slider");
let next = document.querySelector(".next");
let prev = document.querySelector(".prev");

next.addEventListener("click", () => {
  let slides = document.querySelectorAll(".slides");
  slider.appendChild(slides[0]);
});
prev.addEventListener("click", () => {
  let slides = document.querySelectorAll(".slides");
  slider.prepend(slides[slides.length - 1]);
});
