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

const setDocumentTypography = (next: VisualizationState): void => {
  document.documentElement.style.setProperty("--display-font", next.fontFamily);
  document.documentElement.style.setProperty("--initial-font", next.animatedInitials ? "'UnifrakturCook'" : next.fontFamily);
  document.documentElement.style.setProperty("--chapter-initial", `'${next.titleInitial}'`);
};

const applyState = async (next: VisualizationState): Promise<void> => {
  state = next;
  setDocumentTypography(state);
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
