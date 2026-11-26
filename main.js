const track = document.querySelector(".slider .track");
const total = track.children.length - 1;
let index = 0;
let timer;

function show(animate = true) {
  track.style.transition = animate ? "transform 0.6s ease" : "none";
  track.style.transform = `translateX(-${index * 100}%)`;
}

function next() {
  index++;
  show();
  if (index === total) {
    setTimeout(() => {
      index = 0;
      show(false);
    }, 600);
  }
}

function prev() {
  index = (index - 1 + total) % total;
  show();
}

function start() {
  timer = setInterval(next, 4000);
}

function reset() {
  clearInterval(timer);
  start();
}

document.querySelector(".next").addEventListener("click", () => {
  next();
  reset();
});

document.querySelector(".prev").addEventListener("click", () => {
  prev();
  reset();
});

start();