# Shared kOS Design and Ecosystem Integration

## Official appearance contract

The official kOS theme set is exactly **Dark, Light, Lamplight and Liquid Glass**. ConsoleOS uses **kOS Navy** as its default branded preset; it is not a fifth official theme family. Pride Spectrum, Bisexual Pride, Trans Pride, Pan Pride and Non-binary Pride are optional community theme variants.

Map semantic tokens consistently across Gaming Mode, Desktop Mode, setup, overlays and recovery UI. Dashboard-specific styling may create a distinct console-generation layout, but it must preserve theme text, surfaces, focus visibility and user-selected accent tokens.

Supported accent families include amber, slate, blue, green, purple and red. Focus, selection and error states must remain visible without relying on color alone.

Liquid Glass is optional. Provide opaque and reduced-transparency fallbacks, especially for game overlays, low-power hardware and accessibility settings.

## Ecosystem integration

- Use kOS-Core schemas for device metadata and supported sync records.
- Use kOS-Connect for explicit local pairing, transfer and revocation.
- Keep cloud backup optional; local device-to-device transfer must work offline.
- Game-save synchronization must be opt-in and game-specific.
- Never sync launcher credentials, DRM tokens, private keys or arbitrary privileged system configuration.
- Controller navigation must expose device and sync permissions without requiring a keyboard or mouse.

## Browser prototype acceptance checks

- All official and community themes apply across all dashboard layouts.
- Accent and wallpaper selections remain independent and persist locally.
- Dashboard layouts do not break the selected theme or cause horizontal overflow at supported viewport sizes.
- Guide overlays remain inside the visible viewport and have a keyboard close path.
- Reduced-motion mode removes nonessential animation.
- Browser-only placeholder actions are clearly labelled and do not claim to control system services.

## Native acceptance checks

- All four official themes work in Gaming Mode and Desktop Mode.
- Focus order and controller selection are visible in every theme.
- Overlay transparency can be disabled independently.
- Sync permissions and revocation are reachable through controller navigation.
- Game-save restore has a conflict/backup strategy before automatic overwrite is enabled.
