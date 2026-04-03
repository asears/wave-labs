# Three.js + WASM Visualization and Journal Browsing Roadmap

## Goals
- Browse journal timeline and year nodes interactively.
- Render print-ready artifacts directly in the browser.
- Provide deterministic checks for data integrity and document quality.
- Support extensible visual modes (historical, technical, narrative, forecast).

## Phase Plan

## Phase 1 (Current)
- Three.js TypeScript scaffold with book viewer.
- Shader overlays: film, halftone, aged-paper.
- Control panel for font/front-back matter/illustrations/animated initials.
- Deterministic print command generation in UI.

## Phase 2
- Add timeline graph with selectable year nodes (1922-1983).
- Load yearly analysis markdown metadata as graph data.
- Add search bar and filter chips (era, domain, landmark).
- Add citation edge rendering with weighted strokes.

## Phase 3
- WASM search/index engine for low-latency local browsing.
- WASM PDF/page raster path to texture mapping.
- Deterministic schema validation before rendering.
- Background worker for ingestion and cache compaction.

## Phase 4
- Book builder in-app:
  - choose front matter blocks
  - choose back matter blocks
  - choose illustration sets
  - choose font packs and chapter initial style
- Render generated artifacts and preview in scene immediately.
- Export profile for shell build scripts.

## Deterministic Verification Targets
- TypeScript strict mode checks pass.
- Content manifest hash matches source file set.
- Chapter order and page template constraints validated.
- Backmatter references are complete and non-duplicate.
- Rendering snapshot checks for overlay and initial-letter animation.

## Data Contracts
- `year.json`: year, era, papers, tags, impact score.
- `book-profile.json`: front matter, back matter, illustrations, fonts.
- `render-manifest.json`: versioned map from source docs to preview assets.

## Backpressure Controls
- Queue size limits for texture generation and ingest tasks.
- Worker retry policy with deterministic retry count.
- Guardrails for oversized books and high-res texture bursts.
- Incremental rendering fallback when memory pressure is detected.

## Quality Gates
- Gate 1: Lint and type checks.
- Gate 2: Manifest validation and chapter graph check.
- Gate 3: Visual regression snapshots.
- Gate 4: Print-build dry run and output checksum.

## Immediate next coding tasks
1. Add timeline nodes and camera transitions.
2. Add JSON ingest pipeline for yearly files.
3. Add WASM placeholder worker interface.
4. Add profile import/export controls.
5. Add overlay/shader presets per era.
