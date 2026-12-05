(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
      menuButton.textContent = isOpen ? "MENU" : "CLOSE";
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "MENU";
    }));
  }

  const revealTargets = document.querySelectorAll(".capability-card,.project-card,.method-step,.chart-card,.contact-panel");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        if (window.anime) {
          window.anime({
            targets: entry.target,
            opacity: [0, 1],
            translateY: [16, 0],
            duration: 650,
            easing: "easeOutCubic"
          });
        } else {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
        }
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((item) => observer.observe(item));
  }

  const chartEl = document.getElementById("workflow-chart");
  if (chartEl && window.echarts) {
    const chart = window.echarts.init(chartEl, null, { renderer: "canvas" });
    chart.setOption({
      animation: !reduceMotion,
      grid: { top: 18, right: 12, bottom: 28, left: 34 },
      tooltip: { trigger: "axis", backgroundColor: "#0d151b", borderColor: "#2e4650", textStyle: { color: "#edf4f5" } },
      xAxis: { type: "category", data: ["W1", "W2", "W3", "W4", "W5", "W6"], axisLine: { lineStyle: { color: "#2e4650" } }, axisTick: { show: false }, axisLabel: { color: "#8a9aa0", fontFamily: "DM Mono", fontSize: 9 } },
      yAxis: { type: "value", min: 0, max: 40, splitNumber: 4, axisLabel: { color: "#8a9aa0", fontFamily: "DM Mono", fontSize: 9 }, splitLine: { lineStyle: { color: "#1a2a31", type: "dashed" } } },
      series: [{ name: "Completed items", type: "bar", data: [12, 18, 16, 25, 29, 34], barWidth: "38%", itemStyle: { color: "#55d8e8", borderRadius: [4, 4, 0, 0] } }]
    });
    window.addEventListener("resize", () => chart.resize());
  }
})();