

Write-Host "Reading index.html..."
$content = [System.IO.File]::ReadAllText(
  (Resolve-Path 'index.html').Path,
  [System.Text.Encoding]::UTF8
)

New-Item -ItemType Directory -Force -Path 'assets\images' | Out-Null

$imgIndex = 0

$pattern = '(src|data-lightbox)="data:image/([^;]+);base64,([A-Za-z0-9+/=\r\n]+?)"'

$regex   = [System.Text.RegularExpressions.Regex]::new(
  $pattern,[System.Text.RegularExpressions.RegexOptions]::Singleline)



$result = $regex.Replace($content, {
  param($m)
  $attr    = $m.Groups[1].Value         
  $type    = $m.Groups[2].Value         
  $b64     = $m.Groups[3].Value -replace '\s','' 

  $ext     = if ($type -eq 'jpeg') { 'jpg' } else { $type }
  $name    = "img-$script:imgIndex.$ext"
  $path    = Join-Path (Get-Location).Path "assets\images\$name"

  try {
    $bytes = [System.Convert]::FromBase64String($b64)
    [System.IO.File]::WriteAllBytes($path, $bytes)
    Write-Host "  Saved: assets/images/$name ($([Math]::Round($bytes.Length/1KB)) KB)"
  } catch {
    Write-Warning "  Could not decode image $name : $_"
  }

  $script:imgIndex++
  return "$attr=""assets/images/$name"""
})

[System.IO.File]::WriteAllText(
  (Resolve-Path 'index.html').Path,
  $result,
  [System.Text.Encoding]::UTF8
)

$newSize = [Math]::Round((Get-Item 'index.html').Length / 1KB)
Write-Host ""
Write-Host "Done! Extracted $imgIndex image(s)." 
Write-Host "index.html is now ${newSize} KB."
