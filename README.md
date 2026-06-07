# Skyra Official Website

React, Tailwind, and Vite landing page for the Skyra secure desktop exam launcher.

## Tech Stack

- React for the page structure and interactive navigation.
- Tailwind CSS for responsive styling and design tokens.
- Lucide React for UI icons.
- Framer Motion for subtle reveal animations.
- Vite for local development and production builds.

## Project Files

- `src/App.jsx` contains the landing page sections and React components.
- `src/index.css` contains Tailwind layers, shared component classes, and motion-safe CSS.
- `index.html` contains the Vite root element and metadata.
- `assets/` contains the Skyra logo and favicon source files.
- `downloads/` is where app installers should be placed.
- `presentations/` is where PPT guide files should be placed.

Vite copies `assets/`, `downloads/`, and `presentations/` into the production build through `vite.config.js`.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Add the installer files listed in `downloads/README.md`.
2. Add the PPT files listed in `presentations/README.md`.
3. Import this folder as a Vercel project.
4. Use the Vite framework preset.
5. Deploy.
