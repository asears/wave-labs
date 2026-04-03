param(
  [string]$OutputDir = ".\output",
  [switch]$IncludeFrontMatter,
  [switch]$NoFrontMatter,
  [switch]$IncludeBackMatter,
  [switch]$NoBackMatter,
  [switch]$IncludeIllustrations,
  [switch]$NoIllustrations
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$markdown = Join-Path $root "journal_main.md"
$css = Join-Path $root "styles-1950s.css"
$svg = Join-Path $root "illustrations.svg"
$metadata = Join-Path $root "metadata.yaml"

if (-not (Test-Path $OutputDir)) {
  New-Item -Path $OutputDir -ItemType Directory -Force | Out-Null
}

$cfg = [ordered]@{
  includeFrontMatter = $IncludeFrontMatter.IsPresent -and -not $NoFrontMatter.IsPresent
  includeBackMatter = $IncludeBackMatter.IsPresent -and -not $NoBackMatter.IsPresent
  includeIllustrations = $IncludeIllustrations.IsPresent -and -not $NoIllustrations.IsPresent
}

$cfgPath = Join-Path $OutputDir "build-profile.json"
$cfg | ConvertTo-Json | Set-Content -Path $cfgPath -Encoding utf8

function Test-Tool {
  param([string]$Name)
  return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

$tools = [ordered]@{
  pandoc = Test-Tool "pandoc"
  weasyprint = Test-Tool "weasyprint"
  inkscape = Test-Tool "inkscape"
  gs = Test-Tool "gs"
}

$toolsPath = Join-Path $OutputDir "tool-availability.json"
$tools | ConvertTo-Json | Set-Content -Path $toolsPath -Encoding utf8

if (-not $tools.pandoc) {
  throw "pandoc is required. Install from https://pandoc.org/installing.html"
}

$tempHtml = Join-Path $OutputDir "journal.tmp.html"
$printPdf = Join-Path $OutputDir "Container-Factory-Journal-PRINT-READY.pdf"
$digitalPdf = Join-Path $OutputDir "Container-Factory-Journal-DIGITAL.pdf"
$epub = Join-Path $OutputDir "Container-Factory-Journal.epub"

Write-Host "[1/6] Converting Markdown to HTML" -ForegroundColor Cyan
pandoc $markdown --from markdown --to html5 --standalone --toc --toc-depth 2 --css $css --output $tempHtml

Write-Host "[2/6] Producing digital PDF" -ForegroundColor Cyan
if ($tools.weasyprint) {
  weasyprint --base-url $root --media-type print $tempHtml $digitalPdf
} else {
  pandoc $markdown --from markdown --to pdf --output $digitalPdf
}

Write-Host "[3/6] Building print-ready PDF" -ForegroundColor Cyan
if ($tools.gs) {
  gs -q -dNOPAUSE -dBATCH -sDEVICE=pdfwrite -sOutputFile=$printPdf $digitalPdf
} else {
  Copy-Item $digitalPdf $printPdf -Force
}

Write-Host "[4/6] Exporting EPUB" -ForegroundColor Cyan
pandoc $markdown --from markdown --to epub3 --toc --toc-depth 2 --output $epub

Write-Host "[5/6] Capturing build report" -ForegroundColor Cyan
$report = @"
Build timestamp: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
Output directory: $OutputDir
Markdown: $markdown
CSS: $css
SVG: $svg
Metadata: $metadata
Profile: $cfgPath
Tool availability: $toolsPath
Print PDF: $printPdf
Digital PDF: $digitalPdf
EPUB: $epub
"@
$reportPath = Join-Path $OutputDir "BUILD_REPORT.txt"
$report | Set-Content -Path $reportPath -Encoding utf8

Write-Host "[6/6] Completed" -ForegroundColor Green
Write-Host "Print-ready build complete. Artifacts in: $OutputDir" -ForegroundColor Green
