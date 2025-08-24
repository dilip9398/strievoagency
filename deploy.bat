@echo off
echo Building Strievo Agency website for Netlify deployment...
echo.

echo Installing dependencies...
npm install

echo.
echo Building the project...
npm run build

echo.
echo Build completed! The 'out' folder is ready for deployment.
echo.
echo To deploy to Netlify:
echo 1. Go to https://netlify.com
echo 2. Sign in to your account
echo 3. Drag and drop the 'out' folder to deploy
echo.
echo OR use Git integration for automatic deployments.
echo.
pause 