# Shared kOS Design and Ecosystem Integration

## Official appearance contract

Use the shared token registry in kOS-Design. The official theme set is exactly Dark, Light, Lamplight, and Liquid Glass. Map semantic tokens consistently across Gaming Mode, Desktop Mode, setup, overlays, and recovery UI.

Supported accent families are amber, slate, blue, green, purple, and red. Focus, selection, and error states must remain visible without relying on color alone.

Liquid Glass is optional. Provide opaque and reduced-transparency fallbacks, especially for game overlays, low-power hardware, and accessibility settings.

## Ecosystem integration

- Use kOS-Core schemas for device metadata and supported sync records.
- Use kOS-Connect for explicit local pairing, transfer, and revocation.
- Keep cloud backup optional; local device-to-device transfer must work offline.
- Game-save synchronization must be opt-in and game-specific.
- Never sync launcher credentials, DRM tokens, private keys, or arbitrary privileged system configuration.
- Controller navigation must expose device and sync permissions without requiring a keyboard or mouse.

## Acceptance checks

- All four official themes work in Gaming Mode and Desktop Mode.
- Focus order and controller selection are visible in every theme.
- Overlay transparency can be disabled independently.
- Sync permissions and revocation are reachable through controller navigation.
- Game-save restore has a conflict/backup strategy before automatic overwrite is enabled.
