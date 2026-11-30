"use client";
import Image from "next/image";
import DummyProfileImg from "@/assets/images/DummyProfileImg.png";
import Button from "@/components/common/Button";
import { IoMdCheckmark } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { PUT_API } from "@/api/request";
import { endpoints } from "@/api/constants";
import { useQueryClient } from "@tanstack/react-query";
import { useSendData } from "@/hooks/useReactQuery";
import { useState } from "react";
import { cn } from "@/utils/merge-class";
import { showToast } from "@/components/common/Toast";
import { getApiErrorMessage } from "@/utils/apiError";
import { joinNames } from "@/utils/joinNames";
import { useAppStore } from "@/store/useAppStore";
import { invalidateScheduleViews } from "@/hooks/schedule/invalidateScheduleViews";
import { formatSessionDate, formatSessionTime, shortTimeZone } from "@/utils/sessionDisplay";
import {
    DECLINE_NOTE_MAX_LENGTH,
    DECLINE_REASONS,
    buildDeclinePayload,
} from "@/utils/declineReason";

interface NotificationCardProps {
    data: {
        learner_first_name: string;
        learner_last_name: string;
        learner_picture: {
            image_url: string;
        };
        volunteer_full_name?: string;
        volunteer_picture?: {
            image_url: string;
        };
        session_date: string;
        session_start_time: string;
        session_end_time: string;
        session_title: string;
        session_id: string;
        overlapped_slot: boolean;
        volunteer_start_time: string;
        volunteer_end_time: string;
        volunteer_start_date: string;
        learner_start_time: string;
        learner_end_time: string;
        learner_start_date: string;
        is_read?: boolean;
        /** Set when this request asks to move an already accepted session to a new time. */
        reschedules_session_id?: string | null;
        academic_skills?: string[];
        non_academic_skills?: string[];
        session_description?: string | null;
        /** Short summary of the learner's onboarding goals - sent only on the volunteer's own invite list. */
        learner_goals_summary?: string | null;
        /** The learner's optional "what should the volunteer know or prepare?" note. */
        preparation_details?: string | null;
    };
    /** Whose approval queue this card is shown in - determines which party's name/picture
     * and local time to display. Defaults to "volunteer" (the original, learner-initiated
     * request case). */
    viewerRole?: "learner" | "volunteer";
}

const NotificationCard: React.FC<NotificationCardProps> = ({ data, viewerRole = "volunteer" }) => {
    const isLearnerViewer = viewerRole === "learner";
    const otherPartyName = isLearnerViewer
        ? data?.volunteer_full_name
        : joinNames(data?.learner_first_name, data?.learner_last_name);
    const otherPartyPicture = isLearnerViewer
        ? data?.volunteer_picture?.image_url
        : data?.learner_picture?.image_url;
    // A stored picture URL that no longer loads (deleted file, expired link) showed a broken-image
    // icon and its alt text; fall back to the default avatar instead.
    const [pictureFailed, setPictureFailed] = useState(false);
    const displayDate = isLearnerViewer ? data?.learner_start_date : data?.volunteer_start_date;
    const displayStartTime = isLearnerViewer ? data?.learner_start_time : data?.volunteer_start_time;
    const displayEndTime = isLearnerViewer ? data?.learner_end_time : data?.volunteer_end_time;
    const queryClient = useQueryClient();
    const [loadingAccept, setLoadingAccept] = useState(false);
    const [loadingDecline, setLoadingDecline] = useState(false);
    // Declining first asks (optionally) why; the reason is shown to the other person.
    const [choosingReason, setChoosingReason] = useState(false);
    const [declineReason, setDeclineReason] = useState("");
    const [declineNote, setDeclineNote] = useState("");
    const { learnerTimeZone, volunteerTimeZone } = useAppStore();
    const timeZoneLabel = isLearnerViewer ? learnerTimeZone : volunteerTimeZone;

    const formatTime = (start: string, end: string) => {
        if (!start || !end) return "Time not set";
        const tz = timeZoneLabel ? shortTimeZone(timeZoneLabel, displayDate) : "";
        return `${formatSessionTime(start)} – ${formatSessionTime(end)}${tz ? ` ${tz}` : ""}`;
    };

    type SaveArgs = { status: "accepted" | "rejected"; reason?: string; note?: string };

    const handleNotificationStatus = async ({ status, reason, note }: SaveArgs, sessionId: string) => {
        if (status === "accepted") {
            setLoadingAccept(true);
        } else {
            setLoadingDecline(true);
        }
        return await PUT_API(endpoints.session.updateNotificationStatus(sessionId), {
            status: status,
            ...(status === "rejected" ? buildDeclinePayload(reason ?? "", note ?? "") : {}),
        }).then(() => {
            if (status === "accepted") {
                showToast({ type: "success", message: "Session request accepted" });
            } else {
                showToast({ type: "info", message: "Session request declined" });
            }
        });
    };

    const { mutate: onSave, isPending } = useSendData({
        // @ts-ignore
        fn: (args: SaveArgs) => handleNotificationStatus(args, data?.session_id),
        invalidateKey: [isLearnerViewer ? "learner-accepted-sessions" : "volunteer-accepted-sessions"],
        success: () => {
            // Bell list, calendar AND the Schedule dashboard (it used to stay "Pending" until
            // its 30s poll).
            invalidateScheduleViews(queryClient, viewerRole);
            setLoadingAccept(false);
            setLoadingDecline(false);
        },
        error: (err) => {
            setLoadingAccept(false);
            setLoadingDecline(false);
            // Was silent: a failed accept/decline (e.g. the session changed, or the calendar
            // invite couldn't be created) left the card unchanged with no explanation.
            showToast({ type: "error", message: getApiErrorMessage(err, "Couldn't update this request. Please try again.") });
            // A 409 (e.g. the slot was taken meanwhile) means this card is stale: refresh the lists.
            invalidateScheduleViews(queryClient, viewerRole);
        },
    });

    return (
        <div className="flex flex-col gap-4 border rounded-xl p-4 border-[#E0E0E0] h-fit min-w-[250px] md:w-[360px]">
            <div className="flex items-center gap-2">
                <div>
                    {/* Decorative: the person's name sits right next to it. */}
                    <Image
                        src={!pictureFailed && otherPartyPicture ? otherPartyPicture : DummyProfileImg}
                        alt=""
                        width={40}
                        height={40}
                        onError={() => setPictureFailed(true)}
                        className="h-[40px] w-[40px] object-cover rounded-full"
                    />
                </div>
                <p className="font-normal">
                    <span className="font-semibold">{otherPartyName}</span>{" "}
                    {data?.reschedules_session_id ? "asked to move your session to a new time" : "requested a session"}
                </p>
            </div>
            <div className="flex gap-2 items-center justify-between">
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Subject</p>
                    <p className="text-sm font-medium">{data?.session_title}</p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Date</p>
                    <p className="text-sm font-medium">{formatSessionDate(displayDate)}</p>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Time</p>
                    <p className="text-sm font-medium">
                        {formatTime(displayStartTime, displayEndTime)}
                    </p>
                </div>
            </div>
            {((data?.academic_skills?.length ?? 0) > 0 ||
                (data?.non_academic_skills?.length ?? 0) > 0) && (
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Focus Areas</p>
                    <div className="flex flex-wrap gap-1">
                        {[...(data?.academic_skills || []), ...(data?.non_academic_skills || [])].map(
                            (skill) => (
                                <span
                                    key={skill}
                                    className="text-xs bg-[#F1F1F1] text-black rounded-full px-2 py-0.5"
                                >
                                    {skill}
                                </span>
                            )
                        )}
                    </div>
                </div>
            )}
            {data?.session_description && (
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Details</p>
                    <p className="text-sm whitespace-pre-line break-words">{data.session_description}</p>
                </div>
            )}
            {!isLearnerViewer && data?.learner_goals_summary && (
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">Learner&apos;s goals</p>
                    <p className="text-sm whitespace-pre-line break-words">{data.learner_goals_summary}</p>
                </div>
            )}
            {data?.preparation_details && (
                <div className="flex flex-col gap-1">
                    <p className="text-[0.75rem] font-medium text-gray-light">What to know or prepare</p>
                    <p className="text-sm whitespace-pre-line break-words">{data.preparation_details}</p>
                </div>
            )}
            { data?.overlapped_slot &&
                <div className="bg-[#FEFCE8] p-3 rounded-xl">
                    <p className="text-xs text-[#CA8A04]">
                        <span className="mr-2 font-semibold text-[#A16207]">Conflict Alert:</span>
                        Accepting one session request for this date and time will decline all others. Please choose carefully.
                    </p>
                </div>
             }
            {choosingReason ? (
                <div className="flex flex-col gap-3" role="group" aria-label="Why are you declining? (optional)">
                    <p className="text-sm font-medium">Why are you declining? <span className="font-normal text-gray-600">(optional)</span></p>
                    <div className="flex flex-col gap-1">
                        {DECLINE_REASONS.map((r) => (
                            <label key={r.value} className="flex items-center gap-2 text-sm cursor-pointer">
                                <input
                                    type="radio"
                                    name={`decline-reason-${data?.session_id}`}
                                    value={r.value}
                                    checked={declineReason === r.value}
                                    onChange={() => setDeclineReason(r.value)}
                                />
                                {r.pickerLabel}
                            </label>
                        ))}
                    </div>
                    {declineReason && (
                        <div className="flex flex-col gap-1">
                            <label htmlFor={`decline-note-${data?.session_id}`} className="text-xs text-gray-600">
                                Add a short note (optional). {isLearnerViewer ? "The volunteer" : "The learner"} will see it.
                            </label>
                            <textarea
                                id={`decline-note-${data?.session_id}`}
                                value={declineNote}
                                maxLength={DECLINE_NOTE_MAX_LENGTH}
                                onChange={(e) => setDeclineNote(e.target.value)}
                                rows={2}
                                className="w-full rounded-lg border border-[#E0E0E0] p-2 text-sm"
                            />
                        </div>
                    )}
                    <div className="flex items-center gap-2 w-full">
                        <Button
                            disabled={loadingDecline}
                            onClick={() => setChoosingReason(false)}
                            btnVariant="outline"
                            className="w-full text-sm h-9 rounded-xl py-2"
                        >
                            Back
                        </Button>
                        <Button
                            disabled={loadingDecline}
                            loading={loadingDecline}
                            onClick={() => onSave({ status: "rejected", reason: declineReason, note: declineNote })}
                            btnVariant="error"
                            icon={<MdClose className="text-[1.1rem]" />}
                            className="w-full text-sm h-9 !bg-error-light !border-error-light rounded-xl py-2 hover:!text-error"
                        >
                            Confirm Decline
                        </Button>
                    </div>
                </div>
            ) : (
            <div className="flex items-center gap-2 w-full">
                <Button
                    disabled={loadingAccept || loadingDecline}
                    loading={loadingDecline}
                    onClick={() => setChoosingReason(true)}
                    btnVariant="error"
                    icon={<MdClose className="text-[1.1rem]" />}
                    className={cn(
                        "w-full text-sm  h-9 !bg-error-light !border-error-light rounded-xl py-2 hover:!text-error",
                        loadingDecline && "!bg-error-light !border-error-light !cursor-not-allowed"
                    )}
                >
                    Decline
                </Button>
                <Button
                    disabled={loadingAccept || loadingDecline}
                    loading={loadingAccept}
                    onClick={() => onSave({ status: "accepted" })}
                    btnVariant="success"
                    icon={<IoMdCheckmark className="text-[1.1rem]" />}
                    className={cn(
                        "w-full text-sm h-9 !bg-success-light !border-success-light rounded-xl py-2 hover:!text-success",
                        loadingAccept &&
                            "!bg-success-light !border-success-light !cursor-not-allowed"
                    )}
                >
                    Accept
                </Button>
            </div>
            )}
        </div>
    );
};

export const NotificationCardSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 border rounded-xl p-4 border-[#E0E0E0] h-fit min-w-[250px] md:w-[360px] animate-pulse">
            <div className="flex items-center gap-2">
                <div className="h-[40px] w-[40px] rounded-full bg-gray-300"></div>
                <div className="h-[16px] w-3/4 rounded-full bg-gray-300"></div>
            </div>
            <div className="flex gap-2 items-center justify-between">
                <div className="flex flex-col gap-1">
                    <div className="h-3 w-10 rounded-full bg-gray-300"></div>
                    <div className="h-2 w-20 rounded-full bg-gray-300"></div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="h-3 w-10 rounded-full bg-gray-300"></div>
                    <div className="h-2 w-20 rounded-full bg-gray-300"></div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="h-3 w-10 rounded-full bg-gray-300"></div>
                    <div className="h-2 w-20 rounded-full bg-gray-300"></div>
                </div>
            </div>
            <div className="flex justify-between items-center gap-3">
                <div className="h-6 w-1/2 rounded-full bg-gray-300"></div>
                <div className="h-6 w-1/2 rounded-full bg-gray-300"></div>
            </div>
        </div>
    );
};

export default NotificationCard;
