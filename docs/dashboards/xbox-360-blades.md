# Xbox 360 Blades dashboard — asset intake and implementation

Status: **independently authored browser recreation; reference-accuracy work remains open**.

## Important boundary

Do not download or commit a third-party copy of Xbox firmware, dashboard packages, fonts, sounds, textures or other extracted Microsoft assets. Do not commit a console dump or extracted proprietary assets to this public repository.

If the user supplies files they are entitled to use, inspect them privately and keep the original archive unchanged. Record file names, sizes, hashes, source/version notes and extraction results. Only publish original ConsoleOS code and assets with clear redistribution rights.

## Browser implementation

The current browser view contains five selectable categories:
- Marketplace
- Xbox Live
- Games
- Media
- System

The active category has its own content panel. Mouse selection and keyboard left/right navigation are supported. Enter activates focused cards; the D MENU button opens the independent ConsoleOS Guide.

This is an original HTML/CSS/JavaScript recreation of the broad interaction model. It is not the original Xbox dashboard, not a console emulator, and not a port of DashX360 source code. Original Microsoft assets are not bundled. Store, account, friend-network and media integrations are placeholders.

## Accuracy workflow

1. Establish the exact Blades-era appearance from user-provided captures or legally accessible references.
2. Record the dashboard version and screen aspect ratio for every reference.
3. Compare blade shape, overlap, color treatment, type scale, selection animation, panel layout and Guide behavior.
4. Keep authentic source assets separate from independently recreated elements.
5. Verify keyboard/mouse input, focus visibility, reduced-motion behavior and responsive fallbacks.
6. Document which elements are faithful reproductions and which are approximations.

## Planned refinements

- Refine blade geometry and transitions against reference captures.
- Improve the content panel and category-specific interactions.
- Add optional controller navigation to the native shell later.
- Keep third-party assets separately licensed and attributed; do not publish extracted Microsoft dashboard files or sounds.
