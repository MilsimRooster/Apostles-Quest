# Apostle Quest Storybook Art Design

## Goal

Make Apostle Quest feel like a polished, church-ready youth review game by replacing the current code-only artwork impression with warm storybook illustration and a more reliable mobile map layout.

## Direction

The visual direction is warm modern Bible storybook illustration: reverent, friendly, painterly, and appropriate for church classrooms. The app should avoid denominational symbols, modern objects, mascot styling, photorealistic Jesus depictions, and overly formal icon-painting language.

## Scope

- Add a project-local illustrated Galilee hero image for the setup/title view.
- Add a project-local sample apostle card portrait for Peter to establish the upgraded card pipeline.
- Keep the existing inline SVG portraits as fallback art for apostles without raster portraits yet.
- Improve mobile map behavior so it reads as a compact journey strip instead of a cramped mini desktop map.
- Keep the app static and self-contained: no network assets, font downloads, frameworks, or build step.

## Testing

Add a static validator that checks the expected asset references, responsive map classes, and raster portrait pipeline. Verify with a local browser pass at desktop and mobile widths.
