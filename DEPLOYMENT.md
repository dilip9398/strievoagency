# Netlify Deployment Guide

## Prerequisites
- Netlify account
- Git repository with your code

## Deployment Steps

### 1. Build the Project Locally
```bash
npm install
npm run build
```

### 2. Deploy to Netlify

#### Option A: Drag & Drop (Quick)
1. Go to [netlify.com](https://netlify.com)
2. Sign in to your account
3. Drag and drop the `out` folder to the Netlify dashboard
4. Your site will be deployed instantly

#### Option B: Git Integration (Recommended)
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy automatically on every push

### 3. Custom Domain (Optional)
1. In Netlify dashboard, go to Domain settings
2. Add your custom domain
3. Configure DNS settings

## Build Configuration

The project is configured for static export:
- `next.config.ts`: `output: 'export'`
- `netlify.toml`: Configuration for Netlify
- Static files are generated in the `out/` directory

## Important Notes

- API routes are not supported in static export
- Server-side features won't work
- All pages are pre-rendered at build time
- Favicons and assets are properly configured

## Troubleshooting

If build fails:
1. Check for API routes (remove them for static export)
2. Ensure all dependencies are installed
3. Check Next.js configuration
4. Verify TypeScript compilation

## Performance

- Static export provides excellent performance
- CDN distribution via Netlify
- Automatic HTTPS
- Global edge locations 