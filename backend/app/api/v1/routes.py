import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, HTTPException, Request, UploadFile, status
from sqlalchemy.orm import Session

from app.ai.image_processing.opencv_ops import process_image_bytes
from app.ai.rag.knowledge_base import assistant_service
from app.ai.rag.pdf_ingestor import ingest_pdf, query_indexed_pdf
from app.ai.vlm.service import analyze_image_with_vlm, get_detection_prototype_status
from app.core.config import get_settings
from app.core.security import enforce_rate_limit, read_validated_upload
from app.database.db import get_db
from app.models.entities import ContactSubmission
from app.schemas.api import (
    AssistantQueryRequest,
    AssistantQueryResponse,
    ContactCreateRequest,
    ContactCreateResponse,
    DocumentQueryRequest,
    DocumentQueryResponse,
    DocumentUploadResponse,
    HealthResponse,
    VisionProcessResponse,
    VisionPrototypeStatus,
)

router = APIRouter()


@router.get("/health", response_model=HealthResponse, tags=["System"])
def health_check() -> HealthResponse:
    settings = get_settings()
    return HealthResponse(
        status="ok",
        environment=settings.app_env,
        llm_configured=settings.llm_configured,
        vlm_configured=settings.llm_configured,
        opencv_available=True,
    )


@router.get("/portfolio", tags=["Portfolio"])
def get_portfolio_summary() -> dict:
    return {
        "name": "Anwar Hussain Sofi",
        "chinese_name": "蘇安華",
        "positioning": "AI Engineer | Researcher | Applied Artificial Intelligence",
        "orcid": "0000-0003-1769-7396",
        "github": "https://github.com/AnwarHussain-1011",
        "dblp": "https://dblp.org/pid/442/7759.html",
        "scholar": "https://scholar.google.com/citations?user=2xVOXYoAAAAJ&hl=en",
    }


@router.post("/contact", response_model=ContactCreateResponse, tags=["Contact"])
def submit_contact(
    payload: ContactCreateRequest,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
) -> ContactCreateResponse:
    enforce_rate_limit(request, scope="contact")
    if payload.honeypot:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid form submission.",
        )

    ref_id = str(uuid.uuid4())[:8].upper()
    record = ContactSubmission(
        reference_id=ref_id,
        name=payload.name.strip(),
        email=str(payload.email).strip(),
        category=payload.category,
        subject=payload.subject.strip(),
        message=payload.message.strip(),
    )
    db.add(record)
    db.commit()

    return ContactCreateResponse(
        status="received",
        reference_id=ref_id,
        message="Your message has been validated and recorded.",
    )


@router.post("/assistant/query", response_model=AssistantQueryResponse, tags=["AI Assistant"])
async def query_assistant(
    payload: AssistantQueryRequest,
    request: Request,
) -> AssistantQueryResponse:
    enforce_rate_limit(request, scope="assistant")
    return await assistant_service.answer(payload.question, top_k=payload.top_k)


@router.post("/vision/process", response_model=VisionProcessResponse, tags=["AI Laboratory"])
async def vision_process(
    request: Request,
    file: Annotated[UploadFile, File(...)],
    operation: Annotated[str, Form()] = "clahe",
) -> VisionProcessResponse:
    enforce_rate_limit(request, scope="vision")
    image_bytes = await read_validated_upload(file, allowed_kind="image")
    return process_image_bytes(image_bytes, operation=operation)


@router.get("/vision/detect/status", response_model=VisionPrototypeStatus, tags=["AI Laboratory"])
def vision_detect_status() -> VisionPrototypeStatus:
    return get_detection_prototype_status()


@router.post("/vision/vlm", response_model=VisionPrototypeStatus, tags=["AI Laboratory"])
async def vision_vlm(
    request: Request,
    file: Annotated[UploadFile, File(...)],
    question: Annotated[str, Form(min_length=3, max_length=500)],
) -> VisionPrototypeStatus:
    enforce_rate_limit(request, scope="vlm")
    image_bytes = await read_validated_upload(file, allowed_kind="image")
    return await analyze_image_with_vlm(image_bytes, question=question)


@router.post("/documents/upload", response_model=DocumentUploadResponse, tags=["RAG Documents"])
async def upload_document(
    request: Request,
    file: Annotated[UploadFile, File(...)],
) -> DocumentUploadResponse:
    enforce_rate_limit(request, scope="documents")
    pdf_bytes = await read_validated_upload(file, allowed_kind="pdf")
    return ingest_pdf(file.filename or "uploaded.pdf", pdf_bytes)


@router.post("/documents/query", response_model=DocumentQueryResponse, tags=["RAG Documents"])
def query_document(
    payload: DocumentQueryRequest,
    request: Request,
) -> DocumentQueryResponse:
    enforce_rate_limit(request, scope="documents")
    return query_indexed_pdf(
        document_id=payload.document_id,
        question=payload.question,
        top_k=payload.top_k,
    )
