const halo = document.querySelector(".cursor-halo");
const core = document.querySelector(".cursor-core");
const reveals = document.querySelectorAll(".reveal");
const magneticItems = document.querySelectorAll(".magnetic, a, button");
const contactForm = document.querySelector(".contact-form");

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let haloX = targetX;
let haloY = targetY;
let coreX = targetX;
let coreY = targetY;

function renderCursor() {
  haloX += (targetX - haloX) * 0.075;
  haloY += (targetY - haloY) * 0.075;
  coreX += (targetX - coreX) * 0.28;
  coreY += (targetY - coreY) * 0.28;

  halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0)`;
  core.style.transform = `translate3d(${coreX}px, ${coreY}px, 0)`;

  requestAnimationFrame(renderCursor);
}

window.addEventListener("pointermove", (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
  document.body.classList.add("cursor-ready");
});

magneticItems.forEach((item) => {
  item.addEventListener("pointerenter", () => document.body.classList.add("cursor-hover"));
  item.addEventListener("pointerleave", () => {
    document.body.classList.remove("cursor-hover");
    item.style.transform = "";
  });

  item.addEventListener("pointermove", (event) => {
    if (!item.classList.contains("magnetic")) return;

    const bounds = item.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    item.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((item) => observer.observe(item));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  const originalText = button.textContent;

  button.textContent = "Studio call requested";
  button.style.boxShadow = "0 0 74px rgba(243, 201, 105, 0.42)";

  setTimeout(() => {
    button.textContent = originalText;
    button.style.boxShadow = "";
    contactForm.reset();
  }, 2600);
});

renderCursor();
