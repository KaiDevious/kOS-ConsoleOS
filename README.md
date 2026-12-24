# kOS-ConsoleOS

A modular kOS gaming environment with a console-inspired shell and an optional full desktop mode.

## Try the first shell prototype

[**Launch the browser preview**](https://htmlpreview.github.io/?https://raw.githubusercontent.com/KaiDevious/kOS-ConsoleOS/feature/consoleos-shell-prototype/index.html)

The prototype is a single self-contained HTML file. It runs in a modern browser and does not require an install, build step, or external libraries. It is an interactive UI prototype—not a native operating system, game launcher, store, or online service.

### Prototype controls

- Use the left navigation to switch between Home, Library, Discover, Dashboards, and Personalize.
- Open **Dashboards** to switch between Xbox 360 Blades, NXE, Xbox One, later Xbox, PlayStation, Switch, and custom dashboard previews.
- The Blades option now has five interactive category blades, keyboard navigation, category panels, and a Blades-styled ConsoleOS Guide.
- Open **Personalize** to change the theme, accent color, background, and density.
- Settings are saved locally in your browser using local storage.
- Keyboard navigation works with Tab / Shift+Tab and Enter; mouse interaction is supported.

## Product direction

The shell is keyboard-and-mouse-first while retaining full controller support as a core design goal. The visual direction combines the spacious feel of Xbox One with the card-and-content presentation of PS5, using kOS navy blue as the default identity.

Custom dashboards, community layouts, backgrounds, theme packs, and shell components should be modular and independently replaceable. Official kOS theme families and ecosystem integration will be aligned with the shared design system where appropriate.

## Initial development milestones

1. Build the runnable browser shell prototype.
2. Add switchable dashboard layouts and a dashboard customization system.
3. Add themes, pride themes, accent colors, and background selection.
4. Define a modular extension format for dashboards, themes, and shell components.
5. Begin the native Linux shell foundation, hardware support, and Gaming/Desktop modes.

## Native OS direction

The eventual platform is a Linux-based gaming environment with a console-style shell and optional desktop mode. Hardware qualification, driver support, game compatibility, update/rollback, storage, and recovery must be validated before an installable image is advertised.

## Compatibility caveat

Do not promise that all PC games, anti-cheat systems, launchers, peripherals, or suspend/resume configurations will work. Compatibility depends on hardware, drivers, runtime, game licensing, and vendor support.

## Reference hardware proposal

The current proposed baseline is an AM5 desktop with Ryzen 7 8700G / Radeon 780M, 32 GB dual-channel DDR5, and 1 TB NVMe. It has not been acquired or qualified.

## Shared foundations

- [kOS-Core](https://github.com/KaiDevious/kOS-Core)
- [kOS-Connect](https://github.com/KaiDevious/kOS-Connect)
- [kOS-Design](https://github.com/KaiDevious/kOS-Design)
- [kOS Desktop](https://github.com/KaiDevious/kOS) (read-only reference; no changes made)

## License

GPL-3.0-or-later for original covered project code. Upstream Linux, KDE, drivers, game runtimes, and third-party components retain their own licenses.
## Blades dashboard reference

The independently authored browser Blades view is informed by the feature design of [DashX360 by ZivvoZ](https://github.com/ZivvoZ/dashx360). No DashX360 source files or original Xbox assets are bundled. See [the port notes](docs/dashx360-port-notes.md) for attribution, licensing boundaries, and implementation details.
