# kOS-ConsoleOS Architecture

**Status:** Browser shell prototype; native OS architecture remains a proposal.

## Product modes

- **Browser Preview:** static HTML/CSS/JavaScript shell used to validate dashboard layouts, themes, navigation and accessibility.
- **Gaming Mode (future native target):** full-screen shell for a local game library, launch/exit, updates, audio, network, controller profiles and system status.
- **Desktop Mode (future native target):** optional KDE Plasma session for general desktop use and advanced configuration.

## System layers

1. Selected Linux base and kernel.
2. Hardware enablement: graphics, audio, controllers, wireless, storage and power.
3. Session and display management.
4. Gaming shell and input abstraction.
5. Game launch/runtime integrations.
6. Optional KDE Desktop Mode.
7. kOS-Core and kOS-Connect integrations for supported device sync.

## Input and interaction

The current browser prototype is keyboard-and-mouse-first, with visible focus, predictable Tab order, arrow-key dashboard navigation, Escape handling and reduced-motion support. The eventual native Gaming Mode should also provide complete controller-only navigation for core tasks. Neither input path should be a second-class experience.

## Design constraints

- Use the shared kOS token registry and the four official theme families: Dark, Light, Lamplight and Liquid Glass.
- kOS Navy is the ConsoleOS default branded preset; pride themes are optional community theme variants.
- Focus, selection and error states must remain visible without relying on color alone.
- Liquid Glass must have opaque and reduced-transparency fallbacks.
- Dashboard layouts must be modular and must not silently override global theme tokens.
- Updates and recovery must be documented before distributing an image.

## Compatibility

Game compatibility depends on drivers, runtime translation layers, anti-cheat, launchers and publisher restrictions. Publish a tested compatibility matrix rather than a blanket guarantee.

## Native milestone

Select reference hardware and a Linux base, boot into a shell, verify graphics/audio/network/input, launch a small set of legally available test applications, and demonstrate a safe return to desktop mode. The browser preview is not a native shell or installable image.
