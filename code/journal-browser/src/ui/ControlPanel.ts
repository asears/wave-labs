import type { VisualizationState } from "../data/types";

interface ControlCallbacks {
  onStateChange: (nextState: VisualizationState) => void;
  onBuildPrintBook: () => void;
}

export class ControlPanel {
  private state: VisualizationState;

  constructor(host: HTMLElement, initialState: VisualizationState, callbacks: ControlCallbacks) {
    this.state = { ...initialState };
    host.innerHTML = `
      <h1>Journal Browser</h1>
      <p class="lede">Three.js + TypeScript archive viewer with print-ready integration.</p>

      <label>Display Font</label>
      <select id="fontFamily">
        <option value="Cinzel">Cinzel</option>
        <option value="IBM Plex Sans">IBM Plex Sans</option>
        <option value="UnifrakturCook">UnifrakturCook</option>
      </select>

      <label>Overlay Shader</label>
      <select id="overlayMode">
        <option value="none">None</option>
        <option value="film">Film Grain</option>
        <option value="halftone">Halftone</option>
        <option value="aged-paper">Aged Paper</option>
      </select>

      <label class="toggle"><input id="frontMatter" type="checkbox" /> Include front matter</label>
      <label class="toggle"><input id="backMatter" type="checkbox" /> Include back matter</label>
      <label class="toggle"><input id="illustrations" type="checkbox" /> Include illustrations</label>
      <label class="toggle"><input id="animatedInitials" type="checkbox" /> Animated illuminated initials</label>

      <label>Chapter Initial</label>
      <input id="titleInitial" maxlength="1" value="A" />

      <label>Book Preview Path</label>
      <input id="bookPath" value="/books/container-factory-journal-sample.jpg" />

      <button id="buildBook">Build print-ready book command</button>
      <pre id="buildCmd"></pre>
      <p class="hint">Use PowerShell command in repo root, then export cover preview image into public/books/.</p>
    `;

    const setChecked = (id: string, checked: boolean): void => {
      (host.querySelector(`#${id}`) as HTMLInputElement).checked = checked;
    };

    const setValue = (id: string, value: string): void => {
      (host.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement).value = value;
    };

    setValue("fontFamily", initialState.fontFamily);
    setValue("overlayMode", initialState.overlayMode);
    setChecked("frontMatter", initialState.showFrontMatter);
    setChecked("backMatter", initialState.showBackMatter);
    setChecked("illustrations", initialState.showIllustrations);
    setChecked("animatedInitials", initialState.animatedInitials);
    setValue("titleInitial", initialState.titleInitial);
    setValue("bookPath", initialState.currentBookPath);

    const readState = (): VisualizationState => ({
      fontFamily: (host.querySelector("#fontFamily") as HTMLSelectElement).value as VisualizationState["fontFamily"],
      overlayMode: (host.querySelector("#overlayMode") as HTMLSelectElement).value as VisualizationState["overlayMode"],
      showFrontMatter: (host.querySelector("#frontMatter") as HTMLInputElement).checked,
      showBackMatter: (host.querySelector("#backMatter") as HTMLInputElement).checked,
      showIllustrations: (host.querySelector("#illustrations") as HTMLInputElement).checked,
      animatedInitials: (host.querySelector("#animatedInitials") as HTMLInputElement).checked,
      titleInitial: ((host.querySelector("#titleInitial") as HTMLInputElement).value || "A").charAt(0).toUpperCase(),
      currentBookPath: (host.querySelector("#bookPath") as HTMLInputElement).value
    });

    const emitState = (): void => {
      this.state = readState();
      callbacks.onStateChange(this.state);
    };

    host.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("change", emitState);
      el.addEventListener("input", emitState);
    });

    host.querySelector("#buildBook")?.addEventListener("click", () => {
      callbacks.onBuildPrintBook();
      const cmd = [
        "pwsh -ExecutionPolicy Bypass -File .\\print-ready\\container-factory-journal\\publish_to_print.ps1",
        "-OutputDir .\\print-ready\\container-factory-journal\\output",
        this.state.showFrontMatter ? "-IncludeFrontMatter" : "-NoFrontMatter",
        this.state.showBackMatter ? "-IncludeBackMatter" : "-NoBackMatter",
        this.state.showIllustrations ? "-IncludeIllustrations" : "-NoIllustrations"
      ].join(" ");
      (host.querySelector("#buildCmd") as HTMLElement).textContent = cmd;
    });

    emitState();
  }
}
