import { NextRequest, NextResponse } from "next/server"
import { isPublicSafeHttpUrl } from "@/lib/auth/guards"

export const dynamic = "force-dynamic"

// Common headers to mimic a real browser and bypass hotlink protection
const BROWSER_HEADERS = {
    "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    Accept: "image/avif,image/webp,image/apng,image/*;q=0.8",
    "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
    "Sec-Fetch-Dest": "image",
    "Sec-Fetch-Mode": "no-cors",
    "Sec-Fetch-Site": "cross-site",
}

const ALLOWED_IMAGE_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "image/gif",
    "image/bmp",
    "image/tiff",
])

function sniffImageContentType(buf: Uint8Array): string | null {
    if (buf.length < 12) return null
    // WEBP: RIFF....WEBP
    if (
        buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
        buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
    ) {
        return "image/webp"
    }
    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
        return "image/png"
    }
    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
        return "image/jpeg"
    }
    // GIF: GIF87a / GIF89a
    if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) {
        return "image/gif"
    }
    return null
}

function imageErrorResponse(status = 502) {
    return new NextResponse("Image unavailable", {
        status,
        headers: {
            "Cache-Control": "public, max-age=60",
        },
    })
}

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const url = searchParams.get("url")

    if (!url) {
        return new NextResponse("Missing url parameter", { status: 400 })
    }

    // Validate URL format
    let parsedUrl: URL
    try {
        parsedUrl = new URL(url)
    } catch {
        return new NextResponse("Invalid URL", { status: 400 })
    }

    // Only allow http/https
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return new NextResponse("Invalid protocol", { status: 400 })
    }

    // SSRF protection: block private/loopback IPs
    if (!isPublicSafeHttpUrl(url)) {
        return new NextResponse("Blocked: private or loopback target", { status: 403 })
    }

    try {
        // Set the Referer to the same domain as the image to bypass same-origin hotlink checks
        const referer = `${parsedUrl.protocol}//${parsedUrl.hostname}/`

        const response = await fetch(url, {
            headers: {
                ...BROWSER_HEADERS,
                Referer: referer,
                Origin: referer,
            },
            // 12 second timeout
            signal: AbortSignal.timeout(12000),
        })

        if (!response.ok) {
            return imageErrorResponse(response.status === 404 ? 404 : 502)
        }

        const headerType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase()
        const buffer = await response.arrayBuffer()

        // Cap size at 10 MB
        if (buffer.byteLength > 10 * 1024 * 1024 || buffer.byteLength < 64) {
            return imageErrorResponse(502)
        }

        // Reject explicit SVG/HTML responses; sniff magic bytes if upstream omits Content-Type (e.g. coretms)
        let resolvedType = ALLOWED_IMAGE_TYPES.has(headerType) ? headerType : null
        if (!resolvedType && (!headerType || headerType === "application/octet-stream" || headerType === "binary/octet-stream")) {
            resolvedType = sniffImageContentType(new Uint8Array(buffer, 0, Math.min(16, buffer.byteLength)))
        }

        if (!resolvedType) {
            console.warn("[img-proxy] Blocked non-image content-type:", headerType, "for:", url)
            return imageErrorResponse(415)
        }

        return new NextResponse(buffer, {
            status: 200,
            headers: {
                "Content-Type": resolvedType,
                // Cache proxied images for 24 hours to reduce external requests
                "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
            },
        })
    } catch (err) {
        console.error("[img-proxy] Failed to fetch image:", url, err)
        return imageErrorResponse(504)
    }
}
