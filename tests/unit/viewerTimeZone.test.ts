import assert from "node:assert/strict";
import test from "node:test";

import { getViewerTimeZone, isUsableTimeZone } from "../../src/utils/viewerTimeZone.ts";

test("real IANA zones are usable", () => {
    assert.equal(isUsableTimeZone("Asia/Kolkata"), true);
    assert.equal(isUsableTimeZone("America/New_York"), true);
    assert.equal(isUsableTimeZone("UTC"), true);
});

test("the placeholder and garbage zones are rejected", () => {
    assert.equal(isUsableTimeZone("Etc/Unknown"), false);
    assert.equal(isUsableTimeZone("Not/AZone"), false);
    assert.equal(isUsableTimeZone(""), false);
    assert.equal(isUsableTimeZone(undefined), false);
    assert.equal(isUsableTimeZone(42), false);
});

test("the viewer zone is always one Intl accepts", () => {
    const tz = getViewerTimeZone();
    assert.equal(isUsableTimeZone(tz), true);
});

test("an unknown browser zone falls back to UTC", () => {
    const original = Intl.DateTimeFormat;
    // @ts-expect-error - simulate a browser reporting a placeholder zone
    Intl.DateTimeFormat = function (...args: unknown[]) {
        const real = new original(...(args as ConstructorParameters<typeof original>));
        const orig = real.resolvedOptions.bind(real);
        real.resolvedOptions = () => ({ ...orig(), timeZone: "Etc/Unknown" });
        return real;
    };
    try {
        assert.equal(getViewerTimeZone(), "UTC");
    } finally {
        Intl.DateTimeFormat = original;
    }
});
