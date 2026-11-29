# ConsoleOS Reference Hardware Selection

**Recommended baseline:** Standard AM5 desktop with AMD Ryzen 7 8700G, Radeon 780M integrated graphics, 32 GB dual-channel DDR5, and a 1 TB NVMe SSD.
**Status:** Recommended reproducible x86_64 baseline; not yet acquired or qualified. This is an integrated-graphics bring-up target, not the final high-performance gaming tier.

## Why this target

- The Ryzen 7 8700G is a desktop x86-64 processor with 8 CPU cores / 16 threads and integrated Radeon 780M graphics.
- A standard AM5 desktop is easier to service, instrument, and recover than a vendor-locked handheld. It also allows later installation of a discrete GPU without changing the baseline CPU platform.
- Mesa's RADV driver supports modern AMD GCN/RDNA GPUs and is commonly included in Linux distributions, providing a documented Vulkan path for the Radeon 780M.
- This provides a stable common target for the controller-first shell, Gaming Mode, optional KDE Desktop Mode, updates, and suspend/resume work.

Sources:
- [AMD Ryzen 7 8700G official specifications](https://www.amd.com/en/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html)
- [Mesa RADV Vulkan driver documentation and supported hardware](https://docs.mesa3d.org/drivers/radv.html)

## Reference configuration

- CPU/APU: AMD Ryzen 7 8700G (Radeon 780M iGPU).
- Motherboard: standard AM5 board with UEFI firmware, documented recovery/flashback process, and no vendor-locked boot chain.
- Memory: 32 GB DDR5 in a matched dual-channel kit. Integrated graphics uses system memory; single-channel configurations are not accepted as the reference.
- Storage: 1 TB NVMe SSD; keep a separate recovery/install medium.
- Network: wired Ethernet for baseline tests; add a Linux-supported Wi-Fi/Bluetooth adapter and record its chipset/firmware.
- Input: common USB gamepad for initial controller qualification; test Bluetooth separately.
- Display: 1080p baseline display; add higher-resolution/refresh testing after baseline stability.

## Graphics and performance expectations

The Radeon 780M is the baseline integrated GPU, not a promise of high-end AAA performance. Establish a repeatable benchmark set and publish resolution, quality settings, frame pacing, driver/kernel/Mesa versions, and thermal limits. Add a separate discrete AMD GPU reference tier before making stronger performance claims.

## Qualification sequence

1. Record exact motherboard revision, BIOS/UEFI version, APU stepping, memory kit/speed, NVMe model, and wireless chipset.
2. Boot the chosen Linux base and verify amdgpu, Mesa RADV/Vulkan, audio, Ethernet, USB, Bluetooth, and controller input.
3. Test cold boot, repeated reboot, suspend/resume, controller wake, display hotplug, audio routing, thermals, and recovery.
4. Validate controller-only navigation through setup, Gaming Mode, game launch/exit, system updates, and Desktop Mode transition.
5. Publish benchmark and compatibility results with exact software versions; test games individually, including anti-cheat/DRM caveats.
6. Add discrete-GPU and handheld devices only as separate qualification tiers.

## Current status

No hardware has been acquired or tested, and no installable ConsoleOS image or game compatibility claim is made. This configuration is the proposed first reproducible reference target.
