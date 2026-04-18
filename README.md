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

## Connect Expo to the Bun server

Start the server so it is reachable on your local network:

```bash
HOST=0.0.0.0 PORT=3001 bun run dev:server
```

Then start Expo with your Mac's LAN IP as the API base URL:

```bash
EXPO_PUBLIC_API_BASE_URL=http://YOUR_MAC_IP:3001 bun run dev:mobile
```

Example:

```bash
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.25:3001 bun run dev:mobile
```

The iOS app calls `GET /health` on launch and shows:

- when the request was attempted
- when the result was received
- the returned health check payload or the network error

## iPhone testing

1. Start the mobile app with `bun run dev:mobile`.
2. Scan the QR code in Expo Go on your iPhone.
3. The current mobile app is a simple Hello World screen.

The mobile app uses Expo SDK 54 so it is compatible with Expo Go on a physical device during the current SDK 55 transition window.
