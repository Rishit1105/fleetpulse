# FleetPulse frontend

Open **FleetPulse.html** for a standalone offline preview. For local development, run `npm run dev` from this folder or double-click **Start-FleetPulse.cmd** and open **http://localhost:5173/**. The command requires Python 3. The static server serves only `web/`. No package installation is required. Rebuild the standalone file after editing the frontend with `node tools/build-offline.cjs`.

## Explore the prototype

Use the five tabs across the top or open **Demo fleet** for the ten-screen index. From the Mumbai map, select **DL-17 → Inspect trip → Compare routes**. Select **Exceptions** on the home screen for the disruption desk. Energy links to the charging scheduler, and Safety links to the dashcam. A browser-local decision or annotation persists on that browser and origin. Fixture states can be cleared with the browser’s site data controls.

The operations map opens on Mumbai with five geographically anchored fixture markers. Drag to pan and scroll to zoom at the cursor. The India and Mumbai buttons switch between country and city. The localhost version loads visible street tiles from OpenStreetMap with attribution. The standalone version includes a generalized regional atlas. Fleet positions and routes are synthetic.

Open **Fleet → Vehicle diagnostics** or `http://localhost:5173/#fleet`. The Tata Ace exterior offers orbit and first-person navigation through the hosted Sketchfab viewer. The component directory covers 44 catalogue parts across seven assemblies. Search by name or part number, inspect its callout using **Parts drawing**, or request a local review. Six parts have simulated diagnostic channels. The other components show an unmeasured condition until a real inspection is available.

The exterior and cover render are from [TATA ACE MODEL by ppetrickshiv](https://sketchfab.com/3d-models/tata-ace-model-2118cccc5bfe4112a23f966121c084bf), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The preview image is converted to WebP and cropped in the layout. The exterior is an independent reconstruction. The [Tata Motors parts list, SPT-107, December 2005](https://brov1.adgstaging.in/frontend/images/tadte/TATA%20ACE%20CAT..pdf) supplies the original diesel Ace chassis 445010 BS-II part references and linked exploded drawings. It is served by the document host. VIN-specific fitment and engineering geometry have not been verified. The local poster, catalogue index, and diagnostic replay work offline. The orbit, first-person and source drawing views require internet access; drawing display also requires browser PDF support.

S1/R1 freezes the decision at 10:00 IST. DL-17 on TR-09 is projected to finish at 10:52 against a 10:40 promise. An eligible EV-02 handoff projects 10:38. The separate RC1 route-only comparison and the historical safety replay are labeled in the interface. Figures are simulated, including the 20-second illustrated dashcam reconstruction.

## Managed environment preparation

The official rules, sections 2, 4, 7 and 8, provide a team workspace, Kafka management portal, assigned team prefix, and a shared Condense-managed cluster for registered eligible entrants aged 18+. Independent educational use of this frontend is local. The official build window begins Saturday, 28 November 2026 at 12:00 AM IST.

The optional local settings are in `.env.example`. The local check reads a private `.env` or environment variables and prints presence only. Use `npm run check:environment`. Workspace, portal, prefix and broker values must come from the organizers. Keep credentials in the organizer-approved account or client. Do not put secrets in the browser, in source control, or in chat.

For later Python client work, `.\Set-Up-Kafka-Client.ps1` creates an isolated environment, installs the general-purpose `confluent-kafka` wheel and verifies its import. It requires access to the Python package index. It creates no Kafka resources. The frontend runs independently of this SDK.

For the official environment check, an eligible team member signs in to their assigned workspace, runs the organizer sample pipeline and tests access to the assigned topic in the Kafka portal. Record the sample result and prefix check locally. The presence of local settings alone does not verify access. No project backend, Kafka clients, topics, or Condense pipelines are included in this frontend.

## Design and provenance

The original ten workspace compositions and illustrated backgrounds were based on the user-supplied FleetPulse Prototype Design and Engineering Specification, pages 5–14. Isolated artwork is reused, with cropping or retouching where interactive controls replace labels. The dashboard uses HTML, CSS and browser JavaScript modules, local images, SVG charts and native media playback. This dependency-free implementation differs from the React/TypeScript/Vite stack proposed in the specification.

The prebuilt frontend, its reuse of supplied illustrations, static sample data, and the use of OpenAI Codex for implementation must be disclosed if an eligible team reuses the work. Some contextual tabs show the relevant panel or a detail dialog. Multi-user reservations, secured commands, event ingestion and streaming state remain backend work.
