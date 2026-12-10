import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
let apiOrigin = "";
try {
    apiOrigin = apiUrl ? new URL(apiUrl).origin : "";
} catch {
    apiOrigin = "";
}

// App-wide Content-Security-Policy. 'unsafe-inline' stays on script-src because
// Next + MUI/emotion inject inline scripts/styles and this app has no nonce
// pipeline; 'unsafe-eval' is dev-only (React refresh needs it, production doesn't); the value here is that connect-src / img-src /
// frame-src are pinned to known hosts (so an injected script can't exfiltrate
// the JS-readable auth cookie to an attacker host) and the frame directives
// stop clickjacking.
const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'") + " https://www.googletagmanager.com https://apis.google.com https://accounts.google.com https://us.i.posthog.com https://us-assets.i.posthog.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://res.cloudinary.com https://www.googletagmanager.com https://*.google-analytics.com https://lh3.googleusercontent.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    // <video src> plays the uploads (profile videos, community posts) straight from Cloudinary;
    // without media-src, default-src 'self' blocked every one of them.
    "media-src 'self' blob: https://res.cloudinary.com",
    [
        "connect-src 'self'",
        apiOrigin,
        "https://www.google-analytics.com",
        "https://*.google-analytics.com",
        // GA4 sends its hits to www.google.com/g/collect (and the GTM host); without these the
        // browser blocked every analytics event.
        "https://www.google.com",
        "https://www.googletagmanager.com",
        "https://us.i.posthog.com",
        "https://us-assets.i.posthog.com",
        "https://accounts.google.com",
        "https://oauth2.googleapis.com",
        "https://www.googleapis.com",
        "https://o4509546502684672.ingest.us.sentry.io",
    ]
        .filter(Boolean)
        .join(" "),
    // drive.google.com: the click-to-play preview of a recorded WingTime (resources/RecordingPlayer).
    "frame-src 'self' https://accounts.google.com https://drive.google.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    // Production only: on a plain-http dev server the browser upgraded same-origin requests (and
    // redirects) to https://localhost, which nothing listens on (ERR_CONNECTION_RESET, F19).
    ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=()" },
    { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    // UAT build (NEXT_PUBLIC_APP_ENV=uat on Vercel's Preview scope): never let a search engine index it.
    ...(process.env.NEXT_PUBLIC_APP_ENV === "uat"
        ? [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]
        : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
                pathname: "/**",
            },
        ],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: securityHeaders,
            },
        ];
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.melodywings.org',
                    },
                ],
                destination: 'https://melodywings.org/:path*',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
