# Deployment

## Website (Vercel)

1. Push this repository to GitHub (already done) and import it at https://vercel.com/new.
2. Framework preset: **Next.js**. No build command changes are needed.
3. Add the environment variables from `.env.example` under Settings → Environment Variables:

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://instantphotoresize.com` |
   | `NEXT_PUBLIC_GA_ID` | your GA4 ID, e.g. `G-XXXXXXXXXX` |
   | `NEXT_PUBLIC_CLARITY_ID` | your Clarity project ID |
   | `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-…` once AdSense is approved |
   | `NEXT_PUBLIC_AD_SLOT_*` | one slot ID per ad position |

   Leaving the AdSense variables empty keeps every unit on the demo publisher ID with
   `data-adtest="on"`, which renders test ads and records no impressions.
4. Domain: Settings → Domains → add `instantphotoresize.com` and `www`, then point the
   registrar's records at Vercel (usually an `A` record to `76.76.21.21` and a `CNAME` for
   `www` to `cname.vercel-dns.com` — use whatever the Vercel dashboard shows).
5. After the first deploy, submit `https://instantphotoresize.com/sitemap.xml` in Google
   Search Console.

## Android (Play Console)

### One-time: create the upload key

```bash
keytool -genkeypair -v -keystore instantphotoresize-upload.jks \
  -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Keep this file and its passwords safe — losing it means you can no longer update the app.
Never commit it.

### Configure signing

Create `android/keystore.properties` (git-ignored):

```properties
storeFile=/absolute/path/to/instantphotoresize-upload.jks
storePassword=…
keyAlias=upload
keyPassword=…
```

### Build the release bundle

```bash
cd android
./gradlew bundleRelease
# app/build/outputs/bundle/release/app-release.aab
```

Upload that `.aab` to Play Console. Without `keystore.properties` the release build is
unsigned, which Play rejects.

### Before publishing

- Replace the AdMob **test** IDs with your real ones: the application ID in
  `android/app/src/main/AndroidManifest.xml` and the unit IDs in
  `android/app/src/main/java/com/formfit/app/Ads.kt`. Publishing with test IDs earns
  nothing; using real IDs on your own device can get the account suspended.
- Bump `versionCode` and `versionName` in `android/app/build.gradle.kts` for every upload.
- Data Safety form: declare that no data is collected by the app itself, and that the
  advertising SDK collects the advertising ID and approximate location for ads. This must
  match the in-app privacy policy (⋮ menu → Privacy policy).
- Store listing graphics are pre-generated in `store/` (`icon-512.png`,
  `feature-graphic-1024x500.png`); regenerate them after any brand change with
  `node scripts/generate-store-assets.mjs`. Four 1080×2400 phone screenshots captured on an
  emulator are in `store/screenshots/`; retake them once the real AdMob IDs are in, so the
  listing does not show "Test Ad" placeholders.
