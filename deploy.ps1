Write-Host "Building Strievo Agency website for Netlify deployment..." -ForegroundColor Green
Write-Host ""

Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "Building the project..." -ForegroundColor Yellow
npm run build

Write-Host ""
Write-Host "Build completed! The 'out' folder is ready for deployment." -ForegroundColor Green
Write-Host ""
Write-Host "To deploy to Netlify:" -ForegroundColor Cyan
Write-Host "1. Go to https://netlify.com" -ForegroundColor White
Write-Host "2. Sign in to your account" -ForegroundColor White
Write-Host "3. Drag and drop the 'out' folder to deploy" -ForegroundColor White
Write-Host ""
Write-Host "OR use Git integration for automatic deployments." -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown") 