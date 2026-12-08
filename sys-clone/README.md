# SysStacks website clone (Next.js)

Pixel-close rebuild of [sysstacks.com](https://sysstacks.com/) as a single Next.js App Router app (frontend + chatbot + contact/careers APIs), ready for Vercel.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill keys when ready
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose |
|---|---|
| `OPENAI_API_KEY` | Chatbot LLM (optional; falls back to FAQ replies) |
| `OPENAI_BASE_URL` | OpenAI-compatible API base (default `https://api.openai.com/v1`) |
| `CHAT_MODEL` | Model name (default `gpt-4o-mini`) |
| `WEB3FORMS_ACCESS_KEY` | Contact / enquiry form delivery |
| `WEB3FORMS_APPLICATION_KEY` | Careers application form (falls back to access key) |
| `CRM_BASE_URL` | Careers openings/apply CRM base URL |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel |

Without keys, pages and chatbot UI still work; chat uses built-in FAQ replies and contact submissions are accepted locally (logged, not emailed).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build

## Deploy (Vercel)

```bash
npx vercel login
npx vercel --prod
```

Then paste the same env vars in the Vercel project settings.

A temporary anonymous preview was published during build (expires ~1 hour unless claimed):

- Preview: https://turbo-scarlet-ed3e0me.tmp.now
- Claim (keep it under your Vercel account): https://vercel.com/claim-deployment?code=91310c48-64c0-4138-bfae-2796038d8c01
