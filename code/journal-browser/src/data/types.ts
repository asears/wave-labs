export type OverlayMode = "none" | "film" | "halftone" | "aged-paper";

export interface VisualizationState {
  fontFamily: "Cinzel" | "IBM Plex Sans" | "UnifrakturCook";
  showFrontMatter: boolean;
  showBackMatter: boolean;
  showIllustrations: boolean;
  overlayMode: OverlayMode;
  animatedInitials: boolean;
  titleInitial: string;
  currentBookPath: string;
}
