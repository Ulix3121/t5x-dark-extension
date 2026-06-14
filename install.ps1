# T5X Dark Extension Installer for Windows (Cursor / VS Code)
param(
    [string]$RepoUrl = "https://github.com/YOUR_GITHUB_USERNAME/t5x-dark-extension.git",
    [string]$Editor = "cursor" # Use "vscode" for VS Code
)

$Publisher = "T5X"
$Name = "t5x-dark"
$Version = "1.0.0"
$FolderName = "$Publisher.$Name-$Version"

if ($Editor -eq "vscode") {
    $TargetBaseDir = Join-Path $env:USERPROFILE ".vscode\extensions"
} else {
    $TargetBaseDir = Join-Path $env:USERPROFILE ".cursor\extensions"
}

$TargetDir = Join-Path $TargetBaseDir $FolderName
$TempDir = Join-Path $env:TEMP "t5x-dark-install-temp"

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  T5X Dark Extension Installer" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "Repository: $RepoUrl"
Write-Host "Target: $TargetDir"
Write-Host ""

# Check for git
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Error: 'git' is not installed or not in PATH." -ForegroundColor Red
    exit 1
}

# Clean up temp if exists
if (Test-Path $TempDir) {
    Remove-Item -Recurse -Force $TempDir
}

Write-Host "Downloading extension from repository..." -ForegroundColor Yellow
git clone $RepoUrl $TempDir --depth 1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to clone repository. Please check the URL." -ForegroundColor Red
    Remove-Item -Recurse -Force $TempDir -ErrorAction SilentlyContinue
    exit 1
}

Write-Host "Installing to $Editor extensions folder..." -ForegroundColor Yellow
if (!(Test-Path $TargetBaseDir)) {
    New-Item -ItemType Directory -Force -Path $TargetBaseDir | Out-Null
}

if (Test-Path $TargetDir) {
    Write-Host "Removing previous installation..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force $TargetDir
}

New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
Copy-Item -Path "$TempDir\*" -Destination $TargetDir -Recurse -Force

# Clean up temp
Remove-Item -Recurse -Force $TempDir

Write-Host ""
Write-Host "==================================================" -ForegroundColor Green
Write-Host "  Installation Successful!" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Green
Write-Host "Please restart $Editor."
Write-Host "Then, open settings and apply:"
Write-Host "  - Color Theme: 'T5X Dark'"
Write-Host "  - File Icon Theme: 'T5X Icons'"
Write-Host ""
Write-Host "Tip: Run 'cursor' or 'code' from your terminal to restart." -ForegroundColor Gray
