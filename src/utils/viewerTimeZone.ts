/**
 * The visitor's IANA time zone, guaranteed to be one `Intl` / dayjs can actually use.
 *
 * Some browsers (headless or privacy-hardened ones, some crawlers) report a placeholder such as
 * "Etc/Unknown". dayjs's `.tz()` then throws "RangeError: Invalid time zone specified", which crashed
 * the landing page's session times. Anything that is not a real zone falls back to UTC.
 */
export function isUsableTimeZone(tz: unknown): tz is string {
    if (typeof tz !== "string" || !tz || tz === "Etc/Unknown") return false;
    try {
        new Intl.DateTimeFormat("en-US", { timeZone: tz });
        return true;
    } catch {
        return false;
    }
}

export function getViewerTimeZone(): string {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (isUsableTimeZone(tz)) return tz;
    } catch {
        // fall through to UTC
    }
    return "UTC";
}
