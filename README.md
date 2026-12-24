# kOS-ConsoleOS

A modular kOS console-style shell and dashboard playground. The current deliverable is a browser prototype designed to work with keyboard and mouse, including the built-in browser on Atari VCS.

## Try the preview

[**Open the ConsoleOS browser preview**](https://raw.githack.com/KaiDevious/kOS-ConsoleOS/feature/consoleos-shell-prototype/index.html)

The site is static HTML, CSS and JavaScript. It requires no account, build step, external library, terminal or local download to use.

## What works in the browser preview

- Five main areas: Home, My games & apps, Discover, Dashboard Studio and Appearance.
- Ten distinct dashboard compositions: Xbox 360 Blades, Xbox 360 NXE, Xbox One 2013–15, Xbox One X 2017+, Xbox Series X|S, PS3 XMB, PS4, PS5, Nintendo Switch HOME and a custom layout slot.
- Four official kOS theme families: Dark, Light, Lamplight and Liquid Glass. kOS Navy is the default branded preset.
- Community pride themes: Pride Spectrum, Bisexual Pride, Trans Pride, Pan Pride and Non-binary Pride.
- Custom accent colors, background presets and comfortable/compact density.
- Local persistence for preferences, Guide notifications, friends, status and preview audio settings.
- A Guide overlay with keyboard shortcuts, focus handling and a simulated sleep/wake sequence.
- Keyboard and mouse navigation, visible focus states, reduced-motion support and responsive layouts.

## Controls

- **D** or the **D MENU** button: open the Console Guide.
- **Esc**: close the Guide or wake the simulated sleep screen.
- **F1**: open the Guide.
- **Arrow keys**: move through the dashboard; in Blades mode, left/right changes blades.
- **Tab / Shift+Tab** and **Enter**: standard accessible navigation.
- Mouse: click navigation, dashboard cards and settings.

## Test the site

The repository includes Playwright browser regression tests for:
- all themes and accent/background preferences
- all ten dashboard choices
- theme/dashboard combinations
- Guide open/close, keyboard shortcuts and viewport bounds
- Blades navigation
- local friends and sleep/wake behavior
- small-screen horizontal overflow

Run locally with Node.js:

```sh
npm install
npx playwright install chromium
npm test
```

Every push to `feature/consoleos-shell-prototype` runs the browser tests before GitHub Pages deployment.

## What is not connected yet

This is a UI prototype, not a native operating system. Game/app tiles are sample interactions. There is no native game launching, real game library scanning, online store, Xbox/PlayStation/Nintendo account integration, network friends service, voice chat, game capture, system master-volume control, or hardware power management. The sleep screen is simulated.

## Product direction

ConsoleOS is intended to become a Linux-based gaming environment with a console-style shell and optional desktop mode. The browser prototype is a design and interaction testbed; it is not an installable image and does not establish hardware or game compatibility.

The shell is keyboard-and-mouse-first for the current browser target. A future native Gaming Mode should add complete controller navigation without removing keyboard, mouse, accessibility or focus support.

## Shared foundations

- [kOS-Core](https://github.com/KaiDevious/kOS-Core)
- [kOS-Connect](https://github.com/KaiDevious/kOS-Connect)
- [kOS-Design](https://github.com/KaiDevious/kOS-Design)
- [kOS Desktop](https://github.com/KaiDevious/kOS) — read-only reference; no changes made

## Blades reference and licensing

The independently authored Blades interface is informed by the publicly described feature model of [DashX360 by ZivvoZ](https://github.com/ZivvoZ/dashx360). No DashX360 source code or original Xbox dashboard assets are bundled. See [the port notes](docs/dashx360-port-notes.md).

## Reference hardware proposal

The proposed baseline is an AM5 desktop with Ryzen 7 8700G / Radeon 780M, 32 GB dual-channel DDR5 and 1 TB NVMe. It has not been acquired or qualified.

## License

GPL-3.0-or-later for original covered project code. Upstream Linux, KDE, drivers, game runtimes and third-party components retain their own licenses.
