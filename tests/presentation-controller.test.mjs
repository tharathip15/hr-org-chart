import test from "node:test";
import assert from "node:assert/strict";

await import("../presentation-controller.js");
const controller = globalThis.PresentationController;

test("builds Overview, Operation, then unique departments in supplied order", () => {
  assert.deepEqual(controller.buildSlides(
    ["Marketing", "Finance", "Marketing", ""],
    "__operation__"
  ), [
    { scopeId: "All", label: "OVERALL" },
    { scopeId: "__operation__", label: "OPERATION" },
    { scopeId: "Marketing", label: "MARKETING" },
    { scopeId: "Finance", label: "FINANCE" }
  ]);
});

test("finds the selected scope and falls back to Overview", () => {
  const slides = controller.buildSlides(["HR"], "__operation__");
  assert.equal(controller.findSlideIndex(slides, "HR"), 2);
  assert.equal(controller.findSlideIndex(slides, "Missing"), 0);
});

test("navigation commands clamp and never wrap", () => {
  const slides = controller.buildSlides(["HR"], "__operation__");
  assert.equal(controller.getTargetIndex(slides, 0, "previous"), 0);
  assert.equal(controller.getTargetIndex(slides, 0, "next"), 1);
  assert.equal(controller.getTargetIndex(slides, 1, "home"), 0);
  assert.equal(controller.getTargetIndex(slides, 1, "end"), 2);
  assert.equal(controller.getTargetIndex(slides, 2, "next"), 2);
});

test("maps PowerPoint-style keys to presentation commands", () => {
  assert.equal(controller.getCommandForKey("ArrowRight"), "next");
  assert.equal(controller.getCommandForKey(" "), "next");
  assert.equal(controller.getCommandForKey("PageDown"), "next");
  assert.equal(controller.getCommandForKey("ArrowLeft"), "previous");
  assert.equal(controller.getCommandForKey("PageUp"), "previous");
  assert.equal(controller.getCommandForKey("Backspace"), "previous");
  assert.equal(controller.getCommandForKey("Home"), "home");
  assert.equal(controller.getCommandForKey("End"), "end");
  assert.equal(controller.getCommandForKey("f"), "fit");
  assert.equal(controller.getCommandForKey("+"), "zoomIn");
  assert.equal(controller.getCommandForKey("="), "zoomIn");
  assert.equal(controller.getCommandForKey("-"), "zoomOut");
  assert.equal(controller.getCommandForKey("Enter"), null);
});
