import io
import uuid
from dataclasses import dataclass

from fastapi import HTTPException, status
from pypdf import PdfReader
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.core.security import sanitize_untrusted_text
from app.schemas.api import CitationItem, DocumentQueryResponse, DocumentUploadResponse


@dataclass
class IndexedDocument:
    document_id: str
    filename: str
    page_count: int
    chunks: list[tuple[int, str]]


_DOCUMENT_STORE: dict[str, IndexedDocument] = {}
MAX_STORED_DOCS = 20


def ingest_pdf(filename: str, pdf_bytes: bytes) -> DocumentUploadResponse:
    """Extract text page-by-page from a validated PDF and store sanitized chunks in memory."""
    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Could not parse the uploaded PDF file.",
        ) from exc

    chunks: list[tuple[int, str]] = []
    for page_idx, page in enumerate(reader.pages, start=1):
        raw = page.extract_text() or ""
        cleaned = sanitize_untrusted_text(" ".join(raw.split()))
        if not cleaned:
            continue
        step = 650
        overlap = 100
        start = 0
        while start < len(cleaned):
            piece = cleaned[start : start + step].strip()
            if piece:
                chunks.append((page_idx, piece))
            if start + step >= len(cleaned):
                break
            start += step - overlap

    if not chunks:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="No selectable text could be extracted from this PDF (it may be an image-only scan).",
        )

    if len(_DOCUMENT_STORE) >= MAX_STORED_DOCS:
        oldest_key = next(iter(_DOCUMENT_STORE))
        del _DOCUMENT_STORE[oldest_key]

    doc_id = uuid.uuid4().hex[:12]
    safe_name = filename.split("/")[-1].split("\\")[-1][:100]
    _DOCUMENT_STORE[doc_id] = IndexedDocument(
        document_id=doc_id,
        filename=safe_name,
        page_count=len(reader.pages),
        chunks=chunks,
    )

    return DocumentUploadResponse(
        document_id=doc_id,
        filename=safe_name,
        page_count=len(reader.pages),
        chunk_count=len(chunks),
        message="PDF parsed, sanitized against prompt injection, and indexed for retrieval.",
    )


def query_indexed_pdf(document_id: str, question: str, top_k: int = 3) -> DocumentQueryResponse:
    doc = _DOCUMENT_STORE.get(document_id)
    if not doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document ID not found or expired from session memory. Please re-upload the PDF.",
        )

    texts = [chunk_text for _, chunk_text in doc.chunks]
    vec = TfidfVectorizer(stop_words="english")
    matrix = vec.fit_transform(texts)
    q_vec = vec.transform([question])
    sims = cosine_similarity(q_vec, matrix).flatten()
    top_indices = sims.argsort()[::-1][:top_k]

    citations: list[CitationItem] = []
    for idx in top_indices:
        page_num, chunk_text = doc.chunks[int(idx)]
        citations.append(
            CitationItem(
                source=doc.filename,
                section=f"Page {page_num}",
                score=round(float(sims[idx]), 4),
                excerpt=chunk_text,
            )
        )

    summary = (
        f"Retrieved {len(citations)} passage(s) from '{doc.filename}' "
        f"({doc.page_count} page(s), {len(doc.chunks)} indexed chunks)."
    )

    return DocumentQueryResponse(
        document_id=doc.document_id,
        filename=doc.filename,
        citations=citations,
        summary=summary,
    )
