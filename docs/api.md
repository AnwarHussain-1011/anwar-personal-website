# Backend API Documentation (`/api/v1`)

Interactive OpenAPI / Swagger UI is served automatically at `/docs` when running the FastAPI server.

| Method | Endpoint | Purpose | Request / Body |
|---|---|---|---|
| `GET` | `/api/v1/health` | Service health & capability flags (`llm_configured`, `vlm_configured`, `opencv_available`) | — |
| `GET` | `/api/v1/portfolio` | Core verified identity summary | — |
| `POST` | `/api/v1/contact` | Validate and store contact inquiry in DB (honeypot + rate-limited) | JSON (`name`, `email`, `category`, `subject`, `message`, `honeypot`) |
| `POST` | `/api/v1/assistant/query` | Grounded RAG query over verified portfolio corpus | JSON (`question`, `top_k`) |
| `POST` | `/api/v1/vision/process` | Live OpenCV transform (`grayscale`, `canny`, `clahe`, `otsu`, `gaussian_blur`, `sobel`, `sharpen`) | Multipart (`file`, `operation`) |
| `GET` | `/api/v1/vision/detect/status` | Honest prototype status for PyTorch/YOLO model weights | — |
| `POST` | `/api/v1/vision/vlm` | Configurable VLM image Q&A (requires `LLM_API_KEY` + `VLM_MODEL`) | Multipart (`file`, `question`) |
| `POST` | `/api/v1/documents/upload` | Validate PDF, extract & sanitize text chunks | Multipart (`file`) |
| `POST` | `/api/v1/documents/query` | Retrieve top-k passages from an uploaded PDF | JSON (`document_id`, `question`, `top_k`) |
