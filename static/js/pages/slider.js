// ── GALLERY SLIDER ──
const slider = document.getElementById("mainSlider");
const slides = slider ? slider.querySelectorAll(".slide") : [];
const dotsContainer = document.getElementById("sliderDots");
const thumbStrip = document.getElementById("thumbStrip");
const thumbs = thumbStrip ? thumbStrip.querySelectorAll(".thumb") : [];
let current = 0;
let autoTimer;

function goTo(index) {
  slides[current].classList.remove("active");
  thumbs[current]?.classList.remove("active");
  current = (index + slides.length) % slides.length;
  slider.style.transform = `translateX(-${current * 100}%)`;
  slides[current].classList.add("active");
  thumbs[current]?.classList.add("active");
  dotsContainer?.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === current));
  // Scroll thumb into view
  thumbs[current]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
}

function startAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(current + 1), 4500);
}

if (slider && slides.length) {
  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Ir a imagen ${i + 1}`);
    dot.addEventListener("click", () => { goTo(i); startAuto(); });
    dotsContainer?.appendChild(dot);
  });

  document.getElementById("sliderPrev")?.addEventListener("click", () => { goTo(current - 1); startAuto(); });
  document.getElementById("sliderNext")?.addEventListener("click", () => { goTo(current + 1); startAuto(); });

  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => { goTo(+thumb.dataset.index); startAuto(); });
  });

  // Touch/swipe support
  let touchStartX = 0;
  slider.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener("touchend", e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  });

  startAuto();
}

// ── COLOR PICKER ──
const colorOptions = document.querySelectorAll(".color-option");
const colorLabel = document.getElementById("colorLabel");

colorOptions.forEach(opt => {
  opt.addEventListener("click", () => {
    colorOptions.forEach(o => o.classList.remove("active"));
    opt.classList.add("active");
    if (colorLabel) {
      colorLabel.innerHTML = `Color seleccionado: <strong>${opt.dataset.color}</strong>`;
    }
  });
});
