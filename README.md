# kOS-ConsoleOS

The controller-first gaming environment in the kOS Everywhere ecosystem.

## Product direction

kOS-ConsoleOS is a Linux-based gaming experience with a console-style shell and an optional desktop mode. The interface prioritizes controller navigation, game launching, updates, audio/device settings, and suspend/resume where supported.

## Initial scope

- Qualify the proposed AM5 / Ryzen 7 8700G / Radeon 780M reference desktop and select a supported Linux base.
- Build a controller-first shell prototype.
- Define Gaming Mode and optional KDE Desktop Mode.
- Implement controller profiles and device configuration.
- Integrate game library discovery and supported launchers.
- Plan update, rollback, storage, and recovery behavior.
- Integrate kOS-Core and kOS-Connect for supported device and save synchronization.

## Compatibility caveat

Do not promise that all PC games, anti-cheat systems, launchers, peripherals, or suspend/resume configurations will work. Compatibility depends on hardware, drivers, runtime, game licensing, and vendor support.

## Current status

**Pre-alpha / hardware qualification phase.** The proposed baseline is an AM5 desktop with Ryzen 7 8700G / Radeon 780M, 32 GB dual-channel DDR5, and 1 TB NVMe; it has not been acquired or qualified. No installable console image or universal game compatibility is currently claimed.

## Shared foundations

- [kOS-Core](https://github.com/KaiDevious/kOS-Core)
- [kOS-Connect](https://github.com/KaiDevious/kOS-Connect)
- [kOS-Design](https://github.com/KaiDevious/kOS-Design)
- [kOS Desktop](https://github.com/KaiDevious/kOS)

## License

GPL-3.0-or-later for original covered project code. Upstream Linux, KDE, drivers, game runtimes, and third-party components retain their own licenses.
