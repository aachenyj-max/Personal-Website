Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile('assets/reference.png')
$items = @{
 'hero-art.png' = [System.Drawing.Rectangle]::new(205,126,983,406)
 'skills-art.png' = [System.Drawing.Rectangle]::new(44,904,291,150)
 'work-1.png' = [System.Drawing.Rectangle]::new(656,777,200,173)
 'work-2.png' = [System.Drawing.Rectangle]::new(908,777,211,173)
 'work-3.png' = [System.Drawing.Rectangle]::new(1167,777,211,173)
}
foreach($name in $items.Keys){
  $rect = $items[$name]
  $bmp = New-Object System.Drawing.Bitmap $rect.Width,$rect.Height
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($src, [System.Drawing.Rectangle]::new(0,0,$rect.Width,$rect.Height), $rect, [System.Drawing.GraphicsUnit]::Pixel)
  $bmp.Save((Join-Path 'assets' $name), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}
$src.Dispose()
