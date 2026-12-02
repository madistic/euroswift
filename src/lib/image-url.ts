/**
 * Reusable URL-based image validation and normalization utilities.
 * Supports direct HTTPS/HTTP URLs and public Google Drive sharing links.
 */

export interface NormalizedImageUrl {
  valid: boolean;
  url: string;
  isGoogleDrive: boolean;
  error?: string;
}

const GOOGLE_DRIVE_FILE_RE =
  /^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i;
const GOOGLE_DRIVE_ID_PARAM_RE =
  /^https?:\/\/drive\.google\.com\/(?:open|uc|thumbnail)\?.*[?&]?id=([a-zA-Z0-9_-]+)/i;

export function normalizeImageUrl(raw: string | null | undefined): NormalizedImageUrl {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) {
    return { valid: false, url: "", isGoogleDrive: false, error: "Image URL is empty." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      url: "",
      isGoogleDrive: false,
      error: "Please enter a valid URL starting with https://",
    };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return {
      valid: false,
      url: "",
      isGoogleDrive: false,
      error: "Only HTTP/HTTPS image URLs are supported.",
    };
  }

  // Convert public Google Drive share URLs to a direct renderable image URL
  const fileMatch = trimmed.match(GOOGLE_DRIVE_FILE_RE);
  if (fileMatch?.[1]) {
    return {
      valid: true,
      url: `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1600`,
      isGoogleDrive: true,
    };
  }

  const paramMatch = trimmed.match(GOOGLE_DRIVE_ID_PARAM_RE);
  if (paramMatch?.[1]) {
    return {
      valid: true,
      url: `https://drive.google.com/thumbnail?id=${paramMatch[1]}&sz=w1600`,
      isGoogleDrive: true,
    };
  }

  return {
    valid: true,
    url: parsed.toString(),
    isGoogleDrive: false,
  };
}

export function isValidImageUrl(raw: string | null | undefined): boolean {
  return normalizeImageUrl(raw).valid;
}
