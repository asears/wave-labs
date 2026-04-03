# Three.js Journal Browser (TypeScript)

This app provides a visualization and browsing interface for journal artifacts with:
- Three.js scene rendering
- Shader overlays (film, halftone, aged paper)
- Configurable fonts and chapter initials
- Front/back matter and illustration toggles
- Deterministic command generation for print-ready build flow

## Run

```powershell
cd code/journal-browser
npm install
npm run dev
```

## Build

```powershell
npm run build
npm run preview
```

## Existing feature set

- Book surface preview texture loading from `public/books/`
- Overlay shader pipeline in `src/render/OverlayShader.ts`
- UI controls for:
  - font changes
  - front/back matter inclusion flags
  - illustration inclusion
  - animated illuminated initials
- Print-ready command generation in control panel

## Planned WASM integrations

- PDF-to-texture page rasterization using a WASM renderer
- On-device indexing for fast journal search (WASM sqlite/search engine)
- Deterministic validation pass in-browser before export

## Planned quality hooks

- Prebuild script to validate metadata and chapter map
- Type-checked schema for front matter/back matter templates
- Snapshot tests for visual overlays and illuminated initials
