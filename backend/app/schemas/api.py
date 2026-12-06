from typing import Literal

from pydantic import BaseModel, EmailStr, Field


class HealthResponse(BaseModel):
    status: str
    environment: str
    llm_configured: bool
    vlm_configured: bool
    opencv_available: bool


class ContactCreateRequest(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    category: Literal[
        "Job opportunity",
        "Internship",
        "PhD opportunity",
        "Research collaboration",
        "Technical discussion",
        "Other",
    ]
    subject: str = Field(min_length=4, max_length=150)
    message: str = Field(min_length=15, max_length=3000)
    honeypot: str = Field(default="", max_length=0)


class ContactCreateResponse(BaseModel):
    status: str
    reference_id: str
    message: str


class CitationItem(BaseModel):
    source: str
    section: str
    score: float
    excerpt: str


class AssistantQueryRequest(BaseModel):
    question: str = Field(min_length=2, max_length=1000)
    top_k: int = Field(default=4, ge=1, le=8)


class AssistantQueryResponse(BaseModel):
    mode: Literal["llm_synthesized_rag", "deterministic_grounded_retrieval"]
    answer: str
    citations: list[CitationItem]
    disclaimer: str


class VisionProcessResponse(BaseModel):
    operation: str
    width: int
    height: int
    channels: int
    processing_ms: float
    mean_intensity: float
    std_intensity: float
    processed_image_base64: str


class VisionPrototypeStatus(BaseModel):
    prototype: bool
    configured: bool
    model_name: str | None = None
    message: str
    setup_instructions: list[str]
    answer: str | None = None


class DocumentUploadResponse(BaseModel):
    document_id: str
    filename: str
    page_count: int
    chunk_count: int
    message: str


class DocumentQueryRequest(BaseModel):
    document_id: str = Field(min_length=4, max_length=64)
    question: str = Field(min_length=2, max_length=1000)
    top_k: int = Field(default=3, ge=1, le=6)


class DocumentQueryResponse(BaseModel):
    document_id: str
    filename: str
    citations: list[CitationItem]
    summary: str
