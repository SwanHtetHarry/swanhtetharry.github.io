# Swan Htet — ML portfolio

Static HTML/CSS/JS website. Open the folder in VS Code and run index.html with Live Server. No build step.

Includes four project screenshots, portrait, social links and the supplied resume PDF. The contact form opens the visitor's email app; it does not send directly. Before public deployment, review the PDF for contact details you wish to share. GitHub Pages: upload the contents of this folder to a repository, then choose Settings → Pages → Deploy from a branch → main → /(root).

## Flexible lanyard
Run with Live Server as before. The supplied React Bits physics code is adapted to vanilla JS in `lanyard.mjs`, using Three.js 0.180.0 from jsDelivr (internet and WebGL required). Drag and release the card, or click to flip. The original CSS card remains if the module cannot load. No npm build required. Card art lives in assets/card-front.webp, card-back.webp and card-strap.webp.

## Projects gallery
The Projects tab uses an AccordionGallery-inspired CSS/JavaScript implementation: hover, focus or tap to expand; arrow keys navigate. Project descriptions and links appear below. No new dependencies.

Scroll entrances: adapted React Bits AnimatedContent behavior using native CSS and IntersectionObserver (100px desktop, 800ms, 80ms stagger, once, reduced-motion support).

Navigation: GooeyNav-inspired SVG liquid filter and animated droplets, synchronized to active page sections, with reduced-motion support. No React dependency.
