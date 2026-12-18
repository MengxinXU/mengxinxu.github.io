(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const observer =
    !motion.matches &&
    "IntersectionObserver" in window &&
    new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.5 && !motion.matches) {
            entry.target.play().catch(() => {});
          } else {
            entry.target.pause();
          }
        }
      },
      { threshold: 0.5 }
    );

  for (const button of document.querySelectorAll("[data-publication-toggle]")) {
    const video = button.parentElement.querySelector("video");
    const updateButton = () => {
      const action = video.paused ? "Play" : "Pause";
      button.toggleAttribute("data-playing", !video.paused);
      button.setAttribute("aria-label", `${action} preview: ${button.dataset.publicationToggle}`);
    };

    video.addEventListener("play", updateButton);
    video.addEventListener("pause", updateButton);
    button.addEventListener("click", () => {
      if (observer) observer.unobserve(video);
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });

    updateButton();
    video.controls = false;
    button.hidden = false;
    if (observer) observer.observe(video);
  }
})();
