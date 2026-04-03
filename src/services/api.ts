/**
 * Retinal A-eye — API Service
 *
 * Centralised HTTP client for communicating with the FastAPI backend.
 * Reads the base URL from the VITE_API_BASE_URL environment variable.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

// ── Types ────────────────────────────────────────────────────────────

export interface PredictionResult {
  prediction: string;
  confidence: number;
  description: string;
  features: string[];
  recommendation: string;
  disclaimer: string;
  image?: {
    original: string | null;
    heatmap: string | null;
  };
  patient?: {
    name: string;
    age: string;
    gender: string;
  };
  probabilities?: Record<string, number>;
  raw_label?: string;
  generated_at?: string;
  report_id?: string | null;
  image_url?: string | null;
  // Error response (non-fundus image)
  error?: string;
  fundus_confidence?: number;
}

export interface GenerateReportParams {
  file: File;
  name: string;
  age: string;
  gender: string;
  prediction: string;
  confidence: number;
  description: string;
  features: string[];
  recommendation: string;
  heatmap_b64?: string;
  original_b64?: string;
  report_id?: string;
}

// ── API Calls ────────────────────────────────────────────────────────

/**
 * Send a fundus image + patient info to the /predict endpoint.
 */
export async function predictImage(
  file: File,
  name: string,
  age: string,
  gender: string
): Promise<PredictionResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("name", name);
  formData.append("age", age);
  formData.append("gender", gender);

  const response = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail ?? `Server error (${response.status})`;
    throw new Error(detail);
  }

  return response.json();
}

/**
 * Request a PDF report from the /generate-report endpoint.
 * Returns the PDF as a Blob for downloading.
 */
export async function generateReport(
  params: GenerateReportParams
): Promise<Blob> {
  const formData = new FormData();
  formData.append("file", params.file);
  formData.append("name", params.name);
  formData.append("age", params.age);
  formData.append("gender", params.gender);
  formData.append("prediction", params.prediction);
  formData.append("confidence", String(params.confidence));
  formData.append("description", params.description);
  formData.append("features", params.features.join(","));
  formData.append("recommendation", params.recommendation);

  if (params.heatmap_b64) formData.append("heatmap_b64", params.heatmap_b64);
  if (params.original_b64) formData.append("original_b64", params.original_b64);
  if (params.report_id) formData.append("report_id", params.report_id);

  const response = await fetch(`${API_BASE}/generate-report`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body?.detail ?? `PDF generation failed (${response.status})`;
    throw new Error(detail);
  }

  return response.blob();
}
