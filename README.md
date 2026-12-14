# THE GRID

> **Enter the Grid. Experience Spotify beyond the interface.**

![Version](https://img.shields.io/badge/version-1.0.0-70e8ff?style=for-the-badge)
![Spicetify](https://img.shields.io/badge/Spicetify-Theme-70e8ff?style=for-the-badge)
![Themes](https://img.shields.io/badge/Color_Schemes-9-b26bff?style=for-the-badge)

## About

**The Grid** is an immersive, skeuomorphic theme for Spicetify inspired by the visual universe of TRON.

Rather than simply changing Spotify's colors, The Grid transforms its interface into a futuristic digital environment, combining illuminated circuits, metallic surfaces, holographic elements, animated backgrounds and interactive Identity Discs.

Designed for users who want Spotify to feel like a digital world of its own.

## Features

- **Skeuomorphic interface** — Metallic surfaces, illuminated borders, futuristic panels and layered visual elements.
- **Nine color schemes** — Inspired by characters and environments from the TRON universe.
- **Animated Identity Discs** — Rotating structures surrounding stationary album artwork.
- **Unique disc designs** — Different geometries and circuit patterns depending on the selected color scheme.
- **Holographic album artwork** — Digital scanlines and illuminated details.
- **Floating player console** — Custom playback controls with a futuristic HUD.
- **Now Playing customization** — An immersive redesign of Spotify's native Now Playing panel.
- **Animated backgrounds** — Digital cityscapes, circuit patterns and light cycles.
- **Reactive visual effects** — Dynamic interface animations and simulated signal visualization.
- **Live theme switching** — Change color schemes without restarting Spotify.
- **Performance presets** — Adjust visual complexity according to your hardware.
- **Persistent preferences** — Your selected settings are saved automatically.

## Color Schemes

| Scheme | Color | Identity Disc |
| --- | --- | --- |
| Flynn | Cyan | Classic Legacy disc |
| CLU | Gold | Angular illuminated circuits |
| Rinzler | Orange | Dual-disc inspired design |
| Quorra | Ice White | Classic ISO-inspired disc |
| Ares | Red | Symmetrical triangular disc |
| Sierra | Purple | Custom Automata-inspired disc |
| Thorne | Lime Green | Faceted disc with luminous fractures |
| Abraxas | Electric Yellow | Fragmented disc with broken circuits |
| Yori | Neon Pink | Orbital arcs and illuminated junctions |

Each color scheme changes the overall atmosphere of the interface, including its illumination, panels, controls, backgrounds and Identity Discs.

## Identity Discs

Identity Discs are one of the central visual elements of The Grid.

The discs are rendered using scalable vector graphics and CSS, allowing them to maintain their visual quality at different resolutions.

The album artwork remains stationary while the surrounding disc rotates independently.

### FLYNN

![FLYNN Identity Disc preview](preview/grid.png)

The classic circular Identity Disc inspired by TRON: Legacy, featuring cyan illumination and a dark metallic structure.

### CLU

![CLU Identity Disc preview](preview/clu.png)

A golden Identity Disc featuring angular circuitry, double illuminated rings and mechanical details.

### RINZLER

![RINZLER Identity Disc preview](preview/rinzler.png)

An orange Identity Disc inspired by Rinzler's dual-disc configuration, featuring additional concentric layers.

### QUORRA

![QUORRA Identity Disc preview](preview/quorra.png)

A clean, white illuminated disc inspired by the visual identity of the ISOs.

### ARES

![ARES Identity Disc preview](preview/ares.png)

A red, industrial-style disc inspired by TRON: Ares, featuring a triangular profile, mechanical connectors and 120-degree rotational symmetry.

### SIERRA

![SIERRA Identity Disc preview](preview/sierra.png)

A purple Identity Disc inspired by the Automata aesthetic, featuring segmented circuitry and violet illumination.

Sierra's disc is an original artistic interpretation created specifically for this theme.

### THORNE

![THORNE Identity Disc preview](preview/thorne.webp)

A lime-green Identity Disc with dark, angular facets separated by luminous fractures.

### ABRAXAS

![ABRAXAS Identity Disc preview](preview/abraxas.webp)

An electric-yellow disc with jagged fragments and broken circuits set against dark facets.

### YORI

![YORI Identity Disc preview](preview/yori.webp)

A neon-pink disc with orbital arcs, violet surfaces, and four illuminated junctions.

## Player Console

The Grid includes a custom floating playback console designed to resemble a control terminal inside the digital world.

The console includes:

- Track and artist information.
- Animated Identity Disc.
- Playback progress and seeking.
- Play, pause, previous and next controls.
- Shuffle and repeat controls.
- Track liking.
- Volume controls.
- Simulated spectrum visualization.
- Access to Spotify's native player tools.
- Color scheme switching.
- Performance settings.
- Collapsible interface.

## Installation

### Requirements

- Spotify Desktop.
- Spicetify.
- Spicetify Marketplace, for Marketplace installation.

Visit the official [Spicetify documentation](https://spicetify.app/) for installation instructions.

### Marketplace

Once The Grid is available on the Spicetify Marketplace:

1. Open Spotify.
2. Navigate to Marketplace.
3. Select the Themes tab.
4. Search for **The Grid**.
5. Install the theme.
6. Allow the required theme scripts if prompted.

### Manual Installation

Download the latest release and extract its contents into a folder named `The Grid` inside your Spicetify Themes directory.

To locate your Spicetify configuration directory, run:

    spicetify config-dir

The directory structure should look like this:

    Themes/
    └── The Grid/
        ├── color.ini
        ├── user.css
        └── theme.js

Apply the theme using the following commands:

    spicetify config current_theme "The Grid"
    spicetify config color_scheme Flynn
    spicetify config inject_css 1
    spicetify config replace_colors 1
    spicetify config inject_theme_js 1
    spicetify apply

## Changing Color Schemes

Color schemes can be changed directly through the theme's interface or through the Spicetify command line.

    spicetify config color_scheme Flynn
    spicetify apply

Available scheme names:

- Flynn
- CLU
- Rinzler
- Quorra
- Ares
- Sierra
- Thorne
- Abraxas
- Yori

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl + Alt + C | Cycle color schemes |
| Ctrl + Alt + P | Cycle performance presets |
| Ctrl + Alt + T | Toggle visual effects |
| Ctrl + Alt + H | Toggle the floating console |
| Ctrl + Alt + B | Toggle the native player bar |

## Performance

The Grid includes three performance presets to balance visual fidelity and system resource usage.

If you experience reduced responsiveness, excessive resource usage or animation stuttering, try changing the performance preset or disabling visual effects.

The theme also includes support for reduced-motion preferences.

## Troubleshooting

### The theme is not displaying correctly

Make sure CSS injection, color replacement and theme JavaScript are enabled:

    spicetify config inject_css 1 replace_colors 1 inject_theme_js 1
    spicetify apply

### Identity Discs or animations are missing

Verify that `theme.js` is installed and enabled.

JavaScript is required for several of the theme's interactive and animated features.

### Playback controls are not responding

Make sure you are running a compatible version of Spicetify and Spotify Desktop.

Spotify updates may introduce changes that temporarily affect custom themes.

### Restore Spotify's original appearance

    spicetify restore

## Project Structure

    The Grid/
    ├── manifest.json
    ├── color.ini
    ├── user.css
    ├── theme.js
    ├── preview/               # Scheme screenshots
    ├── README.md
    ├── README.pt-BR.md
    ├── CHANGELOG.md
    ├── PUBLISHING.md
    └── VERSION

## Version History

### Unreleased

- Added Thorne, Abraxas, and Yori, each with a distinct color scheme and Identity Disc.
- Renamed the cyan Grid color scheme to Flynn.

### V1.0.0 — Initial Release

- Initial public release of The Grid.
- Six complete color schemes.
- Custom Identity Disc geometries.
- Symmetrical Ares Identity Disc.
- Redesigned Now Playing panel.
- Floating player console.
- Holographic album artwork.
- Animated digital environments.
- Live color scheme switching.
- Performance presets.
- Persistent preferences.
- Spicetify Marketplace publication preparation.

See [CHANGELOG.md](CHANGELOG.md) for future updates.

## Compatibility

The Grid is designed for Spotify Desktop running Spicetify.

Compatibility may vary depending on the Spotify client version, Spicetify version and other installed customizations.

The standalone fullscreen player extension is not included in this theme.

## Feedback and Contributions

Suggestions, bug reports and feature requests are welcome.

When reporting an issue, please include:

- Spotify version.
- Spicetify version.
- Operating system.
- Selected color scheme.
- Description of the issue.
- Screenshots, when applicable.

## Credits

- **TRON Universe** — Visual and artistic inspiration.
- **Spicetify** — Spotify customization framework.
- **Orbitron and Rajdhani** — Typography provided through Google Fonts.
- **Spicetify Community** — Documentation and customization ecosystem.

## License

The theme's source code license is pending selection.

Third-party fonts remain subject to their respective licenses. Orbitron is used for futuristic, TRON-inspired headings; Rajdhani is used for body text.

## Disclaimer

The Grid is an unofficial, fan-made customization project.

It is not affiliated with, endorsed by or sponsored by Disney, Spotify or Spicetify.

TRON, its characters and related intellectual property belong to their respective rights holders.

---

**THE GRID // V1.0.0**

*End of line.*
