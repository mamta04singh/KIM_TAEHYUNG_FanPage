// Ensure content is visible immediately (before any animations)
const heroEl = document.querySelector(".hero");
const portraitEl = document.querySelector(".portrait img");
if (heroEl) {
  heroEl.style.opacity = "1";
  heroEl.style.transform = "translateY(0)";
}
if (portraitEl) {
  portraitEl.style.opacity = "1";
  portraitEl.style.transform = "scale(1)";
}

// Safe GSAP usage - only animate if library loads, content already visible
if (window.gsap) {
  const gs = window.gsap;
  // Animate from slightly below/zoomed, but content is already visible
  if (heroEl) {
    gs.from(".hero", {
      y: 20,
      opacity: 0.8,
      duration: 0.7,
      ease: "power2.out",
      delay: 0.1,
    });
  }
  if (portraitEl) {
    gs.from(".portrait img", {
      scale: 0.98,
      opacity: 0.9,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out",
    });
  }

  // Randomly flying airplane icon across the whole page
  const plane = document.querySelector(".flying-icon");
  if (plane) {
    const animatePlane = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = gs.utils.random(0, vw - 80);
      const y = gs.utils.random(40, vh - 120);
      gs.to(plane, {
        duration: gs.utils.random(6, 10),
        x,
        y,
        ease: "power1.inOut",
        onComplete: animatePlane,
      });
    };
    // start near top-left
    gs.set(plane, { x: 20, y: 80 });
    animatePlane();
  }
}

const quoteBox = document.getElementById("quoteBox");
const quoteText = document.getElementById("quoteText");
const quoteSource = document.getElementById("quoteSource");
const quotes = [
  {
    text: '"Purple is the last color of the rainbow. Purple means I will trust and love you for a long time."',
    source: "— V (to ARMY)",
  },
  {
    text: '"Don’t be trapped in someone else’s dream."',
    source: "— V",
  },
  {
    text: '"You can’t just come into someone’s life, make them feel special, and then leave."',
    source: "— V",
  },
];
let quoteIndex = 0;
setInterval(() => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteBox.classList.remove("visible");
  setTimeout(() => {
    quoteText.textContent = quotes[quoteIndex].text;
    quoteSource.textContent = quotes[quoteIndex].source;
    quoteBox.classList.add("visible");
  }, 200);
}, 4000);

const form = document.querySelector("form");
const message = document.getElementById("message");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  if (!email.includes("@") || !email.includes(".")) {
    message.style.color = "#842029";
    message.textContent = "Please enter a valid email.";
    return;
  }
  message.style.color = "#0f5132";
  message.textContent = "Thanks for subscribing! 💜";
  form.reset();
});

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 260 ? "block" : "none";
});
topBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

const fadeEls = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.2 }
);
fadeEls.forEach((el) => observer.observe(el));
