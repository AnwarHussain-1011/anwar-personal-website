# Deployment Guide

## Recommended Production Topology

```text
Visitor -> Cloudflare (DNS/TLS) -> Vercel (Next.js Frontend) -> AWS App Runner / ECS (FastAPI Backend) -> Managed PostgreSQL
```

## 1. Frontend (Vercel)

1. Connect the repository and set **Root Directory** to `frontend`.
2. Configure environment variables:
   - `NEXT_PUBLIC_SITE_URL`: your production HTTPS domain (used for canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD).
   - `NEXT_PUBLIC_API_BASE_URL`: your deployed FastAPI HTTPS origin.
3. Build command: `npm run build`.

## 2. Backend (AWS ECS / App Runner / Railway / Render)

1. Build from `backend/Dockerfile`.
2. Set environment variables from `.env.example`:
   - `APP_ENV=production`
   - `CORS_ORIGINS=https://your-domain.com`
   - `DATABASE_URL=postgresql+psycopg://...` (managed PostgreSQL)
   - Optional: `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL`, `VLM_MODEL` to upgrade Anwar AI and VLM Lab from Deterministic/Prototype mode to live generative synthesis.
   - Optional: `SENTRY_DSN` for error telemetry.
3. Configure health check path `/api/v1/health`.

## 3. Security Checklist Before Go-Live

- Confirm HTTPS is enforced on both frontend and backend origins.
- Restrict `CORS_ORIGINS` strictly to the production frontend domain.
- Never commit `.env` or private identity PDFs (`MY PASSPORT.pdf`, `ARC_2027 (1).pdf`, `NTUT-i_card.pdf`) to Git.
- Verify `/cv/Anwar_Hussain_Sofi_CV.pdf` matches your latest approved CV.
