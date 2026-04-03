# Print-Ready Toolkit: CLI Reference & Standards

## Professional Book & Journal Publishing Workflow

*For bindable, printable, archival-quality publications*

---

## I. Font & Typography Management

### System Fonts (Cross-Platform Professional)

#### Serif Families (Body Text)
```bash
# Linux: Install high-quality fonts
sudo apt install fonts-liberation fonts-dejavu fonts-garamond

# macOS
brew install font-garamond font-times-nf font-jost font-ibm-plex

# Windows: Microsoft fonts + free alternatives
# Download from: https://fonts.google.com/
# Recommended: Crimson Text, EB Garamond, Merriweather, Libre Baskerville
```

#### Sans-Serif Families (Headers, UI)
```bash
# Professional sans-serif
fonts-source-sans-pro      # Adobe Source Sans Pro
fonts-source-serif-pro     # Adobe Source Serif Pro
fonts-inter                # Inter (modern, neutral)
fonts-jost                 # Jost (geometric, modern)
```

#### Tool: Font List & Kerning Check
```bash
# List installed fonts
fc-list : file family style

# Generate font metrics report
fonttools ttx -f /path/to/font.ttf

# Check kerning pairs
fonttools varLib.feaLib /path/to/feature.fea
```

### Kerning & Letter Spacing Standards

#### Optical Kerning Pairs (Print Production)
```
AV, AW, AY    → -80 units (tight)
VA, WA, YA    → -80 units
To, Ty, Tr    → -60 to -80 units
La, Le, Lo    → -40 to -60 units
```

#### Baseline Spacing (Leading)
```
Body text (10-12pt)     → 1.2-1.5x font size (12-18pt leading)
Captions (8-9pt)        → 1.3x leading (10.4-11.7pt)
Headers (18-36pt)       → 0.9-1.1x (16.2-39.6pt)
Poetry/ragged text      → 1.4-1.6x

Rule: Body leading = body size × 1.3 minimum
```

#### Tracking (Letter Spacing)
```
Headers (large, 28pt+)     → +20 to +50 units
Body text (normal)         → -10 to 0 units (negative = tight)
Caption text               → +5 to +15 units (expand slightly)
Justified text             → +10 to +50 units (paragraph-level)

Tool: Adjust via CSS/YAML or Python:
```

### Typography Config (YAML Template)

```yaml
# typography.yaml - for automated publication generation
fonts:
  body:
    family: "Crimson Text"
    size: 11pt
    weight: 400                    # Regular
    line-height: 1.45
    color: "#1a1a1a"
  
  header_1:
    family: "Jost"
    size: 32pt
    weight: 700                    # Bold
    tracking: 10
    color: "#000000"
  
  header_2:
    family: "Jost"
    size: 24pt
    weight: 600
    tracking: 5
  
  caption:
    family: "Crimson Text"
    size: 9pt
    weight: 400
    style: italic
    line-height: 1.3
    color: "#555555"

spacing:
  paragraph_gap: 0.15in
  section_gap: 0.3in
  line_height_body: 1.45
  margin_top: 1in
  margin_bottom: 0.75in
  margin_left: 0.75in
  margin_right: 0.75in

colors:
  primary: "#000000"
  secondary: "#555555"
  accent: "#0066cc"
  background: "#ffffff"
```

---

## II. Layout & Composition Tools

### Document Generation from YAML/Markdown

#### Tool: Pandoc (Markdown → PDF)
```bash
# Install
brew install pandoc wkhtmltopdf  # macOS
apt install pandoc wkhtmltopdf   # Linux

# Convert with typography settings
pandoc input.md \
  -o output.pdf \
  --pdf-engine=wkhtmltopdf \
  --css styles.css \
  --variable documentclass=book \
  --variable geometry="margin=1in,inner=0.75in,outer=0.75in"

# With metadata
pandoc input.md \
  -o output.pdf \
  --metadata author="Author Name" \
  --metadata date="April 3, 2026" \
  --template=custom_template.tex \
  --toc --toc-depth=2
```

#### Tool: Typst (Modern LaTeX Alternative)
```bash
# Install
curl --proto '=https' --tlsv1.2 -sSLf https://sh.typst.dev | sh

# Typst markup for professional publishing
# typst_template.typ:
```

```typst
#set page(
  paper: "us-letter",
  margin: (left: 0.75in, right: 0.75in, top: 1in, bottom: 0.75in),
  numbering: "1"
)

#set text(
  font: "Crimson Text",
  size: 11pt,
  fill: black
)

#set heading(numbering: "1.1")

#show heading: it => block(width: 100%, [
  #set text(font: "Jost", weight: "bold")
  #it.body
])

= Chapter Title
Lorem ipsum...

== Section
More content...
```

```bash
typst compile typst_template.typ output.pdf
```

#### Tool: Weasyprint (CSS → PDF)
```bash
pip install weasyprint

# Python script for automated PDF generation
# python script:
```

```python
from weasyprint import HTML, CSS

# HTML with CSS
html = HTML('layout.html')
css = CSS('print_styles.css')

# Generate PDF with print settings
html.write_pdf(
    'output.pdf',
    stylesheets=[css],
    page_size='letter',
    margins='0.75in'
)

# Batch processing
import glob
for html_file in glob.glob('chapters/*.html'):
    HTML(html_file).write_pdf(html_file.replace('.html', '.pdf'))
```

### Print-Ready CSS Stylesheet

```css
/* print_styles.css - for professional publication */

@page {
  size: letter;
  margin: 1in 0.75in 0.75in 0.75in;
  @bottom-center {
    content: "Page " counter(page);
    font-size: 10pt;
  }
}

body {
  font-family: 'Crimson Text', serif;
  font-size: 11pt;
  line-height: 1.45;
  color: #1a1a1a;
  orphans: 3;
  widows: 3;
  page-break-inside: avoid;
}

h1, h2, h3 {
  font-family: 'Jost', sans-serif;
  page-break-after: avoid;
  page-break-inside: avoid;
  margin-top: 0.3in;
  margin-bottom: 0.15in;
}

h1 {
  font-size: 32pt;
  font-weight: 700;
  letter-spacing: 10px;
  text-align: left;
}

h2 {
  font-size: 24pt;
  font-weight: 600;
}

h3 {
  font-size: 16pt;
  font-weight: 600;
}

p {
  margin: 0 0 0.15in 0;
  text-align: justify;
}

/* Images for print: 300 DPI minimum */
img {
  max-width: 100%;
  page-break-inside: avoid;
}

/* Tables: print-friendly */
table {
  page-break-inside: avoid;
  border-collapse: collapse;
  margin: 0.2in 0;
}

th, td {
  border: 1px solid #ccc;
  padding: 6pt;
  font-size: 10pt;
}

/* Code blocks */
code, pre {
  font-family: 'Courier New', monospace;
  font-size: 9pt;
  background: #f5f5f5;
  padding: 2pt 4pt;
  page-break-inside: avoid;
}

/* Footnotes */
.footnote {
  font-size: 8pt;
  line-height: 1.2;
  border-top: 1pt solid #ccc;
  margin-top: 0.3in;
  padding-top: 0.1in;
}

/* Cross-references */
a[href] {
  color: #0066cc;
  text-decoration: none;
}

/*  Avoid breaks in sensitive locations */
ul, ol {
  page-break-inside: avoid;
}

li {
  page-break-inside: avoid;
}
```

---

## III. Color Management & Print Profiles

### Color Space Conversion

```bash
# Install ImageMagick for color conversion
brew install imagemagick
apt install imagemagick

# Convert RGB → CMYK for print
convert image_rgb.png -profile sRGB.icc -profile USWebCoatedSWOP.icc image_cmyk.pdf

# Batch RGB to CMYK
for file in *.jpg; do
  convert "$file" -profile sRGB.icc -profile USWebCoatedSWOP.icc CMYK_${file%.*}.pdf
done

# Check ICC profile
identify -verbose image.jpg | grep Profile
```

### Standard PDF Color Profiles

```bash
# Download standard color profiles
# sRGB.icc        (screen color space)
# AdobeRGB.icc    (wider gamut)
# USWebCoatedSWOP.icc (print CMYK standard)
# GRACoL.icc      (coated paper)

wget https://www.adobe.com/downloads/icc/AdobeRGB1998.zip

# Verify PDF embeds color profile
pdfinfo -meta document.pdf
```

### Color Standards for Printing

```yaml
# color_standards.yaml
color_profiles:
  screen: "sRGB"
  print_coated: "USWebCoatedSWOP"
  print_uncoated: "GRACoL"
  offset_lithography: "ISO Coated v2"

standard_colors:
  black: {CMYK: [0, 0, 0, 100], RGB: [0, 0, 0]}
  text_gray: {CMYK: [0, 0, 0, 70], RGB: [90, 90, 90]}
  light_gray: {CMYK: [0, 0, 0, 10], RGB: [230, 230, 230]}
  blue_accent: {CMYK: [100, 60, 0, 0], RGB: [0, 102, 204]}

metadata:
  dpi: 300              # Minimum for print
  color_space: "CMYK"
  bleed: "0.125in"      # 1/8 inch bleed margin
```

---

## IV. Image & Illustration Management

### Resolution Standards

```bash
# Check image DPI
identify -verbose image.jpg | grep Resolution

# Resize to print-ready (300 DPI, letter-size)
# Letter width: 8.5in × 300 DPI = 2550 pixels
# Letter height: 11in × 300 DPI = 3300 pixels

convert image.png -density 300 -resize 2550x3300 print_ready.tiff

# Batch convert with ImageMagick
mogrify -density 300 -format tiff -quality 95 *.jpg

# SVG → PDF for vector illustrations
inkscape --export-filename=illustration.pdf --export-type="pdf" illustration.svg

# Batch SVG conversion
for file in *.svg; do
  inkscape --export-filename=${file%.svg}.pdf --export-type="pdf" "$file"
done
```

### Illustration Management

```bash
# Directory structure
illustrations/
├── svg_editable/           # Source vector files
│   ├── figure_01_network.drawio.svg
│   ├── figure_02_timeline.svg
│   └── figure_03_architecture.svg
├── pdf_print/              # Print-ready PDFs
│   ├── figure_01_network.pdf
│   ├── figure_02_timeline.pdf
│   └── figure_03_architecture.pdf
└── metadata.json           # Illustration index

# metadata.json template
{
  "illustrations": [
    {
      "id": "fig_01",
      "title": "Network Topology",
      "source": "svg_editable/figure_01_network.drawio.svg",
      "print_file": "pdf_print/figure_01_network.pdf",
      "dpi": 300,
      "color_space": "CMYK",
      "bleed": "0.125in",
      "caption": "Illustration description",
      "credit": "Author"
    }
  ]
}
```

### Tool: DrawIO to Print-Ready

```bash
# Install DrawIO CLI
npm install -g @jgraph/drawio-desktop-offline

# Convert DrawIO → SVG → PDF
drawio --export --format svg --output illustration.svg diagram.drawio
inkscape illustration.svg --export-filename=illustration.pdf

# Batch process
for file in *.drawio; do
  drawio --export --format svg --output ${file%.drawio}.svg "$file"
  inkscape ${file%.drawio}.svg --export-filename=${file%.drawio}.pdf
done
```

### Citation & Reference Management

```bash
# BibTeX for academic citations
# references.bib:

@article{Shannon1948,
  author = {Shannon, Claude E.},
  title = {A Mathematical Theory of Communication},
  journal = {Bell System Technical Journal},
  year = {1948},
  volume = {27},
  pages = {379--423}
}

@inproceedings{Black1934,
  author = {Black, Harold S.},
  title = {Stabilized Feedback Amplifiers},
  booktitle = {Bell System Technical Journal},
  year = {1934},
  volume = {13},
  issue = {1},
  pages = {1--18}
}
```

```bash
# Generate bibliography with BibTeX
bibtex document.aux
pdflatex document.tex

# Or use pandoc's citeproc (Markdown workflow)
pandoc --citeproc --bibliography=references.bib document.md -o output.pdf
```

### CSL Citation Formatting

```yaml
# chicago-notes.csl (Chicago Manual of Style, Notes)
# Download: https://github.com/citation-style-language/styles

# Use with pandoc:
# pandoc --citeproc --bibliography=refs.bib --csl=chicago-notes.csl doc.md

# Footnote format in Markdown:
# See @Shannon1948 for more.^[See Shannon (1948) for more.]
```

---

## V. Kerning & Typography Fine-Tuning

### Advanced Kerning (FontTools)

```python
# python_kerning_adjustment.py
from fontTools import ttLib
from fontTools.feaLib.builder import Builder

# Load font
font = ttLib.TTFont("Crimson Text Regular.ttf")

# Access GPOS (kerning) table
gpos = font['GPOS']

# Adjust specific pairs
# Example: Tighten "AV" pair
# (requires manual feature file editing)

# Export feature code
font.saveXML('font_features.xml')
```

```fea
# font_features.fea - Feature file for kerning
feature kern {
  # Optical pairs for 1950s-inspired design
  pos A V -80;
  pos A W -80;
  pos A Y -80;
  pos T o -80;
  pos T y -60;
  pos V A -80;
  pos W A -80;
  pos Y A -80;
  
  # Ligatures optional
  sub f i by f_i;
  sub f l by f_l;
} kern;
```

```bash
# Compile feature file into font
feaLib.builder.build(font, "font_features.fea")
font.save("Crimson_Text_Regular_tuned.ttf")
```

---

## VI. Binding & Print Production Format

### 8.5×11 Dual-Sided Printing (Bindable Draft)

```bash
# Two-page spreads on 11×17 (tabloid)
# Then folded and saddle-stitched or side-stitched

# Page setup in print template
pdftk.exe multi_page_document.pdf cat 1-endeast shuffle output spreads.pdf

# Or use LaTeX for imposition
# Main document compiles to spreads.pdf
# Then send to print shop with:
# - Bleed: 0.125in on all sides
# - Color profile: CMYK USWebCoatedSWOP
# - Paper: 60lb glossy or matte
# - Binding: Side-stitch or perfect-bound

# Verify page geometry
pdfinfo spreads.pdf
```

### Pre-Print Checklist

```yaml
preflight_checklist:
  - name: "Color Space"
    verify: "All images CMYK"
    tool: "identify -verbose | grep Colorspace"
  
  - name: "Resolution"
    verify: "≥300 DPI"
    tool: "identify -verbose | grep Resolution"
  
  - name: "Fonts"
    verify: "All fonts embedded"
    tool: "pdffonts document.pdf"
  
  - name: "Bleeds"
    verify: "0.125in on all edges"
    tool: "pdfinfo document.pdf"
  
  - name: "Margins"
    verify: "0.75in minimum"
    action: "Check print template"
  
  - name: "Page Size"
    verify: "Letter (8.5×11) or tabloid (11×17)"
    tool: "pdfinfo document.pdf"
  
  - name: "Transparency"
    verify: "No transparency (flatten if present)"
    tool: "Acrobat Pro or use ImageMagick flatten"
```

---

## VII. CLI Workflow Script (Complete Pipeline)

```bash
#!/bin/bash
# publish_to_print.sh - Complete pipeline from Markdown to print-ready PDF

set -e

# Configuration
SOURCE_DIR="source"
OUTPUT_DIR="print_ready"
METADATA_FILE="metadata.yaml"
BIB_FILE="references.bib"
CSS_FILE="print_styles.css"

echo "🖨️  Publishing Pipeline Started"

# Step 1: Validate source files
echo "1️⃣  Validating source files..."
[ -d "$SOURCE_DIR" ] || { echo "Source directory not found"; exit 1; }
[ -f "$METADATA_FILE" ] || { echo "Metadata file not found"; exit 1; }

# Step 2: Clean output directory
rm -rf "$OUTPUT_DIR"
mkdir -p "$OUTPUT_DIR"

# Step 3: Convert SVG illustrations to PDF
echo "2️⃣  Processing illustrations..."
mkdir -p "$OUTPUT_DIR/illustrations"
for svg in illustrations/svg_editable/*.svg; do
  base=$(basename "$svg" .svg)
  inkscape "$svg" --export-filename="$OUTPUT_DIR/illustrations/${base}.pdf"
  echo "   ✓ Converted $base"
done

# Step 4: Convert RGB images to CMYK
echo "3️⃣  Converting images to CMYK..."
for img in illustrations/raster/*.jpg; do
  base=$(basename "$img")
  convert "$img" \
    -density 300 \
    -profile sRGB.icc \
    -profile USWebCoatedSWOP.icc \
    "$OUTPUT_DIR/illustrations/${base%.*}_cmyk.jpg"
  echo "   ✓ Converted $base"
done

# Step 5: Generate main document
echo "4️⃣  Generating document..."
pandoc \
  --citeproc \
  --bibliography="$BIB_FILE" \
  --csl=chicago-notes.csl \
  --pdf-engine=weasyprint \
  --css="$CSS_FILE" \
  -o "$OUTPUT_DIR/document_draft.pdf" \
  "$SOURCE_DIR"/*.md

# Step 6: Create spreads (for 11×17 printing)
echo "5️⃣  Creating spreads for binding..."
pdfbook2 --paper=letter "$OUTPUT_DIR/document_draft.pdf" \
  --output="$OUTPUT_DIR/document_spreads.pdf"

# Step 7: Verify output
echo "6️⃣  Running preflight checks..."
pdfinfo "$OUTPUT_DIR/document_spreads.pdf"
pdffonts "$OUTPUT_DIR/document_spreads.pdf" | head -10

# Step 8: Generate metadata
echo "7️⃣  Generating metadata..."
cat > "$OUTPUT_DIR/PRINTSPEC.txt" << EOF
=== PRINT SPECIFICATIONS ===
Page Size: Letter (8.5" × 11")
Orientation: Portrait
Color Space: CMYK
Resolution: 300 DPI
Bleed: 0.125 inches (all sides)
Margins: 0.75in
Paper: 60lb Glossy or Matte
Binding: Side-stitch or perfect-bound
Font Embedding: Full

Files:
- document_draft.pdf       (single pages)
- document_spreads.pdf     (ready for imposition)
- illustrations/           (300 DPI CMYK PDF)

Generated: $(date)
EOF

echo "✅ Publishing complete!"
echo "📁 Output: $OUTPUT_DIR/"
ls -lh "$OUTPUT_DIR/"
```

---

## VIII. References & Professional Tools

### Essential CLI Tools

```bash
# Install print production tools (macOS)
brew install ghostscript imagemagick poppler-utils pdftk pandoc inkscape

# Install (Ubuntu/Debian)
apt-get install ghostscript imagemagick poppler-utils pdftk pandoc inkscape weasyprint

# Install (Windows - via WSL or native)
# Use Chocolatey:
choco install ghostscript imagemagick pandoc inkscape

# Python tools
pip install weasyprint pdf2image fonttools pillow
```

### Font Resources

- **Google Fonts**: https://fonts.google.com/ (Open-source, web + print)
- **Adobe Fonts**: https://fonts.adobe.com/ (Professional library)
- **Font Squirrel**: https://www.fontsquirrel.com/ (Curated, licensed)
- **League of Moveable Type**: https://www.theleagueofmoveabletype.com/ (Indie fonts)

### Color Profiles

- **sRGB.icc** (standard web color)
- **USWebCoatedSWOP.icc** (print standard for coated stock)
- **GRACoL.icc** (alternative coated paper profile)

### Typography & Design References

- Tufte, Edward R. *The Visual Display of Quantitative Information*
- Bringhurst, Robert. *The Elements of Typographic Style*
- Spiekermann, Erik & Ginger, E.M. *Stop Stealing Sheep*
- Chicago Manual of Style, 17th Edition

### Standards & Specifications

- **ISO 12647-2**: Print production standards (CMYK)
- **ISO 13655**: Spectral measurement of CMYK color patches
- **PDF/X-1a:2003**: Exchange standard for print-ready PDFs
- **ANSI/SMPTE**: Standards for color reproduction

---

## IX. Batch Processing Template

```bash
#!/bin/bash
# batch_typography_workflow.sh

# Process multiple chapters with consistent typography

CHAPTERS_DIR="chapters"
OUTPUT_DIR="output"
TEMPLATE="template.tex"
CSS="print_styles.css"

mkdir -p "$OUTPUT_DIR"

for chapter in "$CHAPTERS_DIR"/*.md; do
  chapter_name=$(basename "$chapter" .md)
  
  echo "Processing: $chapter_name"
  
  # Pandoc with consistent typography
  pandoc "$chapter" \
    --template="$TEMPLATE" \
    --css="$CSS" \
    --pdf-engine=weasyprint \
    --metadata=author:"Your Name" \
    --metadata=date:"$(date +%B\ %d,\ %Y)" \
    -o "$OUTPUT_DIR/${chapter_name}.pdf"
  
  echo "  ✓ Generated $OUTPUT_DIR/${chapter_name}.pdf"
done

# Combine into single document
pdfunite "$OUTPUT_DIR"/*.pdf "$OUTPUT_DIR/COMPLETE_DOCUMENT.pdf"
echo "✅ Complete document: $OUTPUT_DIR/COMPLETE_DOCUMENT.pdf"
```

---

## Summary

**For professional, print-ready publications use:**

1. **Markdown + Pandoc** for content authoring
2. **Weasyprint or Typst** for PDF generation
3. **ImageMagick** for image color/resolution conversion
4. **Inkscape** for SVG to print-ready PDF
5. **YAML** for typography metadata
6. **BibTeX** for citations
7. **Preflight checks** before sending to printer

**Standards to maintain:**
- 300 DPI minimum
- CMYK color space for print
- 0.75–1in margins
- 1.3–1.5x leading for body text
- Embedded fonts all included in PDF

This toolkit enables reproducible, professional publication production suitable for coffee-table books, research journals, and bindable drafts.
