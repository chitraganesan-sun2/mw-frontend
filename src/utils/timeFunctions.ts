import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import relativeTime from "dayjs/plugin/relativeTime";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { toUtcTime } from "@/utils/utcTime";
import { getViewerTimeZone } from "@/utils/viewerTimeZone";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(relativeTime);
dayjs.extend(customParseFormat);

/**
 * Extracts timezone offset from timezone label
 * @param timezoneLabel - The timezone label (e.g., "Asia/Kolkata (GMT+05:30)")
 * @returns The offset in the format "offset:+05:30" or null if not found
 */

type UserTimeZoneProps = {
    date: string;
    timeZone?: string;
    format?: string;
};

const localTimeZone = getViewerTimeZone();

export const timesAgo = (date: string) => {
    if (!date) return "";
    const createdAt = dayjs.utc(date).local();
    const diffInMinutes = dayjs().diff(createdAt, "minutes");

    if (diffInMinutes < 1) return "Just now";

    let timeString = createdAt
        .fromNow(true)
        .replace(/^an /, "1 ")
        .replace(/^a /, "1 ")
        .replace("minutes", "mins")
        .replace("minute", "min")
        .replace("hours", "hrs")
        .replace("hour", "hr")
        .replace("seconds", "secs")
        .replace("second", "sec");

    return `${timeString} ago`;
};

export const toUserTimeZone = ({
    date,
    timeZone = localTimeZone,
    format = "YYYY-MM-DD HH:mm:ss",
}: UserTimeZoneProps) => {
    if (!date) return "";
    return dayjs.utc(date).tz(timeZone).format(format);
};

export const calculateAge = (dob: string) => {
    if (!dob) return "";
    return dayjs()?.diff(dayjs(dob, "DD-MM-YYYY"), "years")?.toString();
};

export const isAgeUnder18 = (dob: string) => {
    const age = Number(calculateAge(dob)) || 0;
    return age < 18;
};

export const generateTimeSlotId = (startTime: string, endTime: string) => {
    if (!startTime || !endTime) return "";
    const hash = require("crypto").createHash("sha256");
    return hash.update(`${startTime}-${endTime}`).digest("hex");
};

/**
 * `time` (HH:mm wall clock in the zone `utc_offset` e.g. "+05:30") as UTC "HH:mm". A missing or
 * unreadable offset no longer throws: it uses `fallbackOffsetMinutes` (the profile zone's offset)
 * and otherwise the browser's offset. Use toUtcTime() when the day shift matters.
 */
export const convertToUTC = (
    utc_offset: string | null | undefined,
    time: string,
    fallbackOffsetMinutes?: number | null
): string => toUtcTime(utc_offset, time, fallbackOffsetMinutes)?.time ?? "";

export const extractTimezoneOffset = (timezoneLabel: string): string | null => {
    if (!timezoneLabel) return null;

    // Extract the UTC offset part from the label
    const utcMatch = timezoneLabel.match(/\(UTC([+-]\d{2}:\d{2})\)/);

    if (utcMatch && utcMatch[1]) {
        return `${utcMatch[1]}`;
    }

    return null;
};

/**
 * Format a backend timestamp that is UTC but carries no offset (e.g. Python's
 * datetime.utcnow().isoformat() -> "2026-09-28T09:51:48"). `new Date(x)` parses such a
 * string as LOCAL time, shifting it by the viewer's UTC offset (5h30 for IST).
 */
// App-wide display date format: the session standard "October 7, 2026" (same as
// utils/sessionDisplay SESSION_DATE_FORMAT). Screens used ~8 variants (28-Sep-2026, Sep 28,
// 28th Sep, 28/09/2026, ...). Display only - nothing parses with it.
export const DISPLAY_DATE_FORMAT = "MMMM D, YYYY";
export const formatDisplayDate = (value?: string | number | Date | null, inputFormat?: string): string => {
    if (!value) return "-";
    const d = inputFormat ? dayjs(value as string, inputFormat) : dayjs(value);
    return d.isValid() ? d.format(DISPLAY_DATE_FORMAT) : "-";
};

export const formatUtcTimestamp = (date: string | undefined | null, format = `${DISPLAY_DATE_FORMAT}, h:mm A`) => {
    if (!date) return "";
    const d = dayjs.utc(date);
    return d.isValid() ? d.local().format(format) : "";
};
