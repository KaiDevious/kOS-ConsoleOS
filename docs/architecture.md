# kOS-ConsoleOS Architecture

**Status:** Draft, pre-alpha.

## Product modes

- **Gaming Mode:** controller-first full-screen shell for game library, launch, updates, audio, network, controller profiles, and system status.
- **Desktop Mode:** optional KDE Plasma session for general desktop use and advanced configuration.

## System layers

1. Selected Linux base and kernel.
2. Hardware enablement: graphics, audio, controllers, wireless, storage, and power.
3. Session and display management.
4. Gaming shell and controller navigation.
5. Game launch/runtime integrations.
6. Optional KDE Desktop Mode.
7. kOS-Core and kOS-Connect integrations for supported device sync.

## Design constraints

- Controller navigation must be usable without a keyboard or mouse for core tasks.
- Focus state and accessibility must remain visible in all four kOS themes.
- Suspend/resume, firmware, and driver support are hardware-specific.
- Updates and recovery must be documented before distributing an image.

## Compatibility

Game compatibility depends on drivers, runtime translation layers, anti-cheat, launchers, and publisher restrictions. Publish a tested compatibility matrix rather than a blanket guarantee.

## Initial milestone

Select reference hardware and Linux base, boot into a controller-navigable shell, launch a small set of verified test applications, and demonstrate a safe return to desktop mode.
