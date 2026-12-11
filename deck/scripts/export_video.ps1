# Export a Morph deck to MP4 with PowerPoint itself (Windows, PowerPoint 365 or 2019+): the reference recording,
# letter-by-letter text morph included. morph_video.py is the cross-platform preview.
#   powershell -ExecutionPolicy Bypass -File export_video.ps1 deck.pptx out.mp4 [-Seconds 2] [-Height 1080]
param(
  [Parameter(Mandatory = $true)][string]$Pptx,
  [Parameter(Mandatory = $true)][string]$Mp4,
  [int]$Seconds = 2,     # time on each slide that has no auto-advance
  [int]$Height = 1080
)
$ErrorActionPreference = 'Stop'
$Pptx = (Resolve-Path $Pptx).Path
$Mp4 = [System.IO.Path]::GetFullPath($Mp4)
$app = New-Object -ComObject PowerPoint.Application
try {
  $pres = $app.Presentations.Open($Pptx, $true, $false, $false)  # read-only, no window
  # CreateVideo(FileName, UseTimingsAndNarrations, DefaultSlideDuration, VertResolution, FramesPerSecond, Quality)
  $pres.CreateVideo($Mp4, $true, $Seconds, $Height, 30, 85)
  while ($pres.CreateVideoStatus -eq 1 -or $pres.CreateVideoStatus -eq 2) { Start-Sleep -Seconds 1 }  # queued / in progress
  if ($pres.CreateVideoStatus -ne 3) { throw "CreateVideo ended with status $($pres.CreateVideoStatus)" }
  $pres.Close()
  Write-Output "video $Mp4"
} finally {
  $app.Quit()
  [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($app)
}
