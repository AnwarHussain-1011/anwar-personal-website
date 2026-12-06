# System Architecture

## 1. Monorepo Layout

- `frontend/`: Next.js 15 App Router + TypeScript + Tailwind CSS + Recharts + Framer Motion + Vitest.
- `backend/`: Python FastAPI + Pydantic v2 + SQLAlchemy 2.0 + OpenCV + Scikit-learn + pypdf + Pytest.
- `docs/`: Content audit, architecture, API reference, and deployment instructions.
- `.github/workflows/ci.yml`: Automated frontend and backend quality gates.

## 2. Architectural Principles

1. **Clean Separation of Concerns:** Next.js handles static/server-rendered portfolio content and interactive client islands; FastAPI handles input validation, persistence, OpenCV vision processing, PDF parsing, and RAG retrieval/synthesis.
2. **Zero Model Inference Inside Next.js:** All image processing, retrieval, and external LLM/VLM calls live strictly in `backend/app/ai/`.
3. **Graceful Local Execution:** Runs out of the box with SQLite (`portfolio.db`), local TF-IDF retrieval, and OpenCV without requiring paid cloud API keys or managed databases. Switching `DATABASE_URL` to PostgreSQL activates managed DB persistence with the same SQLAlchemy models.
4. **Demonstration Integrity:** Unconfigured VLM API keys or unmounted PyTorch `.pt` checkpoints return explicit `prototype: true, configured: false` statuses instead of simulated outputs.
5. **Security Controls:**
   - Magic-byte upload validation (`%PDF`, PNG, JPEG) and 5 MB size cap.
   - Sliding-window per-IP rate limiting across contact, assistant, vision, and document routes.
   - Prompt-injection pattern neutralization on retrieved and uploaded PDF excerpts.
   - Honeypot spam protection on the contact form and strict CORS allow-listing.
