import "./styles.css";
import { defaultState } from "./data/defaultState";
import type { VisualizationState } from "./data/types";
import { SceneRenderer } from "./render/SceneRenderer";
import { ControlPanel } from "./ui/ControlPanel";

const stage = document.getElementById("stage");
const panel = document.getElementById("panel");

if (!stage || !panel) {
  throw new Error("App shell elements not found");
}

const renderer = new SceneRenderer(stage);
let state: VisualizationState = { ...defaultState };

const chapterPreview = document.createElement("div");
chapterPreview.className = "chapter-preview";
chapterPreview.innerHTML = `
  <h2>Chapter Preview</h2>
  <p class="initial">modular construction systems are assembled from deterministic content blocks and rendered with configurable historical aesthetics.</p>
  <ul class="meta"></ul>
`;
stage.appendChild(chapterPreview);

const chapterMeta = chapterPreview.querySelector(".meta") as HTMLUListElement;

const setDocumentTypography = (next: VisualizationState): void => {
  document.documentElement.style.setProperty("--display-font", next.fontFamily);
  document.documentElement.style.setProperty("--initial-font", next.animatedInitials ? "'UnifrakturCook'" : next.fontFamily);
  document.documentElement.style.setProperty("--chapter-initial", `'${next.titleInitial}'`);
};

const updateChapterPreview = (next: VisualizationState): void => {
  chapterMeta.innerHTML = [
    `Front matter: ${next.showFrontMatter ? "included" : "excluded"}`,
    `Back matter: ${next.showBackMatter ? "included" : "excluded"}`,
    `Illustrations: ${next.showIllustrations ? "included" : "excluded"}`,
    `Overlay: ${next.overlayMode}`,
    `Book source: ${next.currentBookPath}`
  ]
    .map((row) => `<li>${row}</li>`)
    .join("");
};

const applyState = async (next: VisualizationState): Promise<void> => {
  state = next;
  setDocumentTypography(state);
  updateChapterPreview(state);
  renderer.setOverlay(state.overlayMode);

  try {
    await renderer.loadBookPreview(state.currentBookPath);
  } catch {
    // Keep rendering even if preview texture is missing.
  }
};

new ControlPanel(panel, state, {
  onStateChange: (next) => {
    void applyState(next);
  },
  onBuildPrintBook: () => {
    // UI-only hook to generate deterministic command output.
  }
});

void applyState(state);

const animate = (t: number): void => {
  renderer.animate(t);
  requestAnimationFrame(animate);
};
requestAnimationFrame(animate);
