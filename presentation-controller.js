(function attachPresentationController(root) {
  function buildSlides(departments, operationId) {
    const slides = [
      { scopeId: "All", label: "OVERALL" },
      { scopeId: operationId, label: "OPERATION" }
    ];
    const used = new Set(["All", operationId]);

    (departments || []).forEach(value => {
      const scopeId = String(value || "").trim();
      if (!scopeId || used.has(scopeId)) return;
      used.add(scopeId);
      slides.push({ scopeId, label: scopeId.toLocaleUpperCase() });
    });
    return slides;
  }

  function findSlideIndex(slides, scopeId) {
    const index = (slides || []).findIndex(slide => slide.scopeId === scopeId);
    return index >= 0 ? index : 0;
  }

  function getTargetIndex(slides, currentIndex, command) {
    const lastIndex = Math.max(0, (slides || []).length - 1);
    const safeIndex = Math.max(0, Math.min(lastIndex, Number(currentIndex) || 0));
    if (command === "home") return 0;
    if (command === "end") return lastIndex;
    if (command === "next") return Math.min(lastIndex, safeIndex + 1);
    if (command === "previous") return Math.max(0, safeIndex - 1);
    return safeIndex;
  }

  function getCommandForKey(key) {
    if (["ArrowRight", " ", "PageDown"].includes(key)) return "next";
    if (["ArrowLeft", "PageUp", "Backspace"].includes(key)) return "previous";
    if (key === "Home") return "home";
    if (key === "End") return "end";
    if (String(key).toLowerCase() === "f") return "fit";
    if (["+", "="].includes(key)) return "zoomIn";
    if (key === "-") return "zoomOut";
    return null;
  }

  root.PresentationController = Object.freeze({
    buildSlides,
    findSlideIndex,
    getTargetIndex,
    getCommandForKey
  });
})(globalThis);
