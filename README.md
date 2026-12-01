# HEW WORLD 🌍

HEW WORLD is an original, mobile-friendly 3D exploration game inspired by the energy and neighbourhoods of Eswatini. It uses original code and procedural 3D scenery; it is not affiliated with GTA and does not use GTA characters or assets.

## Current playable build
- Third-person 3D city with roads, buildings, trees, streetlights and soft shadows
- Original City Plaza, HEW Music Studio and Sunset Market landmarks
- Walk and drive modes with a drivable blue car
- Animated walking legs, chase camera and speed readout
- Exploration objectives with in-game credits
- Mobile touch controls, keyboard controls and minimap-style HUD
- Installable PWA support and offline app-shell caching

## Play online
Open the production site: https://hew-world.vercel.app

On Android, open the site in Chrome, use the browser menu and choose **Install app** or **Add to Home screen** when available. This installs the web app; it is not the same as a standalone APK.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Android APK build
The repository includes `.github/workflows/android-apk.yml`. In GitHub:
1. Open the repository's **Actions** tab.
2. Select **Build HEW WORLD Android APK**.
3. Choose **Run workflow** on the `main` branch.
4. When the run succeeds, open the run and download the **HEW-WORLD-Android-APK** artifact.

The workflow generates the Capacitor Android project, builds a debug APK and uploads it as a temporary workflow artifact. A debug APK is suitable for testing; a signed release APK/AAB and Play Store release require a separate signing setup.

## Controls
- Walk: WASD or arrow keys; use the on-screen directional pad on mobile
- Enter/exit vehicle: **GET IN CAR / GET OUT**
- Drive: forward/back and left/right controls

## Development roadmap
- Larger connected districts and more detailed Eswatini-inspired locations
- Better vehicle physics, traffic and ambient audio
- Day/night and weather systems
- More exploration missions, shops and customisable player profile
- Optimised Android performance and signed release packaging
