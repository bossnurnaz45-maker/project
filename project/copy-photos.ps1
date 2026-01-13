$source = Join-Path $PSScriptRoot "src\Picture"
$dest = Join-Path $PSScriptRoot "public\pictures"

if (-not (Test-Path $dest)) {
    New-Item -ItemType Directory -Path $dest -Force
}

Copy-Item "$source\*" -Destination $dest -Force
Write-Host "Фото скопированы в public/pictures"


