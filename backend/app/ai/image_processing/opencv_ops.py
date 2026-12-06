import base64
import time

import cv2
import numpy as np
from fastapi import HTTPException, status

from app.schemas.api import VisionProcessResponse

SUPPORTED_OPERATIONS = {
    "grayscale",
    "canny",
    "clahe",
    "otsu",
    "gaussian_blur",
    "sobel",
    "sharpen",
}


def process_image_bytes(image_bytes: bytes, operation: str) -> VisionProcessResponse:
    """Run real OpenCV image-processing transforms on validated image bytes."""
    op = operation.strip().lower()
    if op not in SUPPORTED_OPERATIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported operation '{operation}'. Choose from: {sorted(SUPPORTED_OPERATIONS)}.",
        )

    arr = np.frombuffer(image_bytes, dtype=np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Could not decode image bytes.",
        )

    # Bound maximum dimension to 1280px for safe latency and memory use
    h, w = img.shape[:2]
    max_dim = max(h, w)
    if max_dim > 1280:
        scale = 1280.0 / max_dim
        img = cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)

    t0 = time.perf_counter()
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    if op == "grayscale":
        out = gray
    elif op == "canny":
        blurred = cv2.GaussianBlur(gray, (5, 5), 1.2)
        out = cv2.Canny(blurred, 50, 140)
    elif op == "clahe":
        clahe = cv2.createCLAHE(clipLimit=2.5, tileGridSize=(8, 8))
        out = clahe.apply(gray)
    elif op == "otsu":
        blurred = cv2.GaussianBlur(gray, (5, 5), 0)
        _, out = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    elif op == "gaussian_blur":
        out = cv2.GaussianBlur(img, (9, 9), 2.0)
    elif op == "sobel":
        gx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
        gy = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
        mag = cv2.magnitude(gx, gy)
        out = np.clip(mag, 0, 255).astype(np.uint8)
    else:  # sharpen
        kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]], dtype=np.float32)
        out = cv2.filter2D(img, -1, kernel)

    elapsed_ms = (time.perf_counter() - t0) * 1000.0
    ok, encoded = cv2.imencode(".png", out)
    if not ok:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to encode processed image.",
        )

    out_h, out_w = out.shape[:2]
    out_c = 1 if out.ndim == 2 else out.shape[2]
    mean_val = float(np.mean(out))
    std_val = float(np.std(out))
    b64 = base64.b64encode(encoded.tobytes()).decode("ascii")

    return VisionProcessResponse(
        operation=op,
        width=out_w,
        height=out_h,
        channels=out_c,
        processing_ms=round(elapsed_ms, 2),
        mean_intensity=round(mean_val, 2),
        std_intensity=round(std_val, 2),
        processed_image_base64=f"data:image/png;base64,{b64}",
    )
