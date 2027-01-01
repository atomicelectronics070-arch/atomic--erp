import crypto from "crypto";
import path from "path";
import { NextResponse } from "next/server";
import { getServerSession, type Session } from "next-auth";
import { authOptions } from "@/lib/auth";

export const STAFF_ROLES = [
  "ADMIN",
  "SUPER_ADMIN",
  "MANAGEMENT",
  "COORDINATOR",
  "SALESPERSON",
  "TECNICO",
  "EDICION",
] as const;

export const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"] as const;
export const DIRECTOR_ROLES = ["ADMIN", "SUPER_ADMIN", "MANAGEMENT"] as const;
export const MANAGER_ROLES = ["ADMIN", "SUPER_ADMIN", "MANAGEMENT", "COORDINATOR"] as const;

export function parseRoles(roleValue: unknown): string[] {
  if (!roleValue) return [];
  return String(roleValue)
    .split(",")
    .map((r) => r.trim().toUpperCase())
    .filter(Boolean);
}

export function hasAnyRole(session: any, allowed: readonly string[]): boolean {
  if (!session?.user) return false;
  if ((session.user as any).revoked === true) return false;
  const userRoles = parseRoles((session.user as any).role);
  if (userRoles.includes("BLOCKED")) return false;
  return allowed.some((r) => userRoles.includes(r.toUpperCase()));
}

export async function requireSession(): Promise<
  | { ok: true; session: Session; response: null }
  | { ok: false; session: null; response: NextResponse }
> {
  const session = await getServerSession(authOptions);
  const userRoles = parseRoles((session?.user as any)?.role);
  if (!session?.user || (session.user as any).revoked === true || userRoles.includes("BLOCKED")) {
    return {
      ok: false,
      session: null,
      response: NextResponse.json({ error: "No autorizado" }, { status: 401 }),
    };
  }
  return { ok: true, session, response: null };
}

export async function requireRole(allowed: readonly string[]): Promise<
  | { ok: true; session: Session; response: null }
  | { ok: false; session: null; response: NextResponse }
> {
  const auth = await requireSession();
  if (!auth.ok) return auth;
  if (!hasAnyRole(auth.session, allowed)) {
    return {
      ok: false,
      session: null,
      response: NextResponse.json({ error: "Permisos insuficientes" }, { status: 403 }),
    };
  }
  return { ok: true, session: auth.session, response: null };
}

export function requireAdmin() {
  return requireRole(ADMIN_ROLES);
}

export function requireDirector() {
  return requireRole(DIRECTOR_ROLES);
}

export function requireManager() {
  return requireRole(MANAGER_ROLES);
}

export function requireStaff() {
  return requireRole(STAFF_ROLES);
}

/**
 * Fail-closed verification for cron endpoints: requires valid CRON_SECRET bearer header
 * OR an authenticated ADMIN/MANAGEMENT session.
 */
export async function authorizeCronOrDirector(req: Request): Promise<NextResponse | null> {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization") || "";
  const headerSecret = req.headers.get("x-cron-secret") || "";

  if (cronSecret) {
    const expectedBearer = `Bearer ${cronSecret}`;
    const candidate = authHeader.startsWith("Bearer ") ? authHeader : headerSecret ? `Bearer ${headerSecret}` : "";
    if (candidate.length === expectedBearer.length) {
      const a = Buffer.from(candidate);
      const b = Buffer.from(expectedBearer);
      if (crypto.timingSafeEqual(a, b)) {
        return null;
      }
    }
  }

  const { response } = await requireDirector();
  if (!response) return null;

  return NextResponse.json({ error: "No autorizado para ejecutar tarea programada" }, { status: 401 });
}

/**
 * Prevents open redirects via protocol-relative URLs (//evil.com, /\evil.com) or external hosts.
 */
export function sanitizeCallbackUrl(raw: string | null | undefined, fallback = "/"): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }
  try {
    const parsed = new URL(trimmed, "https://atomic.local");
    if (parsed.origin !== "https://atomic.local") return fallback;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

export function escapeHtml(input: unknown): string {
  return String(input ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Ensures resolved file path remains strictly inside baseDir.
 */
export function resolveContainedPath(baseDir: string, relativeOrName: string): string | null {
  const cleanRel = relativeOrName.replace(/\\/g, "/").replace(/^\/+/, "");
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, cleanRel);
  if (resolvedTarget !== resolvedBase && !resolvedTarget.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  return resolvedTarget;
}

const SAFE_IMAGE_EXTENSIONS: Record<string, string[]> = {
  jpg: ["image/jpeg", "image/jpg"],
  jpeg: ["image/jpeg", "image/jpg"],
  png: ["image/png"],
  webp: ["image/webp"],
  gif: ["image/gif"],
};

const SAFE_DOC_EXTENSIONS: Record<string, string[]> = {
  ...SAFE_IMAGE_EXTENSIONS,
  pdf: ["application/pdf"],
};

export function validateUploadMeta(
  fileName: string,
  mimeType: string,
  buffer: Buffer,
  options: { allowDocs?: boolean; maxBytes?: number } = {}
): { ok: true; ext: string } | { ok: false; error: string } {
  const maxBytes = options.maxBytes ?? 15 * 1024 * 1024;
  if (buffer.length === 0) return { ok: false, error: "Archivo vacío." };
  if (buffer.length > maxBytes) {
    return { ok: false, error: `Archivo excede el límite (${Math.round(maxBytes / (1024 * 1024))}MB).` };
  }

  const ext = (fileName.split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const map = options.allowDocs ? SAFE_DOC_EXTENSIONS : SAFE_IMAGE_EXTENSIONS;
  const allowedMimes = map[ext];
  if (!allowedMimes) {
    return { ok: false, error: `Extensión no permitida (.${ext || "desconocida"}).` };
  }

  const normMime = (mimeType || "").toLowerCase().split(";")[0].trim();
  if (normMime && !allowedMimes.includes(normMime) && normMime !== "application/octet-stream") {
    return { ok: false, error: `Tipo MIME no coincide con la extensión (.${ext}).` };
  }

  // Magic-byte validation for critical formats
  if (ext === "pdf" && buffer.subarray(0, 4).toString("ascii") !== "%PDF") {
    return { ok: false, error: "El archivo no corresponde a un PDF válido (%PDF)." };
  }
  if (ext === "png" && !(buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47)) {
    return { ok: false, error: "Imagen PNG inválida o corrupta." };
  }
  if ((ext === "jpg" || ext === "jpeg") && !(buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff)) {
    return { ok: false, error: "Imagen JPG inválida o corrupta." };
  }

  return { ok: true, ext };
}

/**
 * Returns YYYY-MM-DD in America/Guayaquil (UTC-5) avoiding UTC day-rollover after 19:00 EC time.
 */
export function getEcuadorDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guayaquil",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

/**
 * Returns true if hostname resolves to an external public destination (blocks SSRF on loopback/LAN/metadata).
 */
export function isPublicSafeHttpUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      /^fc00:|^fe80:/i.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
