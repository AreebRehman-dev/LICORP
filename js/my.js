
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.setAttribute("lang", "en");
});

const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);


const cards = document.querySelectorAll(".features-card");

cards.forEach((card) => {
  const button = card.querySelector(".features-expand-btn");
  const featuresHoverContent = card.querySelector(
    ".features-hover-content"
  );

  button.addEventListener("click", () => {
    console.log(featuresHoverContent.style.display);
    if (featuresHoverContent.style.display === "none") {
      button.classList.add("active");
      console.log("added");
    } else {
      button.classList.remove("active");
      console.log("down");
    }
  });
});


const cursor = document.querySelector(".cursor");

// document.addEventListener("mousemove", (e) => {
//   cursor.style.left = `${e.clientX}px`;
//   cursor.style.top = `${e.clientY}px`;
// });

const buttons = document.querySelectorAll("button, .button-class");
buttons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    console.log("Button hovered!");
    cursor.classList.add("cursor--hover");
  });

  button.addEventListener("mouseleave", () => {
    cursor.classList.remove("cursor--hover");
  });
});
