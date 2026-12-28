# Mohamed Khodeir - portfolio (React + Vite)

The portfolio site, rebuilt as a React app with Vite. All page text lives in
`src/data/content.js`; components are in `src/components/`, styles in
`src/styles/style.css`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # output goes to dist/
npm run preview    # serve the built site locally
```

## Deploying to GitHub Pages

The repo currently serves `index.html` from the `main` branch root. This build
outputs a `dist/` folder, so the Pages source has to change before it will work:

1. **GitHub Actions (recommended)** - Settings -> Pages -> Source: *GitHub Actions*,
   then a workflow that runs `npm ci && npm run build` and uploads `dist/`.
2. **Or** copy the contents of `dist/` to the repo root (or to a `gh-pages`
   branch) and keep Pages pointing there.

`vite.config.js` sets `base` to `./` by default, so the same build works at
`https://<user>.github.io/portfolio/` and at a domain root. Set `VITE_BASE`
when you want an absolute base instead:

```bash
VITE_BASE=/portfolio/ npm run build
```

## Project images

- `proj-florax.jpg` - real screenshot of the FloraX dashboard, demo mode with the
  sample Nile Delta farm.
- `proj-weather.jpg` - screenshot of the weather app layout with sample data.
- `proj-freshcart.jpg`, `proj-erp.jpg` - designed placeholder tiles; no real
  screenshot is shown for those two.

## Text

Edit `src/data/content.js` - nav labels, hero, about, skills, projects,
experience, education, certifications and contact are all exported from there.
