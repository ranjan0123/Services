const text = "That Drive Real Business Growth";
let index = 0;

function typeEffect() {
  const element = document.querySelector(".growth-text");
  element.textContent = text.slice(0, index);
  index++;

  if (index <= text.length) {
    setTimeout(typeEffect, 50);
  }
}

typeEffect();