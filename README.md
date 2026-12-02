# HEW WRAPPER

A reusable Android WebView wrapper foundation for HEW products. This repository is now dedicated to the wrapper project; the former HEW WORLD source remains preserved on the `main` branch.

## Project goals

- Build separate Android APKs for individual HEW products from one maintained wrapper foundation.
- Use a restricted, HTTPS-only WebView with explicit host allowlisting.
- Request only permissions that a specific product genuinely needs.
- Keep navigation inside approved product domains and handle external links safely.
- Recover gracefully from web-content errors without hiding security warnings.
- Produce reproducible debug builds through GitHub Actions.
- Add signed release builds only after a secure signing process is configured.

## Repository layout

- `src/` — wrapper demo interface and web entry point.
- `capacitor.config.json` — Capacitor Android application identity.
- `wrapper.config.json` — product identity and allowed website origins.
- `scripts/` — validation and build helpers.
- `.github/workflows/android-apk.yml` — automated Android debug APK build.

## Safety principles

The wrapper must not bypass Google Play Protect, suppress Android security warnings, or request broad permissions to make an APK appear trusted. A clean rebuild is not proof that a detection is a false positive. Each APK must be scanned and its exact detection investigated before distribution.

## Development

Requirements: Node.js 20 and Java 17 for the Android workflow.

```bash
npm install
npm run dev
npm run build
```

## Android debug APK

1. Open the repository's **Actions** tab.
2. Select **Build HEW WRAPPER Android APK**.
3. Run the workflow on the `hew-wrapper` branch.
4. Download the generated debug APK artifact from the completed run.

Debug APKs are for testing only. A signed release APK/AAB requires a separately managed signing key and release configuration.

## Product configuration

Set the app name, Android application ID, start URL and exact allowed HTTPS origins in `wrapper.config.json`. Do not add domains until their ownership and purpose have been verified. Never place API keys, passwords or signing credentials in this file.

## Branch strategy

- `main` — preserved former HEW WORLD project.
- `hew-wrapper` — active HEW WRAPPER development.
