# Flying Jurist

Website for Flying Jurist, an aviation law consultancy, commercial flight solutions, and editorial platform.

## Run locally

Prerequisites: Node.js 22+

```sh
npm ci
npm run dev
```

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys the site to Pages whenever changes are pushed to `main`. In the repository settings, enable **Pages** and select **GitHub Actions** as the build and deployment source.

The generated site is available at `https://<owner>.github.io/<repository>/`.

## Checks

```sh
npm run lint
npm run build
```
