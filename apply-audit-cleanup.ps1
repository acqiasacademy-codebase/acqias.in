$ErrorActionPreference = "Stop"

$projectRoot = (Get-Location).Path
$optimizedImage = Join-Path $projectRoot "public\images\about-academy.webp"
$legacyImage = Join-Path $projectRoot "public\images\about-academy.jpeg"

if (-not (Test-Path -LiteralPath $optimizedImage -PathType Leaf)) {
  throw "The optimized academy image is missing. Run this script from the ACQ IAS project root after extracting the patch."
}

if (Test-Path -LiteralPath $legacyImage -PathType Leaf) {
  Remove-Item -LiteralPath $legacyImage -Force
  Write-Host "Removed unused public\images\about-academy.jpeg"
}

Write-Host "ACQ IAS audit patch cleanup complete."
