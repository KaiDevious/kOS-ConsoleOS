# Reference Console Hardware Selection Criteria

**Status:** No reference hardware selected. Do not promise universal game or handheld compatibility.

## Required gates

A candidate console/PC must have:
- x86_64 or explicitly supported ARM64 CPU architecture.
- Supported graphics stack with documented Mesa/Vulkan driver support.
- Working audio, controller input, Wi-Fi/Ethernet, Bluetooth, storage, and power management.
- Accessible firmware/boot configuration and a documented recovery route.
- A practical way to validate suspend/resume, thermal behavior, and controller wake.
- Clear licensing and redistribution terms for required firmware and drivers.

## Qualification sequence

1. Record exact model, CPU/GPU, RAM, storage, firmware, wireless chipset, and controller.
2. Boot the chosen Linux base and validate graphics acceleration and input.
3. Launch a fixed set of open-source test applications and publish results.
4. Validate Gaming Mode controller navigation, Desktop Mode transition, suspend/resume, and recovery.
5. Add game compatibility claims only with per-title test results and caveats for anti-cheat/DRM/publisher restrictions.

A generic PC image is not a supported product until it has a tested hardware matrix and recovery procedure.
