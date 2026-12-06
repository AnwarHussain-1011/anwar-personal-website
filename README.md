# Anwar Hussain Sofi — AI Engineering & Research Portfolio

Production-ready, full-stack personal research and engineering portfolio for **Anwar Hussain Sofi (蘇安華)**, built with **Next.js 15 (App Router, TypeScript, Tailwind CSS)** and **FastAPI (Python 3.11+, SQLAlchemy, OpenCV, Scikit-learn, Pydantic)**.

> **Verification & Zero-Fabrication Standard:** All academic qualifications, GPAs, publication details, EMBRACE-MTL & SiameseCV experimental metrics, and competition awards are sourced strictly from verified primary documents in `c:\Users\sclab\Desktop\Anwar_Docs`. See [`docs/content-audit.md`](./docs/content-audit.md) for the complete provenance audit and pending items.

---

## Key Features

- **12 Dedicated Routes:** Home, About & Research Philosophy, Experience, Education, Research (with 19-part study pages), Publications (with BibTeX copy & DOI links), Projects (filterable & searchable with 16-part technical specs), AI Laboratory, Anwar AI Assistant, Skills Evidence Matrix, CV (interactive + downloadable PDF + print layout), and Contact.
- **Interactive Research Visualizations:** Recharts ablation and architecture comparisons using exact values from `Anwar_Thesis_Final_Version.pdf` and `SiameseCV_Final_Submission_revised_tracked.docx`.
- **Anwar AI (Grounded RAG Assistant):** TF-IDF retrieval over verified portfolio chunks with source citations, prompt-injection sanitization, rate limiting, and optional OpenAI-compatible LLM synthesis (falls back cleanly to Deterministic Grounded Retrieval Mode when `LLM_API_KEY` is unset).
- **Interactive AI Laboratory:**
  - **Live OpenCV Pipeline:** Upload PNG/JPEG or pick authentic embryo microscopy samples to run CLAHE, Canny, Otsu, Sobel, Grayscale, Gaussian Blur, or Sharpen with real latency & pixel statistics.
  - **PDF RAG Lab:** Upload text-selectable PDFs (magic-byte validated), parse with `pypdf`, sanitize, and query with page citations.
  - **VLM & Model Weights Prototypes:** Honest integration endpoints that clearly explain configuration requirements rather than fabricating inference results.

---

## Local Development

### 1. Environment Configuration
Copy `.env.example` to `.env` (or `backend/.env` and `frontend/.env.local`):
```powershell
Copy-Item .env.example backend\.env
```

### 2. Run the FastAPI Backend
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```
- API root: `http://localhost:8000`
- Interactive Swagger / OpenAPI docs: `http://localhost:8000/docs`

### 3. Run the Next.js Frontend
```powershell
cd frontend
npm run dev
```
- Portfolio website: `http://localhost:3000`

### 4. Run with Docker Compose
```bash
docker compose up --build
```
To include a local PostgreSQL container:
```bash
docker compose --profile postgres up --build
```

---

## Testing & Quality Checks

### Frontend
```powershell
cd frontend
npm run typecheck
npm run lint
npm test
npm run build
```

### Backend
```powershell
cd backend
.\.venv\Scripts\python.exe -m ruff check app tests
.\.venv\Scripts\python.exe -m mypy app
.\.venv\Scripts\python.exe -m pytest -q
```

---

## Documentation Index

- [`docs/content-audit.md`](./docs/content-audit.md) — Verified provenance, cross-document discrepancies, and missing assets requiring user confirmation.
- [`docs/architecture.md`](./docs/architecture.md) — Monorepo, frontend/backend separation, security controls, and data flow.
- [`docs/api.md`](./docs/api.md) — FastAPI v1 endpoint contracts and schemas.
- [`docs/deployment.md`](./docs/deployment.md) — Vercel + Cloud container + PostgreSQL + CI/CD deployment guide.
