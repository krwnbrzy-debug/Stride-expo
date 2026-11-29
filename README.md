# Stride (Expo / iPhone)

The **React Native + Expo** build of Stride — same local-first running & walking tracker, runnable on your iPhone with **Expo Go**. No account, no server, no API keys. GPS + maps + local storage on device.

This is separate from the web app in `../stride`. Pure logic (`geo`, `format`, `gpx`, `storage` shape) is shared; this version uses **`expo-location`**, **`react-native-maps`** (Apple Maps on iOS, no key in Expo Go), **`react-native-svg`**, and **`@react-native-async-storage/async-storage`**.

## Run on your iPhone (Expo Go)

1. **Install Expo Go** on your iPhone from the **App Store** (get the version matching Expo SDK 58; the current App Store build works).
2. On your computer:
   ```bash
   cd stride-expo
   npm install
   npx expo start        # or: npm start
   ```
3. Put your **iPhone and computer on the same Wi-Fi**.
4. **Scan the QR code**: open the **Camera** app and point at the QR in the terminal (it offers "Open in Expo Go"), or open **Expo Go → Scan QR Code**.
5. When prompted, **allow location access**. Use it outdoors for a good GPS fix.

### If the QR won't connect
- Different networks / firewall? Use a tunnel: `npx expo start --tunnel`.
- Stale cache? `npx expo start --clear`.
- Make sure phone & computer aren't on guest/isolated networks.
- "Project is incompatible with this version of Expo Go" → install the latest Expo Go from the App Store (SDK 58).

### GPS on iPhone
- Requires **location permission** ("When In Use"). Enable in **Settings → Stride → Location** if denied.
- Best **outdoors** with clear sky; accuracy filtering drops poor fixes.
- Recording works in the **foreground**. Background location (screen locked / app minimized) needs extra iOS setup + a development build, not Expo Go.

## Features
Record run/walk with live distance, moving time, avg + current pace, speed, elevation gain, elapsed; pause/resume/finish; paused time excluded; live route map; save name/type/notes; feed with thumbnails + this-week + goal; detail with full map, stats, per-km/mi splits, elevation profile, edit/delete; **GPX share**; stats totals + streak + personal records + weekly chart; km/mi; weight; weekly goal; JSON backup share; local-only `AsyncStorage`.

## Build artifacts
```bash
npx expo export --platform ios   # JS bundle check (native not built)
npx expo prebuild                # native project (for a dev build / EAS)
```
A real App Store / native build uses **EAS Build** / `expo-dev-client`; that's beyond Expo Go. For Apple Maps nothing extra is needed; store builds may need a Google Maps key only for Android.

## Structure
`App.js` (tabs + navigation) · `src/screens/*` · `src/components/*` (RouteMap→react-native-maps, MiniRoute/ElevationProfile→react-native-svg) · `src/lib/{geo,format,gpx,storage,theme}.js`.
