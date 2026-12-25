# Check every local link in every HTML file.
# Reports missing targets. Exit code 1 if any are broken.

$broken = @()

Get-ChildItem -Recurse -Filter *.html | ForEach-Object {
    $file = $_
    $text = Get-Content $file.FullName -Raw
    $matches = [regex]::Matches($text, '(?:href|src)="([^"]+)"')
    foreach ($match in $matches) {
        $target = $match.Groups[1].Value
        if ($target -match '^(https?:|mailto:|#|data:)') { continue }
        $pathOnly = ($target -split '#')[0]
        if (-not $pathOnly) { continue }
        $full = Join-Path $file.DirectoryName $pathOnly
        if (-not (Test-Path $full)) {
            $broken += "$($file.Name) -> $target"
        }
    }
}

if ($broken.Count -eq 0) {
    Write-Host "All local links OK." -ForegroundColor Green
    exit 0
} else {
    Write-Host "Broken links found:" -ForegroundColor Red
    $broken | Sort-Object -Unique | ForEach-Object { Write-Host "  $_" }
    exit 1
}