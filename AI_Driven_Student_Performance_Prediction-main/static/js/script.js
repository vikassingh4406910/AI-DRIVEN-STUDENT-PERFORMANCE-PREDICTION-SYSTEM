document.addEventListener("DOMContentLoaded", () => {
  const panel = document.querySelector(".prediction-card, .results-panel");
  if (panel) {
    panel.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
  const score = document.querySelector(".score-value");
  if (score) {
    const target = Number(score.textContent), start = performance.now();
    const update = now => { const t = Math.min((now - start) / 900, 1); score.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(1); if (t < 1) requestAnimationFrame(update); };
    requestAnimationFrame(update);
  }
});
