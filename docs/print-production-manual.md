# Print Production Manual (Shell + PowerShell)

This manual documents deterministic and manual steps for producing print artifacts from the container factory journal.

## Source Tool Links
- Pandoc: https://pandoc.org/installing.html
- WeasyPrint: https://weasyprint.readthedocs.io/en/stable/first_steps.html
- Inkscape: https://inkscape.org/release/
- Ghostscript: https://ghostscript.com/releases/index.html
- ImageMagick: https://imagemagick.org/script/download.php
- Typst: https://typst.app/docs/

## Files used
- `print-ready/container-factory-journal/journal_main.md`
- `print-ready/container-factory-journal/styles-1950s.css`
- `print-ready/container-factory-journal/illustrations.svg`
- `print-ready/container-factory-journal/metadata.yaml`

## Fast path (PowerShell)

```powershell
cd C:\projects\ai\wave-labs
pwsh -ExecutionPolicy Bypass -File .\print-ready\container-factory-journal\publish_to_print.ps1 `
  -OutputDir .\print-ready\container-factory-journal\output `
  -IncludeFrontMatter -IncludeBackMatter -IncludeIllustrations
```

### Optional flags
- `-NoFrontMatter`
- `-NoBackMatter`
- `-NoIllustrations`

## Fast path (Bash)

```bash
cd /c/projects/ai/wave-labs/print-ready/container-factory-journal
bash ./publish_to_print.sh ./output
```

## Manual deterministic steps

## 1. Validate toolchain

```powershell
pandoc --version
weasyprint --version
gs --version
inkscape --version
```

## 2. Markdown -> HTML

```powershell
pandoc .\print-ready\container-factory-journal\journal_main.md `
  --from markdown --to html5 --standalone --toc --toc-depth 2 `
  --css .\print-ready\container-factory-journal\styles-1950s.css `
  --output .\print-ready\container-factory-journal\output\journal.tmp.html
```

## 3. HTML -> Digital PDF

```powershell
weasyprint --base-url .\print-ready\container-factory-journal --media-type print `
  .\print-ready\container-factory-journal\output\journal.tmp.html `
  .\print-ready\container-factory-journal\output\Container-Factory-Journal-DIGITAL.pdf
```

## 4. Convert to print-ready PDF

```powershell
gs -q -dNOPAUSE -dBATCH -sDEVICE=pdfwrite `
  -sOutputFile=.\print-ready\container-factory-journal\output\Container-Factory-Journal-PRINT-READY.pdf `
  .\print-ready\container-factory-journal\output\Container-Factory-Journal-DIGITAL.pdf
```

## 5. Generate EPUB

```powershell
pandoc .\print-ready\container-factory-journal\journal_main.md --from markdown --to epub3 `
  --toc --toc-depth 2 --output .\print-ready\container-factory-journal\output\Container-Factory-Journal.epub
```

## 6. Deterministic verification checklist
- Verify files exist and are non-zero size.
- Confirm expected artifact names.
- Confirm the build profile flags are present in `build-profile.json`.
- Confirm `BUILD_REPORT.txt` exists.

## 7. Publish preview into Three.js app
- Copy or export a representative page image to:
  - `code/journal-browser/public/books/container-factory-journal-sample.svg` (or PNG/JPG)
- Run app and load path in the control panel.

## Deterministic commands for CI

```powershell
pwsh -ExecutionPolicy Bypass -File .\print-ready\container-factory-journal\publish_to_print.ps1 -OutputDir .\print-ready\container-factory-journal\output
if (!(Test-Path .\print-ready\container-factory-journal\output\Container-Factory-Journal-PRINT-READY.pdf)) { throw "Missing print-ready PDF" }
if (!(Test-Path .\print-ready\container-factory-journal\output\BUILD_REPORT.txt)) { throw "Missing build report" }
```
