console.log("main.js loaded ✅");
(function () {
  const section = document.getElementById("corridor");
  const layers = document.querySelectorAll(".p-layer");
  const spacer = section.querySelector(".scroll-spacer");
  if (!section || !layers.length || !spacer) return;

  // ✅ 推進幅度：你覺得小就加大
  const ZOOM_MAX = 1.55;   // 1.25~1.8 都可
  const DRIFT_Y  = 90;     // 走路推進感（可 0~120）

  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  function update() {
    const rect = section.getBoundingClientRect();
    const total = spacer.offsetHeight - window.innerHeight;
    if (total <= 0) return;

    // section 頂端進入畫面後，開始累積進度
    const traveled = clamp01((-rect.top) / total);

    layers.forEach((layer) => {
      const speed = parseFloat(layer.dataset.speed || "0.5");

      const s = 1 + (ZOOM_MAX - 1) * traveled * speed;
      const y = -traveled * DRIFT_Y * speed;

      layer.style.transform = `translate3d(0, ${y}px, 0) scale(${s})`;
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  update();
})();
