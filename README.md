# test-ios-app

A Bun workspace with:

- `apps/server`: a minimal Bun HTTP server
- `apps/web`: a React + Vite web app
- `apps/mobile`: an Expo iOS app kept intentionally simple for Expo Go testing

## Getting started

```bash
bun install
```

## Run each app

```bash
bun run dev:server
bun run dev:web
bun run dev:mobile
```

## iPhone testing

1. Start the mobile app with `bun run dev:mobile`.
2. Scan the QR code in Expo Go on your iPhone.
3. The current mobile app is a simple Hello World screen.

The mobile app uses Expo SDK 54 so it is compatible with Expo Go on a physical device during the current SDK 55 transition window.
