Add-Type -AssemblyName System.Drawing

$src = "C:\Users\bloom\.cursor\projects\c-Users-bloom-Desktop-video-cursor\assets\c__Users_bloom_AppData_Roaming_Cursor_User_workspaceStorage_64e018f054ba45fde24311dffe43a5ea_images_Gemini_Generated_Image_fry0cifry0cifry0-d48e0277-a19e-4c9d-ad8c-d838731a447b.png"
$dest = "C:\Users\bloom\Desktop\video cursor\moblarch\public\logo-m.png"

$img = [System.Drawing.Image]::FromFile($src)
Write-Output "Source: $($img.Width)x$($img.Height)"

# Crop region for the M logo (centered, upper area)
$cropX = [int]($img.Width * 0.32)
$cropY = [int]($img.Height * 0.18)
$cropW = [int]($img.Width * 0.36)
$cropH = [int]($img.Height * 0.28)

$rect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropW, $cropH)
$bitmap = New-Object System.Drawing.Bitmap($cropW, $cropH)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.DrawImage($img, 0, 0, $rect, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.Dispose()
$img.Dispose()

$bitmap.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
$bitmap.Dispose()

Write-Output "Saved: $dest ($cropW x $cropH)"
