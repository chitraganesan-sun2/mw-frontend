"use client";

import { FiShield, FiLock, FiAlertTriangle, FiCheckCircle } from "react-icons/fi";
import { Panel } from "./shared";
import { gradientTextStyle } from "@/constants/landingPage";

const safetyFeatures = [
    {
        icon: <FiShield className="h-5 w-5" />,
        title: "Volunteer Verification",
        description: "Every volunteer answers safety questions and is reviewed and approved by our team before working with learners.",
    },
    {
        icon: <FiLock className="h-5 w-5" />,
        title: "Privacy, Block & Report",
        description: "Control who can message you, block anyone, and report concerns. Our team reviews every report.",
    },
    {
        icon: <FiAlertTriangle className="h-5 w-5" />,
        title: "Safety Monitoring",
        description: "Automated checks and human moderators work together to keep learning safe.",
    },
    {
        icon: <FiCheckCircle className="h-5 w-5" />,
        title: "Guardian Oversight",
        description: "For learners under 18, guardians stay in control of the account and its settings.",
    },
];

export default function SafetyFeatures() {
    return (
        <Panel id="safety">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-14">
                <div className="flex flex-col gap-5 text-center lg:col-span-2 lg:text-left">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-learner-light to-volunteer-light text-action lg:mx-0">
                        <FiShield className="h-10 w-10" aria-hidden="true" />
                    </div>
                    <p className="text-base font-semibold lg:text-xl" style={gradientTextStyle}>
                        Safety &amp; Trust
                    </p>
                    <h2 className="text-2xl font-medium leading-snug lg:text-[2.25rem]">Your safety is our priority</h2>
                    <p className="text-sm leading-relaxed text-gray-light lg:text-lg">
                        Multiple layers of protection ensure a safe, respectful environment for learners, volunteers, and
                        families. Every feature, from volunteer verification to privacy controls, is designed around the
                        well-being of our community.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
                    {safetyFeatures.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-3xl border border-stroke bg-white p-6 transition-all duration-300 hover:border-action/40 hover:shadow-[0_12px_32px_-12px_rgba(71,85,105,0.35)] motion-safe:hover:-translate-y-1"
                        >
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-background-input text-action">
                                {feature.icon}
                            </div>
                            <h3 className="mb-2 text-lg font-medium">{feature.title}</h3>
                            <p className="text-sm leading-relaxed text-gray-light">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Panel>
    );
}
