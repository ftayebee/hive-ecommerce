# Generates raster brand assets (OG image, logo, touch icon) into /public.
# Usage:  powershell -ExecutionPolicy Bypass -File tools/make-images.ps1
# (ASCII-only file so Windows PowerShell 5.1 reads it correctly)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$pub = Join-Path $root 'public'

function Hex([float]$cx, [float]$cy, [float]$r) {
  $pts = New-Object 'System.Drawing.PointF[]' 6
  for ($i = 0; $i -lt 6; $i++) {
    $a = [Math]::PI / 3 * $i - [Math]::PI / 2
    $pts[$i] = New-Object System.Drawing.PointF(($cx + $r * [Math]::Cos($a)), ($cy + $r * [Math]::Sin($a)))
  }
  return ,$pts
}
$ink = [System.Drawing.ColorTranslator]::FromHtml('#111713')
$ink7 = [System.Drawing.ColorTranslator]::FromHtml('#243029')
$signal = [System.Drawing.ColorTranslator]::FromHtml('#61CE70')
$paper = [System.Drawing.ColorTranslator]::FromHtml('#F7F8F2')
$mute = [System.Drawing.ColorTranslator]::FromHtml('#A3ACA4')
$dot = [string][char]0x00B7

# OG image 1200x630
$bmp = New-Object System.Drawing.Bitmap 1200, 630
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
$g.Clear($ink)
$pen = New-Object System.Drawing.Pen($ink7, 1.5)
for ($row = 0; $row -lt 9; $row++) { for ($col = 0; $col -lt 14; $col++) {
  $x = 640 + $col * 56 + ($row % 2) * 28; $y = -20 + $row * 48
  $g.DrawPolygon($pen, (Hex $x $y 30))
} }
$g.FillPolygon((New-Object System.Drawing.SolidBrush($signal)), (Hex 1050 330 56))
$g.DrawPolygon((New-Object System.Drawing.Pen($signal, 3)), (Hex 1050 330 104))
$g.DrawPolygon((New-Object System.Drawing.Pen($signal, 4)), (Hex 92 104 26))
$g.FillPolygon((New-Object System.Drawing.SolidBrush($signal)), (Hex 92 104 12))
$fontB = New-Object System.Drawing.Font('Segoe UI Semibold', 26)
$g.DrawString('Hive Ecommerce', $fontB, (New-Object System.Drawing.SolidBrush($paper)), 130, 82)
$fontH = New-Object System.Drawing.Font('Segoe UI Semibold', 64)
$g.DrawString('Built to Scale.', $fontH, (New-Object System.Drawing.SolidBrush($paper)), 60, 250)
$fontI = New-Object System.Drawing.Font('Georgia', 52, [System.Drawing.FontStyle]::Italic)
$g.DrawString('Engineered for growth.', $fontI, (New-Object System.Drawing.SolidBrush($signal)), 60, 345)
$fontS = New-Object System.Drawing.Font('Segoe UI', 22)
$g.DrawString("Amazon  $dot  Walmart  $dot  Global marketplaces", $fontS, (New-Object System.Drawing.SolidBrush($mute)), 64, 520)
$bmp.Save((Join-Path $pub 'og-default.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()

# Square logo 512 / touch icon 180
foreach ($spec in @(@{n='logo.png';s=512}, @{n='apple-touch-icon.png';s=180})) {
  $s = $spec.s
  $b = New-Object System.Drawing.Bitmap $s, $s
  $gg = [System.Drawing.Graphics]::FromImage($b); $gg.SmoothingMode = 'AntiAlias'
  $gg.Clear($ink)
  $gg.DrawPolygon((New-Object System.Drawing.Pen($signal, ($s * 0.05))), (Hex ($s/2) ($s/2) ($s * 0.36)))
  $gg.FillPolygon((New-Object System.Drawing.SolidBrush($signal)), (Hex ($s/2) ($s/2) ($s * 0.15)))
  $b.Save((Join-Path $pub $spec.n), [System.Drawing.Imaging.ImageFormat]::Png)
  $gg.Dispose(); $b.Dispose()
}
Write-Output 'Images generated.'
