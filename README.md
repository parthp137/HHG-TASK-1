# HH Goa 2026 — Frame & Builder ID Generator

> Upload a photo, get a branded Hacker House Goa 2026 X profile frame or Builder ID card in seconds.

A client-side photo generator built for the **HH Goa Open Trials #FrameInGoa** task.  
All processing happens in the browser — no server-side rendering of user photos.

---

## Features

| Feature | Description |
|---------|-------------|
| **Two formats** | Circular PFP frame (1080×1080) or vertical Builder ID card (1080×1440) |
| **Smart upload** | Drag-and-drop or click. Auto-converts HEIC/HEIF. Validates type and size. |
| **Auto crop** | Squares the photo on upload. Optional manual crop with zoom slider. |
| **Frame controls** | 3 ring themes, 4 stickers, collar text, transparent / white / green background |
| **Card controls** | Name, role, X handle, randomized Goa-themed builder titles, 4 color themes |
| **Live preview** | Canvas re-renders instantly as you edit |
| **Export** | Download PNG. Share to X via Vercel Blob link preview (desktop) or native share sheet (mobile) |
| **Branded visuals** | Animated SVG hero, particle waves, grain overlay, cursor glow |

---

## Tech stack

| Layer | Tools |
|-------|-------|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 with custom `hh.*` design tokens |
| State | Zustand |
| Canvas | Native Canvas 2D API (`drawFrame`, `drawCard`, `exportCanvas`) |
| Image handling | `react-easy-crop`, `heic2any` |
| Animations | Framer Motion + CSS keyframes |
| Sharing | Vercel Blob (`@vercel/blob`) |
| Fonts | Fraunces (display), Space Mono (UI), Baloo 2 (stamp) |

---

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run lint    # ESLint
npm run build   # production build
npm start       # serve the production build
```

---

## How it works

```
1. Upload  →  pick or drop a photo (JPG, PNG, WebP, HEIC)
2. Crop    →  auto-square crop, then fine-tune with zoom slider
3. Customize → ring theme + stickers (frame) / name, role, handle, title (card)
4. Preview  →  live canvas renders the final artwork
5. Export   →  download PNG, or share to X
```

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              Root layout, fonts, metadata, viewport
│   ├── page.tsx                Landing hero + generator section
│   ├── globals.css             Tailwind theme tokens, animations, scrollbar
│   ├── s/
│   │   └── page.tsx            Share landing + dynamic OG/Twitter cards
│   └── api/
│       └── upload-share/
│           └── route.ts        Edge API route for Vercel Blob uploads
│
├── components/
│   ├── brand/
│   │   ├── HeroIllustration.tsx    Animated SVG waves + palm trees + sun
│   │   └── GoaStamp.tsx            Baloo 2 "गोवा" stamp mark
│   ├── generator/
│   │   ├── FormatToggle.tsx        PFP Frame / Builder ID switcher
│   │   ├── StepIndicator.tsx       3-step progress (Photo → Make → Export)
│   │   ├── UploadZone.tsx          Drag-and-drop upload with HEIC support
│   │   ├── CropStage.tsx           react-easy-crop with zoom slider
│   │   ├── FrameCustomizer.tsx     Ring theme, stickers, collar text, bg
│   │   ├── FramePreview.tsx        Canvas render + ring toggle + export
│   │   ├── SamplePreviewToggle.tsx Try with sample avatar toggle
│   │   ├── XPreviewMockup.tsx      Phone mockup preview of X profile
│   │   ├── BuilderForm.tsx         Name, role, handle, title picker
│   │   ├── CardThemeSelector.tsx   4 card theme buttons
│   │   ├── CardPreview.tsx         Canvas render + theme toggle + export
│   │   └── ExportActions.tsx       Download PNG + Share to X
│   ├── AnimatedBackground.tsx     Canvas particles + sine waves
│   ├── GrainOverlay.tsx           SVG noise texture overlay
│   ├── CursorGlow.tsx             Mouse-following spotlight
│   └── ErrorBoundary.tsx          Class-based React error boundary
│
└── lib/
    ├── store.ts               Zustand store (format, images, crop, details, themes)
    ├── utils.ts               cn() classname helper (clsx + tailwind-merge)
    ├── builderTitles.ts       40 random Goa-themed builder titles
    ├── canvas/
    │   ├── drawFrame.ts       Circular frame with ring, stickers, arc text
    │   ├── drawCard.ts        Vertical ID card with sky, palm trees, waves
    │   └── exportCanvas.ts    canvas → Blob → download helper
    └── image/
        ├── heic.ts            HEIC/HEIF → JPEG conversion, validation
        └── cropToDataUrl.ts   Crop area → JPEG data URL
```

---

## Design system

### Color tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `hh-green-900` | `#0D2820` | Deepest background |
| `hh-green-700` | `#12332A` | Primary background |
| `hh-green-500` | `#1C4735` | Cards, accents |
| `hh-green-300` | `#2D6A4F` | Borders, highlights |
| `hh-yellow` | `#F4D35E` | CTAs, rings, stamps |
| `hh-pink` | `#E63888` | Accent, share button |
| `hh-cream` | `#F5EFDF` | Text, surfaces |

### Fonts

| Name | Weight | Usage |
|------|--------|-------|
| Fraunces | 400 / 600 / 900 | Display headings |
| Space Mono | 400 / 700 | UI labels, buttons, body |
| Baloo 2 | 400 / 700 | Goa stamp mark |

---

## Canvas rendering

Both outputs are drawn with the native Canvas 2D API — no external image assets.

**Frame (`drawFrame.ts`)**
- Cover-fit photo clipped to a circle
- Outer ring (theme color) + inner ring (accent)
- Stickers placed evenly on the ring: palm leaf, sun, Goa dot, starfish
- Optional arc text: custom name + "HH GOA 2026"
- Background: transparent / white / green

**Card (`drawCard.ts`)**
- Sky gradient + sun glow + palm trees + animated waves
- Rounded card with shadow, header bar, photo placeholder
- Name (Fraunces 900), role (Space Mono), title badge, X handle
- Footer with event date + rotated Goa stamp
- 4 themes: Sunset, Beach, Parchment, HHGOA24

---

## State management

Zustand store (`src/lib/store.ts`) holds all generator state:

```
format          "frame" | "card"
rawImageUrl     object URL of uploaded file
croppedImageUrl JPEG data URL after crop
cropSettings    { x, y, zoom, aspect }
builderDetails  { name, role, title, handle }
ringTheme       "classic" | "night" | "punch"
frameOptions    { stickers[], nameOnCollar, bgColor }
cardTheme       "sunset" | "beach" | "parchment" | "hhgoa24"
step            { current, total }
```

All state is session-only — nothing is persisted to localStorage or a backend.

---

## Sharing

| Platform | Method |
|----------|--------|
| Mobile | Native Web Share API with image attach |
| Desktop | Upload PNG to Vercel Blob → open `/s?img=...&caption=...` → tweet intent with link |

**Required env vars for production:**

| Variable | Purpose |
|----------|---------|
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob upload (auto-created with `vercel blob store add`) |
| `NEXT_PUBLIC_SITE_URL` | Deployment origin for OG metadata |
| `NEXT_PUBLIC_BLOB_HOSTNAME` | Restrict `/s` images to your Blob host (optional) |

> Download works without any env vars. Share requires a Blob token for desktop link previews.

---

## Known todos

- [ ] Extract shared `drawGoaStamp` / `drawRoundedRect` / `loadImage` / `getCoverFit` into `src/lib/canvas/shapes.ts`
- [ ] Replace emoji sticker icons with canvas-drawn equivalents for consistent export
- [ ] Add accessibility labels and keyboard navigation for crop stage
- [ ] Persist last-used format and theme in `localStorage` for returning users

---

## License

Built for HH Goa 2026 Open Trials.
