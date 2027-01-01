# Transit Angular

Angular 22 source components and Transit 2 styles. Import Icon, Composer, Line and Panel from src/index.ts into an Angular compilation and bundle transit.css with its fonts. Keep the consuming app's Angular version aligned. This source distribution requires no registry publishing.

Run npm ci and npm test with Node 26. The test compiles the templates in strict mode. Browser tests belong in the consuming app. Font licenses are included under fonts.

## Network navigation

Use the tr-network organism for an ordered collection of Stop values. The first
entry is the hub. Project a summary button into the hub and handle the choose
event by stop ID. Supply a unique ID and readable label for every entry.
Keep the order stable as attention changes. Include the reason in detail so
that colour is never the only signal. The consumer owns counts, overflow,
search and focus restoration. Narrow containers use a vertical line.

The Just Maple consumer exercises 0, 4, 20 and 100 neighbours with JM_GRAPH=1.
