# Agent Instructions, Hooks, and Prompts Plan for Backmatter and Deterministic Verification

## Objective
Establish deterministic, auditable agent behavior for:
- backmatter assembly (references, glossary, appendices, bios)
- backpressure checks in TypeScript visualization workflows
- documentation quality verification

## Recommended file layout
- `.github/copilot-instructions.md`
- `.github/instructions/backmatter.instructions.md`
- `.github/prompts/verify-backmatter.prompt.md`
- `.github/prompts/verify-backpressure.prompt.md`
- `.github/hooks/prebuild-verify.json`
- `.github/hooks/postbuild-checks.json`

## Instruction strategy

### Workspace instructions (`copilot-instructions.md`)
- Define non-negotiable quality gates:
  - do not publish if citation keys unresolved
  - do not publish if front/back matter manifests mismatch
  - do not publish if app type checks fail

### File instructions (`backmatter.instructions.md`)
- Apply to:
  - `docs/**/*.md`
  - `print-ready/**/*.md`
  - `code/journal-browser/src/**/*.ts`
- Enforce:
  - canonical section ordering
  - glossary and reference consistency
  - deterministic checklist updates

## Prompt strategy

### `verify-backmatter.prompt.md`
Inputs:
- book profile
- chapter list
- reference map
Output:
- pass/fail matrix with exact missing entries
- deterministic remediation steps

### `verify-backpressure.prompt.md`
Inputs:
- ingest queue metrics
- texture generation plan
- worker concurrency settings
Output:
- safe concurrency thresholds
- fallback strategy if pressure exceeds limits
- bounded retry and cancellation directives

## Hook strategy

### Prebuild hook (`prebuild-verify.json`)
Deterministically run:
1. `npm run typecheck` in `code/journal-browser`
2. chapter/backmatter manifest validation script
3. markdown link/reference check script

Failure action:
- block build and emit concise actionable report.

### Postbuild hook (`postbuild-checks.json`)
Deterministically run:
1. checksum generation for outputs
2. print artifact presence verification
3. visual snapshot validation status check

Failure action:
- mark build as failed and require explicit rerun.

## Deterministic verification matrix
- Type correctness: pass/fail, zero warnings threshold.
- Manifest integrity: all chapters referenced exactly once.
- Backmatter completeness: glossary/references/bios present when required.
- Output integrity: expected files generated with non-zero size.
- Browser preview integrity: default book preview texture loads.

## Backpressure design for TS app
- Hard queue cap for texture tasks.
- Priority lanes:
  - lane A: currently visible pages
  - lane B: next/previous pages
  - lane C: background preload
- Deterministic cancellation on panel setting changes.
- Memory budget checks before high-res render passes.

## Implementation order
1. Create manifest schemas and validation script.
2. Wire prebuild and postbuild hooks.
3. Add verify prompts for recurring audits.
4. Integrate gate results into publish scripts.
5. Add documentation scorecard to release report.
