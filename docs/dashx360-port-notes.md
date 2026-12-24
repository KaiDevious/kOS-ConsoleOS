# DashX360 reference and Blades port

## Reference

- Project: [ZivvoZ/DashX360](https://github.com/ZivvoZ/dashx360)
- Upstream README: `readme.md`
- Relevant upstream feature description: Blades categories (Marketplace, Xbox Live, Games, Media, System), animated navigation, a Guide overlay, and keyboard/mouse/controller support.
- Upstream source files inspected during research included `BladeCenterHost.cs`, `DashboardInputRouter.cs`, `BladesGuideWindow.xaml`, and Blades theme resource dictionaries.

## Licensing and asset boundary

The upstream repository currently has no root `LICENSE` file. Its README invites people to help improve or build on the project and requests credit to Xbox/Microsoft, DashX360, and its creator. The README is not a substitute for a formal software license. Do not copy upstream source code into this repository unless the author grants permission or supplies an applicable license.

The upstream README also states that DashX360 includes original Xbox 360 graphical and audio assets that remain the property of their respective rights holders. This ConsoleOS implementation does not bundle those assets.

## What this branch implements

The ConsoleOS Blades view is an independently authored HTML/CSS/JavaScript implementation inspired by the publicly described interaction model:

- Five selectable category blades: Marketplace, Xbox Live, Games, Media, and System.
- Animated active-blade focus and category content transitions.
- Keyboard navigation with Left/Right or A/D, Enter to activate, and F1 / Alt+G to open the Guide.
- Mouse selection and clickable content cards.
- A ConsoleOS-styled Guide overlay using the existing local Guide UI.
- Responsive layout and the existing kOS personalization settings.

This is a browser UI recreation, not an Xbox 360 emulator and not an implementation of Microsoft's original dashboard executable. App cards remain placeholders until real local services are integrated.

## Next steps

1. Refine blade geometry, transition timing, and focus movement against reference screenshots/video.
2. Expand the Guide pages and add working local profile, audio, and notification settings.
3. Add NXE as a separately implemented dashboard, then continue with Metro and the other selectable layouts.
4. Keep keyboard/mouse as the primary interaction path while retaining controller support in the architecture.
5. Keep all third-party assets separately licensed and attributed; do not commit extracted Microsoft dashboard files or sounds.
