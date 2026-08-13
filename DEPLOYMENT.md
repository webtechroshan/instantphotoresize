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
   | `NEXT_PUBLIC_ADSENSE_CLIENT` | optional — defaults to `ca-pub-9758480515947533` |
   | `NEXT_PUBLIC_AD_SLOT_*` | optional — one slot ID per position, from AdSense → Ads → By ad unit |

   The publisher ID is already the live one, `public/ads.txt` authorises it, and every ad
   position defaults to the live responsive unit `2349780367` ("IPR - App Responsive"), so ads
   serve without setting anything. Create a separate unit per position and set these variables
   only if you want per-position reporting.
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

- AdMob IDs are already wired for publisher `pub-9758480515947533`: the release build injects
  application ID `ca-app-pub-9758480515947533~4068920679` and uses the live banner, interstitial
  and rewarded-interstitial units, while **debug builds keep Google's test units** — requesting
  real ads from a development device is what gets an account suspended. Both are set in
  `android/app/build.gradle.kts` and `android/app/src/main/java/com/formfit/app/Ads.kt`.
  The rewarded-interstitial unit is defined but not yet shown anywhere in the app.
- Bump `versionCode` and `versionName` in `android/app/build.gradle.kts` for every upload.
- Data Safety form: declare that no data is collected by the app itself, and that the
  advertising SDK collects the advertising ID and approximate location for ads. This must
  match the in-app privacy policy (⋮ menu → Privacy policy).
- Store listing graphics are pre-generated in `store/` (`icon-512.png`,
  `feature-graphic-1024x500.png`); regenerate them after any brand change with
  `node scripts/generate-store-assets.mjs`. Four 1080×2400 phone screenshots captured on an
  emulator are in `store/screenshots/`; they show "Test Ad" placeholders because they were taken
  from a debug build — retake them from a release build if you want live ads in the listing.
