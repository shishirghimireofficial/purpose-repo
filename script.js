function moveRandomEl(elm) {
  const padding = 16;
  const maxX = Math.max(padding, window.innerWidth - elm.offsetWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - elm.offsetHeight - padding);
  const randomX = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
  const randomY = Math.floor(Math.random() * (maxY - padding + 1)) + padding;

  elm.style.position = "fixed";
  elm.style.left = randomX + "px";
  elm.style.top = randomY + "px";
}

const moveRandom = document.querySelector("#move-random");

if (moveRandom) {
  moveRandom.addEventListener("mouseenter", function (e) {
    moveRandomEl(e.target);
  });

  moveRandom.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveRandomEl(e.target);
  });
}
