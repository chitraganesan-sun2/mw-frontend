"use client";

import { useEffect, useRef, useState } from "react";
import { Switch } from "antd";
import { endpoints } from "@/api/constants";
import { GET_API, POST_API } from "@/api/request";
import Button from "@/components/common/Button";
import { showToast } from "@/components/common/Toast";
import { getApiErrorMessage } from "@/utils/apiError";

type SmsStatus = {
    available: boolean;
    has_number?: boolean;
    supported_country?: boolean;
    last4?: string;
    for_guardian?: boolean;
    verified?: boolean;
    enabled?: boolean;
    needs_reverification?: boolean;
    consent_text?: string;
};

/**
 * Settings row: text messages (SMS). Opt-in and off until the person verifies the number on their profile with a
 * one-time code AND ticks the consent line. The number is never typed here: it is the one on the profile (a
 * learner under 18 is texted on the parent or guardian's number, and the guardian gives the consent). The whole
 * row stays hidden until the server reports SMS as available, so shipping this changes nothing for anyone.
 * Working draft wording for the owner's lawyer.
 */
export default function SmsNotificationsSection() {
    const [status, setStatus] = useState<SmsStatus | null>(null);
    const [opening, setOpening] = useState(false); // the code/consent panel is showing
    const [codeSent, setCodeSent] = useState(false);
    const [code, setCode] = useState("");
    const [agree, setAgree] = useState(false);
    const [busy, setBusy] = useState(false);
    const busyInFlight = useRef(false); // synchronous re-entry guard (state lags a render behind a double-click)

    useEffect(() => {
        GET_API(endpoints.sms.status)
            .then((res: any) => setStatus((res?.data as SmsStatus) ?? { available: false }))
            .catch(() => setStatus({ available: false })); // a failed load hides the row rather than breaking Settings
    }, []);

    if (!status?.available) return null;

    const run = async (task: () => Promise<void>, failure: string) => {
        if (busyInFlight.current) return;
        busyInFlight.current = true;
        setBusy(true);
        try {
            await task();
        } catch (err) {
            showToast({ type: "error", message: getApiErrorMessage(err, failure) });
        } finally {
            busyInFlight.current = false;
            setBusy(false);
        }
    };

    const sendCode = () =>
        run(async () => {
            await POST_API(endpoints.sms.sendCode);
            setCodeSent(true);
            showToast({ type: "success", message: `We texted a code to the number ending ${status.last4}.` });
        }, "Couldn't send the code. Please try again.");

    const verify = () =>
        run(async () => {
            const res: any = await POST_API(endpoints.sms.verify, { code: code.trim(), agree });
            setStatus((res?.data as SmsStatus) ?? status);
            setOpening(false);
            setCodeSent(false);
            setCode("");
            setAgree(false);
            showToast({ type: "success", message: "Text messages are on." });
        }, "Couldn't verify that code. Please try again.");

    const turnOff = () =>
        run(async () => {
            const res: any = await POST_API(endpoints.sms.disable);
            setStatus((res?.data as SmsStatus) ?? status);
            showToast({ type: "success", message: "Text messages are off." });
        }, "Couldn't turn text messages off. Please try again.");

    const onToggle = (value: boolean) => {
        if (value) {
            setOpening(true);
        } else if (opening) {
            setOpening(false);
            setCodeSent(false);
            setCode("");
            setAgree(false);
        } else {
            turnOff();
        }
    };

    const who = status.for_guardian ? "the parent or guardian's number" : "your number";
    const blocked = !status.has_number || status.supported_country === false;
    const blockedReason = !status.has_number
        ? status.for_guardian === false || status.for_guardian === undefined
            ? "Add a phone number to your profile to get text messages."
            : "Add a parent or guardian phone number to the profile to get text messages."
        : "Text messages aren't available in your country yet.";

    return (
        <div className="flex flex-col gap-3 bg-white p-3 md:p-0 rounded-[12px] md:bg-transparent w-full md:border-t md:border-gray-100 md:pt-5">
            <div className="flex justify-between gap-2 items-center w-full">
                <div className="flex flex-col gap-2">
                    <p id="sms-notifications-label" className="md:text-base text-[14px] font-medium">
                        Text Messages
                    </p>
                    <p className="font-normal text-[#4F4F4F] md:text-sm text-[12px]">
                        {blocked
                            ? blockedReason
                            : status.enabled
                              ? `On. We text ${who} ending ${status.last4} about sessions, such as reminders and schedule changes. Reply STOP to a text to turn this off.`
                              : status.needs_reverification
                                ? `The phone number on the profile changed, so text messages are off. Turn them on again to verify the new number.`
                                : `Off. Get texts about sessions, such as reminders and schedule changes. We text ${who} ending ${status.last4} after you verify it with a code.`}
                    </p>
                </div>
                <Switch
                    aria-labelledby="sms-notifications-label"
                    checked={opening || !!status.enabled}
                    disabled={blocked}
                    loading={busy && !opening}
                    onChange={onToggle}
                    className="w-fit [&.ant-switch-checked]:bg-action"
                />
            </div>

            {opening && !blocked && (
                <div className="flex flex-col gap-3 rounded-xl border border-gray-200 p-3 md:p-4">
                    {!codeSent ? (
                        <>
                            <p className="font-normal text-[#4F4F4F] md:text-sm text-[12px]">
                                We will text a 6-digit code to {who} ending {status.last4} to confirm it.
                            </p>
                            <div>
                                <Button btnVariant="primary" onClick={sendCode} loading={busy} disabled={busy}>
                                    Text Me a Code
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <label htmlFor="sms-code" className="md:text-sm text-[12px] font-medium">
                                6-digit code
                            </label>
                            <input
                                id="sms-code"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                value={code}
                                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                                className="w-full md:w-[200px] rounded-lg border border-gray-300 px-3 py-2 tracking-widest"
                            />
                            <label className="flex items-start gap-2 md:text-sm text-[12px] font-normal text-[#4F4F4F]">
                                <input
                                    type="checkbox"
                                    checked={agree}
                                    onChange={(e) => setAgree(e.target.checked)}
                                    className="mt-1"
                                />
                                <span>{status.consent_text}</span>
                            </label>
                            <div className="flex gap-2 items-center">
                                <Button
                                    btnVariant="primary"
                                    onClick={verify}
                                    loading={busy}
                                    disabled={busy || code.length !== 6 || !agree}
                                >
                                    Verify and Turn On
                                </Button>
                                <Button btnVariant="link" onClick={sendCode} disabled={busy}>
                                    Send a new code
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
