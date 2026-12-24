# Xbox 360 Blades dashboard — asset intake and implementation

Status: **waiting for an owner-supplied source dump**.

This is the first dashboard target for ConsoleOS. The goal is to reproduce the original Blades interface as faithfully as the available source material allows, then add a separate kOS Guide/menu layer. The browser build must remain keyboard-and-mouse-first, with controller input supported as an additional option.

## Important boundary

Do not download or commit a third-party copy of Xbox firmware, dashboard packages, fonts, sounds, textures, or other extracted Microsoft assets. Do not commit a console dump or extracted proprietary assets to this public repository.

If the user supplies files they are entitled to use, inspect them locally or in a private workspace. Keep the original archive unchanged. Record file names, hashes, source/version notes, and extraction results. Only publish original ConsoleOS code and assets with clear redistribution rights.

## Required input

We need a Blades-era dashboard source that the user is authorized to access, not the current 17559 dashboard alone. A modern dashboard dump cannot recreate historical Blades-era resources that are not present in it.

When source files are available, first inventory them without modifying them:
- source archive or dump name and claimed dashboard version
- file list and sizes
- SHA-256 hashes
- candidate UI/resource archives, image/texture files, fonts, audio, and localization data
- any proprietary executable or compiled UI files that cannot be used directly by a browser

Do not assume that a console executable can be dropped into a web page. Compiled dashboard code and platform-specific UI resources may need a compatibility parser or a clean browser-side reimplementation.

## Browser implementation plan

1. **Reference capture:** establish the exact Blades-era appearance and screen flow from user-provided captures or legally accessible references.
2. **Asset inventory:** identify the source resource formats and determine which can be decoded safely and accurately.
3. **Private extraction:** extract only from the user-provided source. Keep proprietary outputs out of this public repository unless redistribution permission is clear.
4. **Web adaptation:** convert supported visual resources into browser-compatible formats in a private workspace; otherwise recreate the missing visual elements from observation.
5. **Blades shell:** implement the overlapping horizontal blades, selection/focus states, transitions, content panels, and original-style guide behavior.
6. **kOS overlay:** add the kOS Guide/menu as an independent overlay so it does not distort the underlying dashboard.
7. **Input and accessibility:** keyboard and mouse are primary; add controller navigation, visible focus, reduced-motion support, and scalable layout.
8. **Verification:** compare against reference captures at the same aspect ratio and record which elements are authentic assets versus recreated.

## Planned screen structure

- Marketplace
- Xbox Live / community
- Games
- Media
- System
- Xbox Guide overlay

The exact labels and available content must follow the source version being recreated. Do not invent historical screens or claim that online services work.

## Current implementation status

The existing ConsoleOS preview contains a generic dashboard prototype. It is **not** an authentic Blades implementation yet. This document records the asset-first plan; no original Xbox dashboard assets have been added or extracted.
