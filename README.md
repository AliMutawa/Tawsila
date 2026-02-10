# Tawsila (Expo Prototype)

A professional React Native (Expo) prototype that translates the ride-sharing specification into an interactive bilingual mobile UI (Arabic / English).

## What is implemented

- **Bilingual experience** with instant language toggle and RTL/LTR-aware layout.
- **Authentication module**:
  - Login / Sign-up switch.
  - Passenger / Driver account type switch.
  - Dynamic required fields (including driver-only fields).
- **Passenger app surface**:
  - Ride type selection (Carpool / Express / Private).
  - Distance input.
  - Fare and ETA estimation.
  - Key journey capabilities summary (tracking, communication, wallet, promo).
- **Driver app surface**:
  - Online / Offline status toggle.
  - Request-flow and navigation highlights.
  - KPI cards (earnings, trips, acceptance rate).
- **Admin dashboard surface**:
  - Live counters.
  - Operational and financial analytics highlights.
  - Security and localization compliance highlights.

## Run locally

```bash
npm install
npm start
```

Then press:
- `a` for Android emulator
- `i` for iOS simulator (macOS)
- `w` for web (if web dependencies are available in your environment)
