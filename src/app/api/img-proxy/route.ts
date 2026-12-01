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

const TRANSPARENT_PIXEL = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
    "base64"
)

function transparentPixelResponse() {
    return new NextResponse(TRANSPARENT_PIXEL, {
        status: 200,
        headers: {
            "Content-Type": "image/png",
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
            // 8 second timeout
            signal: AbortSignal.timeout(8000),
        })

        if (!response.ok) {
            return transparentPixelResponse()
        }

        const contentType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase()

        // Block non-image types (especially SVG which can contain scripts)
        if (!contentType || !ALLOWED_IMAGE_TYPES.has(contentType)) {
            console.warn("[img-proxy] Blocked non-image content-type:", contentType, "for:", url)
            return transparentPixelResponse()
        }

        const buffer = await response.arrayBuffer()

        // Cap size at 10 MB
        if (buffer.byteLength > 10 * 1024 * 1024) {
            return transparentPixelResponse()
        }

        return new NextResponse(buffer, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                // Cache proxied images for 24 hours to reduce external requests
                "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
            },
        })
    } catch (err) {
        console.error("[img-proxy] Failed to fetch image:", url, err)
        return transparentPixelResponse()
    }
}
