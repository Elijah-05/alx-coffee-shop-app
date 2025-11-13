```markdown
# alx-coffee-shop-app

This repository contains the completed Coffee Shop mobile UI implemented with Expo (React Native + TypeScript) and NativeWind (Tailwind-style classes).

This project was built as part of the React Native UI Implementation Challenge required by ALX. The goal was to translate the provided Figma design into a pixel-accurate, responsive mobile app.

## What I implemented

- Screens matching the Figma coffee shop design (UI-only):
  - Home (tabbed layout with search, promo card and product list)
  - Detail (product detail page with image, description, size selector and buy button)
  - Order (order checkout page with delivery/pickup toggle, address, cart item and payment summary)
  - Delivery (map placeholder + delivery ETA, progress and courier info)

- Reusable components where appropriate (examples in `app/components/`): `HomeHeader`, `CoffeeCard`.
- Tailwind-style styling via NativeWind (className usage across components).
- Assets used from `/assets` (icons and images exported from the design).

If you want to review the UI quickly, open the app and navigate to the corresponding routes (`/`, `/detail`, `/order`, `/delivery`).

## Tech stack

- Expo (React Native)
- TypeScript
- NativeWind (Tailwind for React Native)
- File-based routing (Expo Router)

## Prerequisites

- Node.js (LTS recommended)
- npm
- Expo CLI (optional, `npx expo` is used in the examples)
- iOS Simulator (macOS) or Android emulator / Expo Go on a physical device

## Install & run

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npx expo start
```

3. Open the app

- Use the CLI to open an iOS Simulator or Android emulator, or
- Scan the QR code with Expo Go on your device.

## Project structure (important files)

- `app/` - application source using file-based routing
  - `app/index.tsx` (home route)
  - `app/detail.tsx` (detail page)
  - `app/order.tsx` (order/checkout page)
  - `app/delivery.tsx` (delivery / tracking page)
  - `app/components/` - small reusable components (e.g. `HomeHeader.tsx`, `CoffeeCard.tsx`)
- `assets/` - images and icons used by the UI
- `tailwind.config.js` / `nativewind` setup for styling

## Notes about assets

All images and icons used in the UI are included in the `assets/` folder. If you prefer higher-resolution or alternate icons, replace the files in that folder and the components will pick them up (paths in components use relative `require()` imports).

## How I validated the UI

- Ran the app in Expo (simulator / device) and visually compared to the Figma mockups.
- Ensured components use responsive Tailwind classes to behave well on different screen sizes.

## Demo / submission checklist

1. Record a short demo video (10–60 seconds) showcasing:
   - App launch
   - Home screen scrolling
   - Opening a product -> Detail screen
   - Going to Order and Delivery screens
2. Upload the recording to LinkedIn/X/Instagram/TikTok and tag/credit the original Figma designer.
3. Submit links in the submission portal: social post + GitHub repository URL.

Suggested short caption for the social post:

> Built the Coffee Shop mobile UI from Figma to React Native (Expo + TypeScript + NativeWind). Pixel-perfect UI, responsive layout, and reusable components — demo attached. #reactnative #expo #tailwindcss

## Next steps / optional improvements

- Wire up navigation between screens if you want in-app flows (the files are standalone routes and can be hooked into the router).
- Replace the map placeholder with a real MapView (react-native-maps) and show live courier location.
- Add animations (shared element transitions, press animations) for a smoother UX.
- Add unit / snapshot tests for components.

## License

This project is provided as part of a coding challenge. Use the code and assets for learning and portfolio purposes.

---

If you'd like, I can also add a short CONTRIBUTING or a demo GIF in the README — tell me which screens you'd like shown and I'll generate it.
```
