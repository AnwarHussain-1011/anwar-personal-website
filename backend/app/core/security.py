import re
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, UploadFile, status

from app.core.config import get_settings

_RATE_BUCKETS: dict[str, deque[float]] = defaultdict(deque)

INJECTION_PATTERNS = [
    re.compile(r"ignore\s+(all\s+)?previous\s+instructions", re.IGNORECASE),
    re.compile(r"disregard\s+(the\s+)?system\s+prompt", re.IGNORECASE),
    re.compile(r"you\s+are\s+now\s+(a|an)", re.IGNORECASE),
    re.compile(r"<\s*/?\s*system\s*>", re.IGNORECASE),
]

ALLOWED_IMAGE_SIGNATURES = (
    b"\x89PNG\r\n\x1a\n",  # PNG
    b"\xff\xd8\xff",       # JPEG
)


def enforce_rate_limit(request: Request, scope: str = "default") -> None:
    """In-memory sliding-window rate limiter keyed by client IP and route scope."""
    settings = get_settings()
    client_ip = request.client.host if request.client else "unknown"
    key = f"{scope}:{client_ip}"
    now = time.monotonic()
    window = float(settings.rate_limit_window_seconds)
    bucket = _RATE_BUCKETS[key]

    while bucket and (now - bucket[0]) > window:
        bucket.popleft()

    if len(bucket) >= settings.rate_limit_requests:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Please wait before sending more requests.",
        )
    bucket.append(now)


async def read_validated_upload(
    file: UploadFile,
    allowed_kind: str,
) -> bytes:
    """Read and validate uploaded image or PDF bytes without trusting filename alone."""
    settings = get_settings()
    data = await file.read(settings.max_upload_bytes + 1)
    if not data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )
    if len(data) > settings.max_upload_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File exceeds maximum allowed size of {settings.max_upload_bytes // (1024 * 1024)} MB.",
        )

    if allowed_kind == "image":
        if not any(data.startswith(sig) for sig in ALLOWED_IMAGE_SIGNATURES):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only valid PNG or JPEG images are accepted.",
            )
    elif allowed_kind == "pdf":
        if not data.startswith(b"%PDF"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only valid PDF files are accepted.",
            )
    else:
        raise ValueError(f"Unsupported upload kind: {allowed_kind}")

    return data


def sanitize_untrusted_text(text: str) -> str:
    """Neutralize common prompt-injection phrases inside retrieved or uploaded documents."""
    cleaned = text
    for pattern in INJECTION_PATTERNS:
        cleaned = pattern.sub("[redacted-instruction]", cleaned)
    return cleaned.strip()
