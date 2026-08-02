# Instant Photo Resize — exam photo & signature resizer

Free, privacy-first tool that resizes a photo or signature to the exact pixel dimensions and KB
range demanded by Indian government exam and identity application forms (SSC, RRB, IBPS, UPSC, NEET,
passport, PAN, visa and more).

All image processing runs in the browser — nothing is uploaded to a server.

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript + Tailwind CSS v4
- Canvas-based crop / compression engine (`src/lib/image.ts`)
- Preset database of exam specifications (`src/data/presets.ts`) drives both the tool and the
  programmatically generated SEO pages

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Tool + hub page |
| `/size/[slug]` | One page per exam + document type, e.g. `/size/ssc-cgl-photo-size` |
| `/exam/[slug]` | All requirements for a single exam |
| `/exams`, `/sizes` | Index pages |
| `/faq`, `/about`, `/privacy` | Content pages |
| `/sitemap.xml`, `/robots.txt` | Generated from the preset database |

## Local development

```bash
npm install
cp .env.example .env.local   # optional: analytics IDs
npm run dev
```

Then open http://localhost:3000.

```bash
npm run lint     # eslint
npm run build    # production build (also typechecks)
```

## Adding an exam

Append an entry to `EXAMS` in `src/data/presets.ts`. Every entry automatically produces a tool
preset, an `/exam/...` page, one `/size/...` page per document type, and sitemap entries.

## Android app

`android/` holds a Kotlin + Jetpack Compose app with the same crop → exact px → KB-targeted
compression pipeline, plus save-to-gallery, share, and an `ACTION_SEND` intent filter so a photo can
be sent to Instant Photo Resize straight from Gallery or WhatsApp.

```bash
cd android
./gradlew assembleDebug     # app/build/outputs/apk/debug/app-debug.apk
```

The preset table is generated from the web app's data so both stay in sync:

```bash
node scripts/generate-android-presets.mjs
```

## Deployment

Deploy on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs, the
sitemap and `robots.txt` point at the right host.
