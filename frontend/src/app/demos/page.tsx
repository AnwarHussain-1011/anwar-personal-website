"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Cpu,
  Eye,
  FileSearch,
  Image as ImageIcon,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { apiFetch } from "@/lib/api";
import { RESEARCH_STUDIES } from "@/data/research";
import {
  EmbraceAblationChart,
  SiameseComparisonChart,
} from "@/components/research/AblationCharts";

type TabId = "opencv" | "metrics" | "rag-pdf" | "vlm" | "detection";

const SAMPLE_IMAGES = [
  { label: "Embryo Sample 1", path: "/demo-assets/embryo-sample-1.jpg" },
  { label: "Embryo Sample 2", path: "/demo-assets/embryo-sample-2.png" },
  { label: "Embryo Sample 3", path: "/demo-assets/embryo-sample-3.png" },
];

const OPENCV_OPS = [
  { id: "clahe", label: "CLAHE Contrast Enhancement" },
  { id: "canny", label: "Canny Edge Detection" },
  { id: "otsu", label: "Otsu Binary Thresholding" },
  { id: "sobel", label: "Sobel Gradient Magnitude" },
  { id: "grayscale", label: "Grayscale Conversion" },
  { id: "gaussian_blur", label: "Gaussian Smoothing" },
  { id: "sharpen", label: "Laplacian Sharpening" },
];

export default function DemosPage() {
  const [tab, setTab] = useState<TabId>("opencv");

  // OpenCV Lab state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(SAMPLE_IMAGES[0].path);
  const [operation, setOperation] = useState<string>("clahe");
  const [cvResult, setCvResult] = useState<{
    operation: string;
    width: number;
    height: number;
    channels: number;
    processing_ms: number;
    mean_intensity: number;
    std_intensity: number;
    processed_image_base64: string;
  } | null>(null);
  const [cvLoading, setCvLoading] = useState(false);
  const [cvError, setCvError] = useState<string | null>(null);

  // VLM Lab state
  const [vlmQuestion, setVlmQuestion] = useState(
    "Describe the visible structures and contrast in this microscopy image."
  );
  const [vlmResponse, setVlmResponse] = useState<{
    prototype: boolean;
    configured: boolean;
    model_name: string | null;
    message: string;
    setup_instructions: string[];
    answer: string | null;
  } | null>(null);
  const [vlmLoading, setVlmLoading] = useState(false);
  const [vlmError, setVlmError] = useState<string | null>(null);

  // Detection status state
  const [detStatus, setDetStatus] = useState<{
    prototype: boolean;
    configured: boolean;
    message: string;
    setup_instructions: string[];
  } | null>(null);

  // PDF RAG Lab state
  const [pdfDoc, setPdfDoc] = useState<{
    document_id: string;
    filename: string;
    page_count: number;
    chunk_count: number;
  } | null>(null);
  const [pdfQuery, setPdfQuery] = useState("");
  const [pdfAnswer, setPdfAnswer] = useState<{
    summary: string;
    citations: { source: string; section: string; score: number; excerpt: string }[];
  } | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const embraceStudy = RESEARCH_STUDIES.find((s) => s.slug === "embrace-mtl")!;
  const siameseStudy = RESEARCH_STUDIES.find((s) => s.slug === "siamesecv")!;

  const resolveCurrentImageBlob = async (): Promise<{ blob: Blob; filename: string }> => {
    if (selectedFile) {
      return { blob: selectedFile, filename: selectedFile.name };
    }
    const res = await fetch(previewUrl);
    const blob = await res.blob();
    return { blob, filename: "sample-embryo.jpg" };
  };

  const runOpenCv = async () => {
    setCvLoading(true);
    setCvError(null);
    try {
      const { blob, filename } = await resolveCurrentImageBlob();
      const form = new FormData();
      form.append("file", blob, filename);
      form.append("operation", operation);

      const data = await apiFetch<typeof cvResult>("/api/v1/vision/process", {
        method: "POST",
        body: form,
      });
      setCvResult(data);
    } catch (err) {
      setCvError(
        err instanceof Error
          ? `${err.message} (Ensure FastAPI backend is running on port 8000.)`
          : "OpenCV backend unavailable."
      );
    } finally {
      setCvLoading(false);
    }
  };

  const runVlm = async () => {
    setVlmLoading(true);
    setVlmError(null);
    try {
      const { blob, filename } = await resolveCurrentImageBlob();
      const form = new FormData();
      form.append("file", blob, filename);
      form.append("question", vlmQuestion);
      const data = await apiFetch<typeof vlmResponse>("/api/v1/vision/vlm", {
        method: "POST",
        body: form,
      });
      setVlmResponse(data);
    } catch (err) {
      setVlmError(err instanceof Error ? err.message : "VLM endpoint unavailable.");
    } finally {
      setVlmLoading(false);
    }
  };

  const checkDetectionStatus = async () => {
    try {
      const data = await apiFetch<typeof detStatus>("/api/v1/vision/detect/status");
      setDetStatus(data);
    } catch (err) {
      setDetStatus({
        prototype: true,
        configured: false,
        message:
          err instanceof Error
            ? `Backend unreachable (${err.message}). Trained YOLO / EMBRACE-MTL weights are not bundled in the public client.`
            : "Backend unreachable.",
        setup_instructions: [
          "Start FastAPI backend on port 8000.",
          "Mount trained PyTorch weights in backend/weights/ to enable inference.",
        ],
      });
    }
  };

  const handlePdfUpload = async (file: File) => {
    setPdfLoading(true);
    setPdfError(null);
    setPdfAnswer(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await apiFetch<{
        document_id: string;
        filename: string;
        page_count: number;
        chunk_count: number;
      }>("/api/v1/documents/upload", {
        method: "POST",
        body: form,
      });
      setPdfDoc(data);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : "Failed to upload PDF.");
    } finally {
      setPdfLoading(false);
    }
  };

  const runPdfQuery = async () => {
    if (!pdfDoc || !pdfQuery.trim()) return;
    setPdfLoading(true);
    setPdfError(null);
    try {
      const data = await apiFetch<typeof pdfAnswer>("/api/v1/documents/query", {
        method: "POST",
        body: JSON.stringify({
          document_id: pdfDoc.document_id,
          question: pdfQuery,
          top_k: 3,
        }),
      });
      setPdfAnswer(data);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : "PDF query failed.");
    } finally {
      setPdfLoading(false);
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "opencv", label: "Image Processing (Live OpenCV)", icon: <SlidersHorizontal className="h-4 w-4" /> },
    { id: "metrics", label: "EMBRACE & SiameseCV Explorer", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "rag-pdf", label: "PDF RAG Lab", icon: <FileSearch className="h-4 w-4" /> },
    { id: "vlm", label: "VLM Lab (Configurable)", icon: <Eye className="h-4 w-4" /> },
    { id: "detection", label: "Model Weights & Prototype Info", icon: <Cpu className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionHeading
        eyebrow="AI Laboratory"
        title="Interactive Computer Vision & Research Laboratory"
        description="Real server-side OpenCV processing, interactive exploration of verified thesis ablations, and PDF retrieval—with transparent prototype status whenever external API keys or private model weights are unconfigured."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              if (t.id === "detection" && !detStatus) {
                void checkDetectionStatus();
              }
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === t.id
                ? "bg-accent text-slate-950 font-semibold"
                : "border border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Live OpenCV Image Processing */}
      {tab === "opencv" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-border bg-surface p-6 lg:col-span-4">
            <h2 className="text-base font-semibold text-foreground">Input &amp; OpenCV Transform</h2>
            <div>
              <p className="text-xs text-muted">Choose an authentic embryo microscopy sample:</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {SAMPLE_IMAGES.map((s) => (
                  <button
                    key={s.path}
                    type="button"
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(s.path);
                      setCvResult(null);
                    }}
                    className={`rounded-md border px-2 py-1.5 text-[11px] transition-colors ${
                      !selectedFile && previewUrl === s.path
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border bg-canvas text-muted hover:text-foreground"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-muted">Or upload PNG/JPEG (max 5 MB):</label>
              <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-canvas px-3 py-3 text-xs text-foreground hover:border-accent">
                <Upload className="h-4 w-4 text-accent" />
                <span>{selectedFile ? selectedFile.name : "Select image file"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setSelectedFile(f);
                      setPreviewUrl(URL.createObjectURL(f));
                      setCvResult(null);
                    }
                  }}
                />
              </label>
            </div>

            <div>
              <label htmlFor="opencv-op" className="block text-xs font-medium text-foreground">
                OpenCV Operation
              </label>
              <select
                id="opencv-op"
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
              >
                {OPENCV_OPS.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={runOpenCv}
              disabled={cvLoading}
              className="w-full rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-accent-strong disabled:opacity-50"
            >
              {cvLoading ? "Processing via OpenCV..." : "Run OpenCV Pipeline"}
            </button>

            {cvError && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                {cvError}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 lg:col-span-8">
            <h3 className="text-sm font-semibold text-foreground">Before / After Comparison</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-canvas p-3">
                <p className="mb-2 font-mono text-[11px] text-muted">Original Input</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Selected input image"
                  className="mx-auto max-h-64 rounded object-contain"
                />
              </div>

              <div className="rounded-lg border border-border bg-canvas p-3">
                <p className="mb-2 font-mono text-[11px] text-accent">
                  {cvResult ? `OpenCV Output (${cvResult.operation})` : "Processed Output"}
                </p>
                {cvResult ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={cvResult.processed_image_base64}
                    alt="OpenCV processed output"
                    className="mx-auto max-h-64 rounded object-contain"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center text-xs text-muted">
                    <ImageIcon className="mr-2 h-4 w-4" /> Click &ldquo;Run OpenCV Pipeline&rdquo;
                  </div>
                )}
              </div>
            </div>

            {cvResult && (
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-canvas p-2.5">
                  <dt className="text-[11px] text-muted">Dimensions</dt>
                  <dd className="font-mono text-xs font-semibold text-foreground">
                    {cvResult.width} × {cvResult.height} ({cvResult.channels}ch)
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-2.5">
                  <dt className="text-[11px] text-muted">Measured Latency</dt>
                  <dd className="font-mono text-xs font-semibold text-accent">
                    {cvResult.processing_ms} ms
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-2.5">
                  <dt className="text-[11px] text-muted">Mean Intensity</dt>
                  <dd className="font-mono text-xs font-semibold text-foreground">
                    {cvResult.mean_intensity}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-canvas p-2.5">
                  <dt className="text-[11px] text-muted">Std. Deviation</dt>
                  <dd className="font-mono text-xs font-semibold text-foreground">
                    {cvResult.std_intensity}
                  </dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Verified Thesis Metrics & Ablation Explorer */}
      {tab === "metrics" && (
        <div className="mt-8 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {embraceStudy.ablationRows && (
              <EmbraceAblationChart rows={embraceStudy.ablationRows} />
            )}
            {siameseStudy.siameseComparisonRows && (
              <SiameseComparisonChart rows={siameseStudy.siameseComparisonRows} />
            )}
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold text-foreground">
              Verified Held-Out Test Confusion Summary (EMBRACE-MTL · n = 914)
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 text-xs">
              <div className="rounded-lg border border-border bg-canvas p-4">
                <p className="font-mono text-accent">t2 / t4 Developmental Stage (Acc: 0.995)</p>
                <ul className="mt-2 space-y-1 text-muted">
                  <li>• t2 embryos correctly classified: <span className="font-mono text-foreground">586 / 587</span> (1 predicted as t4)</li>
                  <li>• t4 embryos correctly classified: <span className="font-mono text-foreground">325 / 327</span> (2 predicted as t2)</li>
                </ul>
              </div>
              <div className="rounded-lg border border-border bg-canvas p-4">
                <p className="font-mono text-accent">3-Class Blastomere Symmetry (Bal. Acc: 0.901)</p>
                <ul className="mt-2 space-y-1 text-muted">
                  <li>• Symmetric correct: <span className="font-mono text-foreground">493 / 515</span> (F1 0.949)</li>
                  <li>• Asymmetric correct: <span className="font-mono text-foreground">71 / 86</span> (F1 0.881)</li>
                  <li>• Discarded correct: <span className="font-mono text-foreground">277 / 313</span> (F1 0.892)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PDF RAG Lab */}
      {tab === "rag-pdf" && (
        <div className="mt-8 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Document Upload &amp; Passage Retrieval Lab
            </h2>
            <p className="mt-1 text-xs text-muted">
              Upload any text-selectable PDF (up to 5 MB). FastAPI validates magic bytes, parses pages with pypdf, strips prompt-injection patterns, and performs TF-IDF retrieval.
            </p>
          </div>

          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-canvas px-4 py-5 text-xs text-foreground hover:border-accent">
            <Upload className="h-4 w-4 text-accent" />
            <span>{pdfLoading ? "Indexing PDF..." : "Upload a PDF document (max 5 MB)"}</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handlePdfUpload(f);
              }}
            />
          </label>

          {pdfDoc && (
            <div className="rounded-lg border border-accent/30 bg-accent/5 p-3 text-xs text-foreground">
              Indexed <span className="font-mono font-semibold">{pdfDoc.filename}</span> — {pdfDoc.page_count} page(s), {pdfDoc.chunk_count} chunk(s).
            </div>
          )}

          {pdfDoc && (
            <div className="flex gap-3">
              <input
                type="text"
                value={pdfQuery}
                onChange={(e) => setPdfQuery(e.target.value)}
                placeholder="Ask a question to retrieve relevant passages from the PDF..."
                className="flex-1 rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                onClick={runPdfQuery}
                disabled={pdfLoading || !pdfQuery.trim()}
                className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-accent-strong disabled:opacity-50"
              >
                Retrieve
              </button>
            </div>
          )}

          {pdfError && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
              {pdfError}
            </div>
          )}

          {pdfAnswer && (
            <div className="space-y-3">
              <p className="text-xs font-mono text-accent">{pdfAnswer.summary}</p>
              {pdfAnswer.citations.map((c, i) => (
                <div key={i} className="rounded-lg border border-border bg-canvas p-4 text-xs">
                  <div className="flex justify-between font-mono text-accent">
                    <span>{c.section}</span>
                    <span>similarity {c.score.toFixed(3)}</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">{c.excerpt}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: VLM Lab */}
      {tab === "vlm" && (
        <div className="mt-8 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Vision-Language Model (VLM) Laboratory
              </h2>
              <p className="mt-1 text-xs text-muted">
                Sends the selected image and question to <code className="font-mono">POST /api/v1/vision/vlm</code>.
                If <code className="font-mono">LLM_API_KEY</code> is not configured, the API transparently returns prototype setup instructions instead of faking responses.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SAMPLE_IMAGES.map((s) => (
              <button
                key={s.path}
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(s.path);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs ${
                  !selectedFile && previewUrl === s.path
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-canvas text-muted"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={vlmQuestion}
              onChange={(e) => setVlmQuestion(e.target.value)}
              className="flex-1 rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
            />
            <button
              type="button"
              onClick={runVlm}
              disabled={vlmLoading}
              className="rounded-lg bg-accent px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-accent-strong disabled:opacity-50"
            >
              {vlmLoading ? "Querying VLM..." : "Send to VLM"}
            </button>
          </div>

          {vlmError && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
              {vlmError}
            </div>
          )}

          {vlmResponse && (
            <div className="rounded-lg border border-border bg-canvas p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-mono text-accent">
                <AlertTriangle className="h-4 w-4" />
                {vlmResponse.configured
                  ? `Model: ${vlmResponse.model_name}`
                  : "Prototype Mode (External VLM API Key Required)"}
              </div>
              <p className="text-muted">{vlmResponse.message}</p>
              {vlmResponse.answer && (
                <p className="mt-2 text-sm text-foreground">{vlmResponse.answer}</p>
              )}
              {vlmResponse.setup_instructions.length > 0 && (
                <ul className="mt-2 list-disc pl-5 text-muted space-y-1">
                  {vlmResponse.setup_instructions.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: Model Weights & Prototype Boundary */}
      {tab === "detection" && (
        <div className="mt-8 rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-base font-semibold text-foreground">
            PyTorch / YOLO Model Weights &amp; Clinical Prototype Integrity
          </h2>
          <p className="text-sm text-muted">
            {detStatus?.message ||
              "Trained EMBRACE-MTL and YOLO checkpoints are restricted to institutional environments and are not bundled inside the public web repository."}
          </p>
          <ul className="list-disc pl-5 text-xs text-muted space-y-1.5">
            {(detStatus?.setup_instructions || [
              "Mount trained .pt weights under backend/weights/ to activate live segmentation/detection inference.",
              "All clinical embryo datasets remain governed by TCVGH IRB SE24039A and CSMUH IRB CS2-24136.",
            ]).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
