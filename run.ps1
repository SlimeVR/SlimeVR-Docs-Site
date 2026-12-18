$ErrorActionPreference = 'Stop'

if(-not (Get-Command cargo -ErrorAction SilentlyContinue )) {
    Write-Error 'Cargo not found: Install at https://doc.rust-lang.org/cargo/getting-started/installation.html'
    exit 1
}

cargo setup
Write-Host ('-' * ($Host.UI.RawUI.WindowSize.Width))
cargo start-open