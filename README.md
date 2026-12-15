# Khmer Housewarming Digital Invitation Template (ពិធីឡើងគេហដ្ឋានថ្មី)

Standalone, **$0 interactive demo template** in Emerald Green & Gold (`#0B382B` / `#C9A34A` / `#F7F1E5`) built with React, Vite, TypeScript, and Tailwind CSS.

## Quick Start (Localhost)

```bash
npm install
npm run dev
```

Open in browser:
- Default preview: `http://localhost:5174`
- Personalized guest preview: `http://localhost:5174/?guest=លោក%20សុខា`

## Customize Demo Content

Edit a single file: [src/config/invitation.ts](src/config/invitation.ts) to change:
- Host names, monogram, and event date/time
- Formal Khmer invitation prose & ceremony schedule timeline
- Google Maps embed & link + contact phone numbers
- Demo KHQR bank label & account name
- Quick preset wishes & initial guestbook messages

## Build & $0 Deployment Later

```bash
npm run build
```

Deploy the static `dist/` folder for **$0** on:
- **Cloudflare Pages** (connect repo or `npx wrangler pages deploy dist`)
- **Firebase Hosting (Spark Plan)** (`firebase deploy --only hosting`)
